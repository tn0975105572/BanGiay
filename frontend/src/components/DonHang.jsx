import React, { useEffect, useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import "../styles/DonHang.css";

import { getCart } from "../utils/cartUtils";

const DonHang = () => {
  const [tinhList, setTinhList] = useState([]);
  const [quanList, setQuanList] = useState([]);
  const [phuongList, setPhuongList] = useState([]);
  const [selectedTinh, setSelectedTinh] = useState("0");
  const [selectedQuan, setSelectedQuan] = useState("0");
  const [cartItems, setCartItems] = useState([]);
  const [discountInfo, setDiscountInfo] = useState(null);
  const [discountCode, setDiscountCode] = useState("");
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const fetchTinhList = async () => {
      const response = await axios.get(
        "https://esgoo.net/api-tinhthanh/1/0.htm"
      );
      if (response.data.error === 0) {
        setTinhList(response.data.data);
      }
    };
    fetchTinhList();
    setCartItems(getCart());
  }, []);

  useEffect(() => {
    setTotal(calculateTotal());
  }, [cartItems]);

  useEffect(() => {
    const fetchQuanList = async () => {
      if (selectedTinh !== "0") {
        const response = await axios.get(
          `https://esgoo.net/api-tinhthanh/2/${selectedTinh}.htm`
        );
        if (response.data.error === 0) {
          setQuanList(response.data.data);
          setPhuongList([]);
          setSelectedQuan("0");
        }
      } else {
        setQuanList([]);
        setPhuongList([]);
        setSelectedQuan("0");
      }
    };
    fetchQuanList();
  }, [selectedTinh]);

  useEffect(() => {
    const fetchPhuongList = async () => {
      if (selectedQuan !== "0") {
        const response = await axios.get(
          `https://esgoo.net/api-tinhthanh/3/${selectedQuan}.htm`
        );
        if (response.data.error === 0) {
          setPhuongList(response.data.data);
        }
      } else {
        setPhuongList([]);
      }
    };
    fetchPhuongList();
  }, [selectedQuan]);

  const calculateTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.Gia * item.quantity,
      0
    );
  };

  const applyDiscountCode = async () => {
    console.log("Đang áp dụng mã giảm giá:", discountCode);
    try {
      const response = await axios.get(
        `http://localhost:3000/api/magiamgia/getById/${discountCode}`
      );
      if (response.data) {
        const { GiamGia, GiaTri, MoTa } = response.data;
        if (GiamGia !== "0") {
          const discountPercentage = parseFloat(GiaTri) / 100;
          const discountAmount = calculateTotal() * discountPercentage;
          setDiscountInfo({ MoTa, discountAmount });
          setTotal(calculateTotal() - discountAmount); // Cập nhật tổng tiền
          setTimeout(() => setDiscountInfo(null), 1500);
          return discountAmount;
        }
      }
    } catch (error) {
      console.error("Error fetching discount code", error);
    }
    return 0;
  };

  const formatCurrency = (amount) => {
    return amount.toLocaleString("vi-VN") + " VNĐ";
  };

  const handleOrder = async () => {
    try {
      const orderResponse = await axios.get(
        "http://localhost:3000/api/donhang/getAll"
      );
      const maxOrderId = orderResponse.data.reduce(
        (max, order) => Math.max(max, parseInt(order.MaDonHang)),
        0
      );
      const newOrderId = maxOrderId + 1;

      const token = sessionStorage.getItem("token");
      let maKhachHang = null;
      let emailUser = null;
      if (token) {
        const decoded = jwtDecode(token);
        maKhachHang = decoded.MaKhachHang || null;
        emailUser = decoded.Email || null;
      }

      const currentDate = new Date().toISOString().slice(0, 19).replace('T', ' ');

      await axios.post("http://localhost:3000/api/donhang/create", {
        MaDonHang: newOrderId,
        MaKhachHang: maKhachHang,
        Email: emailUser,
        NgayDat: currentDate,
        TongTien: total,
        TrangThaiThanhToan: 0,
      });


      for (const item of cartItems) {
        await axios.post("http://localhost:3000/api/chitietdonhang/create", {
          MaDonHang: newOrderId,
          MaSanPham: item.MaSanPham,
          SoLuong: item.quantity,
          Gia: item.Gia,
          MaNhanVien: "1", // Giữ nguyên theo logic cũ
          MaGiamGia:
            discountCode && discountCode.trim() !== "" ? discountCode : "0",
        });
      }

      alert("Đặt hàng thành công!");
      localStorage.removeItem("cart"); // Xóa giỏ hàng sau khi đặt thành công
      window.location.href = "/menu/danhsachdonhang"; // Chuyển hướng về trang danh sách đơn hàng

    } catch (error) {
      console.error("Error creating order", error);
      alert("Có lỗi xảy ra trong quá trình đặt hàng!");
    }
  };

  return (
    <nav className="Thanhtoan" style={{ marginBottom: "10%" }}>
      <div className="container-fluid mt-4" style={{ maxWidth: "90%" }}>
        <h2
          className="text-primary"
          style={{ fontSize: "90px", fontFamily: "Brush Script MT" }}
        >
          Shop Shoes Việt Nam
        </h2>
        <div className="row">
          <div className="col-md-4">
            <h5>Thông tin nhận hàng</h5>
            <form>
              <input
                className="form-control"
                placeholder="Email (tùy chọn)"
                type="email"
              />
              <input
                className="form-control"
                id="name"
                placeholder="Họ và tên"
                type="text"
                required
              />
              <input
                className="form-control"
                placeholder="Số điện thoại"
                type="text"
                id="phone"
                required
              />
              <input
                className="form-control"
                placeholder="Địa chỉ"
                type="text"
                required
              />
              <select
                className="form-control"
                value={selectedTinh}
                onChange={(e) => setSelectedTinh(e.target.value)}
                required
              >
                <option value="0">Tỉnh Thành</option>
                {tinhList.map((tinh) => (
                  <option key={tinh.id} value={tinh.id}>
                    {tinh.full_name}
                  </option>
                ))}
              </select>
              <select
                className="form-control"
                value={selectedQuan}
                onChange={(e) => setSelectedQuan(e.target.value)}
                disabled={quanList.length === 0}
                required
              >
                <option value="0">Quận Huyện</option>
                {quanList.map((quan) => (
                  <option key={quan.id} value={quan.id}>
                    {quan.full_name}
                  </option>
                ))}
              </select>
              <select
                className="form-control"
                disabled={phuongList.length === 0}
              >
                <option value="0">Phường Xã</option>
                {phuongList.map((phuong) => (
                  <option key={phuong.id} value={phuong.id}>
                    {phuong.full_name}
                  </option>
                ))}
              </select>
              <textarea
                className="form-control"
                style={{ height: "200px" }}
                placeholder="Ghi chú (tùy chọn)"
              ></textarea>
            </form>
            <div className="mt-3">
              <a className="text-primary" href="#">
                Chính sách hoàn trả
              </a>{" "}
              |
              <a className="text-primary" href="#">
                Chính sách bảo mật
              </a>
            </div>
          </div>

          <div className="col-md-4">
            <h5>Vận chuyển</h5>
            <div className="alert alert-info">
              Vui lòng nhập thông tin giao hàng
            </div>
            <div className="payment-section">
              <h5>Thanh toán</h5>
              <table className="table table-bordered">
                <tbody>
                  <tr>
                    <td>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          id="paymentQR"
                          name="paymentMethod"
                          type="radio"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="paymentQR"
                          style={{ fontSize: "18px" }}
                        >
                          Thanh toán nhanh bằng QR <br />
                          <small>
                            Chấp nhận thẻ ngân hàng, momo và các kênh thanh toán
                            khác
                          </small>
                          <br />
                          <img
                            alt="VietQR logo"
                            height="20"
                            src="https://bizweb.dktcdn.net/web/assets/images/ocb_payment_icon_new.png"
                            width="50"
                          />
                        </label>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          id="paymentPaypal"
                          name="paymentMethod"
                          type="radio"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="paymentPaypal"
                          style={{ fontSize: "18px" }}
                        >
                          Thanh toán qua Paypal <br />
                          <small>Hỗ trợ thanh toán qua tài khoản Paypal</small>
                          <br />
                          <img
                            alt="Paypal logo"
                            height="27"
                            src="https://bizweb.dktcdn.net/assets/themes_support/payment_icon_paypal.png"
                            width="50"
                          />
                        </label>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          id="paymentCOD"
                          name="paymentMethod"
                          type="radio"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="paymentCOD"
                          style={{ fontSize: "18px" }}
                        >
                          Thanh toán khi giao hàng (COD) <br />
                          <small>
                            Được kiểm tra hàng tại chỗ, không được thử hàng
                          </small>
                          <br />
                        </label>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="col-md-4">
            <div className="order-summary">
              <h5 style={{ fontSize: "40px" }}>
                Đơn hàng ({cartItems.length} sản phẩm)
              </h5>
              {cartItems.map((item) => (
                <div key={item.MaSanPham} className="product">
                  <img
                    alt={item.TenSanPham}
                    height="100px"
                    src={`http://localhost:3000/uploads/AnhSP/${item.LinkAnh.split(",")[0]
                      }`}
                    width="100px"
                  />
                  <div className="product-details">
                    <p>
                      {item.TenSanPham} <br />
                      <small>Giá: {formatCurrency(item.Gia)}</small>
                      <span style={{ marginLeft: "8px", color: "red" }}>X</span>
                      <span style={{ color: "red" }}>{item.quantity}</span>
                    </p>
                  </div>
                </div>
              ))}
              <div className="mb-3">
                <input
                  className="form-control"
                  placeholder="Nhập mã giảm giá"
                  type="text"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                />
                <button
                  className="btn btn-primary mt-2"
                  onClick={async () => {
                    await applyDiscountCode(); // Áp dụng mã giảm giá
                  }}
                >
                  Áp dụng
                </button>
                {discountInfo && (
                  <div className="alert alert-success mt-2">
                    {discountInfo.MoTa} - Giảm:{" "}
                    {formatCurrency(discountInfo.discountAmount)}
                  </div>
                )}
              </div>
              <div className="d-flex justify-content-between">
                <span>Tạm tính:</span>
                <span>{formatCurrency(calculateTotal())}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>Phí vận chuyển:</span>
                <span>-</span>
              </div>
              <div className="d-flex justify-content-between total">
                <span>Tổng cộng: {formatCurrency(total)}</span>
                <span></span>
              </div>
              <button
                className="btn btn-primary mt-3"
                id="orderButton"
                onClick={handleOrder}
              >
                ĐẶT HÀNG
              </button>
              <div className="mt-3">
                <a className="text-primary" href="#">
                  Quay về giỏ hàng
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default DonHang;
