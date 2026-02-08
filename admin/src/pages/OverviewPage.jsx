import { useEffect, useState } from "react";
import axios from "axios";
import { BarChart2, ShoppingBag, Users, Zap } from "lucide-react";
import { motion } from "framer-motion";

import Header from "../components/common/Header";
import StatCard from "../components/common/StatCard";
import SalesOverviewChart from "../components/overview/SalesOverviewChart";
import CategoryDistributionChart from "../components/overview/CategoryDistributionChart";
import SalesChannelChart from "../components/overview/SalesChannelChart";

const OverviewPage = () => {
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [newUsers, setNewUsers] = useState(0);
  const [totalProducts, setTotalProducts] = useState(0);

  useEffect(() => {
    const fetchRevenue = async () => {
      try {
        const revenueResponse = await axios.get(
          "http://localhost:3000/api/doanhthu"
        );
        const revenueData = revenueResponse.data;

        const total = revenueData.reduce(
          (acc, item) => acc + (parseFloat(item.TongDoanhThu) || 0),
          0
        );
        setTotalRevenue(total);
      } catch (error) {
        console.error("Error fetching revenue data:", error);
      }
    };

    const fetchUsers = async () => {
      try {
        const usersResponse = await axios.get(
          "http://localhost:3000/api/taikhoan/getAll"
        );
        const usersData = usersResponse.data;

        setNewUsers(usersData.length);
      } catch (error) {
        console.error("Error fetching users data:", error);
      }
    };

    const fetchProducts = async () => {
      try {
        const productsResponse = await axios.get(
          "http://localhost:3000/api/sanpham/getAll"
        );
        const productsData = productsResponse.data;

        setTotalProducts(productsData.length); // Cập nhật số lượng sản phẩm
      } catch (error) {
        console.error("Error fetching products data:", error);
      }
    };

    fetchRevenue();
    fetchUsers();
    fetchProducts(); // Gọi hàm fetchProducts
  }, []);

  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Overview" />

      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8">
        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <StatCard
            name="Total Sales"
            icon={Zap}
            value={`$${totalRevenue.toLocaleString()}`}
            color="#6366F1"
          />
          <StatCard
            name="New Users"
            icon={Users}
            value={newUsers.toLocaleString()}
            color="#8B5CF6"
          />
          <StatCard
            name="Total Products"
            icon={ShoppingBag}
            value={totalProducts.toLocaleString()} // Hiển thị số lượng sản phẩm
            color="#EC4899"
          />
          <StatCard
            name="Conversion Rate"
            icon={BarChart2}
            value="12.5%"
            color="#10B981"
          />
        </motion.div>

        {/* Hiển thị tổng doanh thu */}

        {/* CHARTS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SalesOverviewChart />
          <CategoryDistributionChart />
          <SalesChannelChart />
        </div>
      </main>
    </div>
  );
};

export default OverviewPage;
