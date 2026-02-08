import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Minimize2, Loader2 } from "lucide-react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "Xin chào! 👋 Tôi là trợ lý AI của Shop Shoe. Bạn cần tư vấn về sản phẩm nào?",
            sender: "bot",
            time: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
        },
    ]);
    const [inputValue, setInputValue] = useState("");
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (inputValue.trim() === "" || isLoading) return;

        const userMessage = {
            id: Date.now(),
            text: inputValue,
            sender: "user",
            time: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
        };

        setMessages(prev => [...prev, userMessage]);
        const messageText = inputValue;
        setInputValue("");
        setIsLoading(true);

        try {
            const response = await axios.post(`${API_URL}/api/ai/chat`, {
                message: messageText
            });

            const botReply = {
                id: Date.now() + 1,
                text: response.data.response || "Xin lỗi, tôi không thể trả lời lúc này.",
                sender: "bot",
                time: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
            };
            setMessages(prev => [...prev, botReply]);
        } catch (error) {
            console.error("AI Chat Error:", error);
            const errorReply = {
                id: Date.now() + 1,
                text: "Xin lỗi, hệ thống đang bận. Vui lòng liên hệ hotline: 0849838762 để được hỗ trợ! 📞",
                sender: "bot",
                time: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
            };
            setMessages(prev => [...prev, errorReply]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <>
            {/* Chat Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    style={{
                        position: "fixed",
                        bottom: "20px",
                        right: "20px",
                        width: "60px",
                        height: "60px",
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #b1130e 0%, #e74c3c 100%)",
                        border: "none",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 4px 20px rgba(177, 19, 14, 0.4)",
                        zIndex: 9999,
                        transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.transform = "scale(1.1)";
                        e.target.style.boxShadow = "0 6px 25px rgba(177, 19, 14, 0.5)";
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.transform = "scale(1)";
                        e.target.style.boxShadow = "0 4px 20px rgba(177, 19, 14, 0.4)";
                    }}
                >
                    <MessageCircle size={28} color="white" />
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div
                    style={{
                        position: "fixed",
                        bottom: "20px",
                        right: "20px",
                        width: "350px",
                        height: isMinimized ? "60px" : "500px",
                        backgroundColor: "white",
                        borderRadius: "16px",
                        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.2)",
                        zIndex: 9999,
                        display: "flex",
                        flexDirection: "column",
                        overflow: "hidden",
                        transition: "height 0.3s ease",
                    }}
                >
                    {/* Header */}
                    <div
                        style={{
                            background: "linear-gradient(135deg, #b1130e 0%, #e74c3c 100%)",
                            padding: "15px 20px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            cursor: "pointer",
                        }}
                        onClick={() => setIsMinimized(!isMinimized)}
                    >
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <div
                                style={{
                                    width: "40px",
                                    height: "40px",
                                    borderRadius: "50%",
                                    backgroundColor: "rgba(255,255,255,0.2)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                <MessageCircle size={22} color="white" />
                            </div>
                            <div>
                                <div style={{ color: "white", fontWeight: "bold", fontSize: "16px" }}>
                                    Hỗ trợ trực tuyến
                                </div>
                                <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "12px" }}>
                                    Thường trả lời ngay
                                </div>
                            </div>
                        </div>
                        <div style={{ display: "flex", gap: "8px" }}>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsMinimized(!isMinimized);
                                }}
                                style={{
                                    background: "transparent",
                                    border: "none",
                                    cursor: "pointer",
                                    padding: "5px",
                                }}
                            >
                                <Minimize2 size={18} color="white" />
                            </button>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsOpen(false);
                                }}
                                style={{
                                    background: "transparent",
                                    border: "none",
                                    cursor: "pointer",
                                    padding: "5px",
                                }}
                            >
                                <X size={18} color="white" />
                            </button>
                        </div>
                    </div>

                    {/* Messages */}
                    {!isMinimized && (
                        <>
                            <div
                                style={{
                                    flex: 1,
                                    padding: "15px",
                                    overflowY: "auto",
                                    backgroundColor: "#f5f5f5",
                                }}
                            >
                                {messages.map((msg) => (
                                    <div
                                        key={msg.id}
                                        style={{
                                            display: "flex",
                                            justifyContent: msg.sender === "user" ? "flex-end" : "flex-start",
                                            marginBottom: "12px",
                                        }}
                                    >
                                        <div
                                            style={{
                                                maxWidth: "80%",
                                                padding: "12px 16px",
                                                borderRadius:
                                                    msg.sender === "user"
                                                        ? "18px 18px 4px 18px"
                                                        : "18px 18px 18px 4px",
                                                backgroundColor: msg.sender === "user" ? "#b1130e" : "white",
                                                color: msg.sender === "user" ? "white" : "#333",
                                                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                                            }}
                                        >
                                            <div style={{ fontSize: "14px", lineHeight: "1.4" }}>{msg.text}</div>
                                            <div
                                                style={{
                                                    fontSize: "10px",
                                                    marginTop: "4px",
                                                    opacity: 0.7,
                                                    textAlign: "right",
                                                }}
                                            >
                                                {msg.time}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input */}
                            <div
                                style={{
                                    padding: "15px",
                                    borderTop: "1px solid #eee",
                                    backgroundColor: "white",
                                    display: "flex",
                                    gap: "10px",
                                }}
                            >
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    placeholder="Nhập tin nhắn..."
                                    style={{
                                        flex: 1,
                                        padding: "12px 16px",
                                        borderRadius: "25px",
                                        border: "1px solid #ddd",
                                        outline: "none",
                                        fontSize: "14px",
                                    }}
                                />
                                <button
                                    onClick={handleSend}
                                    style={{
                                        width: "45px",
                                        height: "45px",
                                        borderRadius: "50%",
                                        background: "linear-gradient(135deg, #b1130e 0%, #e74c3c 100%)",
                                        border: "none",
                                        cursor: "pointer",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    <Send size={18} color="white" />
                                </button>
                            </div>
                        </>
                    )}
                </div>
            )}
        </>
    );
};

export default ChatWidget;
