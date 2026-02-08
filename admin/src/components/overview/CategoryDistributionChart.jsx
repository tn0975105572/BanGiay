import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import axios from "axios";

const COLORS = [
  "#6366F1",
  "#8B5CF6",
  "#EC4899",
  "#10B981",
  "#F59E0B",
  "#FF8C00",
]; // Các màu đã định

// Hàm tạo màu ngẫu nhiên
const getRandomColor = () => {
  const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
  return randomColor;
};

const CategoryDistributionChart = () => {
  const [categoryData, setCategoryData] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/sanpham/getAll"
        );
        const products = response.data;

        // Tính số lượng sản phẩm theo hãng
        const brandCount = products.reduce((acc, product) => {
          const brand = product.Hang || "Unknown"; // Sử dụng "Unknown" nếu không có hãng
          acc[brand] = (acc[brand] || 0) + product.SoLuong; // Cộng số lượng sản phẩm
          return acc;
        }, {});

        // Chuyển đổi thành mảng cho biểu đồ
        const formattedData = Object.entries(brandCount).map(
          ([name, value]) => ({ name, value })
        );

        setCategoryData(formattedData);
      } catch (error) {
        console.error("Error fetching products data:", error);
      }
    };

    fetchProducts();
  }, []);

  // Tạo danh sách màu cho các hãng
  const getColorsForCategories = () => {
    const colors = [...COLORS]; // Sao chép các màu đã định
    const additionalColorsNeeded = categoryData.length - colors.length;

    for (let i = 0; i < additionalColorsNeeded; i++) {
      colors.push(getRandomColor()); // Thêm màu ngẫu nhiên nếu cần
    }

    return colors;
  };

  const colors = getColorsForCategories();

  return (
    <motion.div
      className="bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <h2 className="text-lg font-medium mb-4 text-gray-100">
        Category Distribution
      </h2>
      <div className="h-80">
        <ResponsiveContainer width={"100%"} height={"100%"}>
          <PieChart>
            <Pie
              data={categoryData}
              cx={"50%"}
              cy={"50%"}
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              label={({ name, percent }) =>
                `${name} ${(percent * 100).toFixed(0)}%`
              }
            >
              {categoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(31, 41, 55, 0.8)",
                borderColor: "#4B5563",
              }}
              itemStyle={{ color: "#E5E7EB" }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default CategoryDistributionChart;
