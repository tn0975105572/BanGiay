import React, { useState, useEffect } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import "../styles/DanhSachDonHang.css";


const DanhSachDonHang = () => {
    const [orders, setOrders] = useState([]);
    const [orderDetails, setOrderDetails] = useState([]);
    const [expandedOrderId, setExpandedOrderId] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
        fetchOrderDetails();
    }, []);

    const fetchOrders = async () => {
        try {
            const token = sessionStorage.getItem("token");
            if (!token) {
                setOrders([]);
                setLoading(false);
                return;
            }

            const decoded = jwtDecode(token);
            if (decoded.Email) {
                // Sử dụng Email làm tiêu chí lọc chính để đảm bảo tính nhất quán
                const url = `http://localhost:3000/api/donhang/getByEmail/${decoded.Email}`;
                const response = await axios.get(url);
                setOrders(response.data);
            } else {
                setOrders([]);
            }
            setLoading(false);
        } catch (error) {
            console.error("Lỗi khi lấy danh sách đơn hàng:", error);
            setLoading(false);
        }
    };





    const fetchOrderDetails = async () => {
        try {
            const response = await axios.get("http://localhost:3000/api/chitietdonhang/getAll");
            setOrderDetails(response.data);
        } catch (error) {
            console.error("Lỗi khi lấy chi tiết đơn hàng:", error);
        }
    };

    const toggleOrderDetails = (orderId) => {
        if (expandedOrderId === orderId) {
            setExpandedOrderId(null);
        } else {
            setExpandedOrderId(orderId);
        }
    };

    const getOrderDetails = (orderId) => {
        return orderDetails.filter((detail) => detail.MaDonHang === orderId);
    };

    const formatCurrency = (amount) => {
        if (!amount) return "0 VNĐ";
        return parseFloat(amount).toLocaleString("vi-VN") + " VNĐ";
    };

    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        const date = new Date(dateString);
        return date.toLocaleDateString("vi-VN");
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Đang tải danh sách đơn hàng...</p>
            </div>
        );
    }

    return (
        <div className="danh-sach-don-hang-container">
            <div className="order-header-banner">
                <h1 className="order-title">
                    <i className="fas fa-receipt"></i> DANH SÁCH ĐƠN HÀNG CỦA BẠN
                </h1>
            </div>

            <div className="orders-wrapper">
                {orders.length === 0 ? (
                    <div className="no-orders">
                        <i className="fas fa-inbox"></i>
                        <h2>Bạn chưa có đơn hàng nào</h2>
                        <p>Hãy khám phá và mua sắm ngay!</p>
                        <a href="/menu/sanpham" className="btn-shop-now">
                            Mua sắm ngay
                        </a>
                    </div>
                ) : (
                    <div className="orders-list">
                        {orders.map((order) => {
                            const details = getOrderDetails(order.MaDonHang);
                            const isExpanded = expandedOrderId === order.MaDonHang;

                            return (
                                <div key={order.MaDonHang} className="order-card">
                                    <div className="order-card-header">
                                        <div className="order-info-left">
                                            <h3 className="order-id">
                                                <i className="fas fa-hashtag"></i> Đơn hàng #{order.MaDonHang}
                                            </h3>
                                            <p className="order-date">
                                                <i className="far fa-calendar-alt"></i>{" "}
                                                {formatDate(order.NgayDat)}
                                            </p>
                                        </div>

                                        <div className="order-info-right">
                                            <div className="order-total">
                                                <span className="total-label">Tổng tiền:</span>
                                                <span className="total-amount">
                                                    {formatCurrency(order.TongTien)}
                                                </span>
                                            </div>
                                            <div className={`order-status-badge status-${(order.TrangThaiDonHang || "Chờ xử lý").toLowerCase().replace(/\s/g, '-')}`}>
                                                {order.TrangThaiDonHang === 'Chờ xử lý' && <><i className="fas fa-clock"></i> Chờ xử lý</>}
                                                {order.TrangThaiDonHang === 'Đã xử lý' && <><i className="fas fa-check"></i> Đã xử lý</>}
                                                {order.TrangThaiDonHang === 'Đang giao' && <><i className="fas fa-truck"></i> Đang giao</>}
                                                {order.TrangThaiDonHang === 'Đã giao' && <><i className="fas fa-check-circle"></i> Đã giao</>}
                                                {order.TrangThaiDonHang === 'Đã hủy' && <><i className="fas fa-times-circle"></i> Đã hủy</>}
                                                {!order.TrangThaiDonHang && <><i className="fas fa-info-circle"></i> Chờ xử lý</>}
                                            </div>

                                        </div>
                                    </div>

                                    <button
                                        className={`toggle-details-btn ${isExpanded ? "expanded" : ""}`}
                                        onClick={() => toggleOrderDetails(order.MaDonHang)}
                                    >
                                        <span>
                                            {isExpanded ? "Ẩn chi tiết" : "Xem chi tiết"}
                                        </span>
                                        <i className={`fas fa-chevron-${isExpanded ? "up" : "down"}`}></i>
                                    </button>

                                    {isExpanded && (
                                        <div className="order-details">
                                            <h4 className="details-title">
                                                <i className="fas fa-list"></i> Chi tiết sản phẩm
                                            </h4>
                                            {details.length === 0 ? (
                                                <p className="no-details">
                                                    Không có thông tin chi tiết cho đơn hàng này
                                                </p>
                                            ) : (
                                                <div className="details-table-wrapper">
                                                    <table className="details-table">
                                                        <thead>
                                                            <tr>
                                                                <th>Mã sản phẩm</th>
                                                                <th>Số lượng</th>
                                                                <th>Đơn giá</th>
                                                                <th>Thành tiền</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {details.map((detail, index) => (
                                                                <tr key={index}>
                                                                    <td data-label="Mã sản phẩm">
                                                                        {detail.MaSanPham}
                                                                    </td>
                                                                    <td data-label="Số lượng">
                                                                        <span className="quantity-badge">
                                                                            {detail.SoLuong}
                                                                        </span>
                                                                    </td>
                                                                    <td data-label="Đơn giá">
                                                                        {formatCurrency(detail.Gia)}
                                                                    </td>
                                                                    <td data-label="Thành tiền" className="subtotal">
                                                                        {formatCurrency(detail.Gia * detail.SoLuong)}
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default DanhSachDonHang;
