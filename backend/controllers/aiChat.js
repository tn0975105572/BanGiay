require("dotenv").config();
const sanpham = require("../models/sanpham");

const aiChat = {};

// Hàm gọi Cerebras AI API
const callCerebrasAI = async (prompt, productData) => {
    const apiKey = process.env.CEREBRAS_API_KEY;

    // Tạo context từ dữ liệu sản phẩm
    const productContext = productData.map(p =>
        `- ${p.TenSanPham}: Giá ${p.Gia?.toLocaleString('vi-VN')}đ, Hãng: ${p.Hang || 'N/A'}, Tag: ${p.Tag || 'N/A'}`
    ).join('\n');

    const systemPrompt = `Bạn là trợ lý tư vấn bán hàng giày cho Shop Shoe. Bạn có thông tin về các sản phẩm sau:

${productContext}

Hãy trả lời câu hỏi của khách hàng một cách thân thiện, ngắn gọn và hữu ích. Nếu khách hỏi về sản phẩm cụ thể, hãy gợi ý sản phẩm phù hợp từ danh sách trên. Trả lời bằng tiếng Việt.`;

    try {
        const response = await fetch('https://api.cerebras.ai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'llama3.1-8b',
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: prompt }
                ],
                max_tokens: 500,
                temperature: 0.7
            })
        });

        if (!response.ok) {
            const error = await response.text();
            console.error('Cerebras API Error:', error);
            throw new Error('AI service error');
        }

        const data = await response.json();
        return data.choices[0]?.message?.content || 'Xin lỗi, tôi không thể trả lời lúc này.';
    } catch (error) {
        console.error('Error calling Cerebras AI:', error);
        throw error;
    }
};

// API endpoint chat
aiChat.chat = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || message.trim() === '') {
            return res.status(400).json({ error: 'Message is required' });
        }

        // Lấy dữ liệu sản phẩm để AI phân tích
        const products = await sanpham.getAll();

        // Gọi Cerebras AI
        const aiResponse = await callCerebrasAI(message, products);

        res.json({
            success: true,
            response: aiResponse
        });
    } catch (error) {
        console.error('AI Chat Error:', error);
        res.status(500).json({
            success: false,
            error: 'Xin lỗi, hệ thống đang bận. Vui lòng thử lại sau!',
            response: 'Xin lỗi, tôi không thể trả lời lúc này. Vui lòng liên hệ hotline: 0849838638 để được hỗ trợ!'
        });
    }
};

module.exports = aiChat;
