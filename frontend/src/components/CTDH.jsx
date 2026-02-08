import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/CTDH.css";
import { getCart, saveCart } from "../utils/cartUtils";

const Cart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(getCart());
  }, []);

  const updateCart = (newCart) => {
    setCart(newCart);
    saveCart(newCart);
  };

  const handleQuantityChange = (productId, delta) => {
    const updatedCart = cart.map((item) =>
      item.MaSanPham === productId
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    );
    updateCart(updatedCart);
  };

  const handleRemoveItem = (productId) => {
    const updatedCart = cart.filter((item) => item.MaSanPham !== productId);
    updateCart(updatedCart);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert(
        "Giỏ hàng của bạn trống! Vui lòng thêm sản phẩm trước khi thanh toán."
      );
      return;
    }
    navigate("/menu/donhang");
  };

  return (
    <div>
      <div
        className="main-cart-breadcrumb"
        style={{
          backgroundImage:
            "url('https://bizweb.dktcdn.net/100/369/492/themes/799053/assets/slider_1.jpg?1706113053856')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "428px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      ></div>

      <nav className="phanthan1" style={{ marginBottom: "10%" }}>
        <div className="container-fluid mt-4" style={{ maxWidth: "90%" }}>
          <div className="row">
            <div className="col-md-8" id="cart-items">
              <div
                className="cart-header"
                style={{
                  fontSize: "30px",
                  fontFamily: "'Times New Roman', Times, serif",
                }}
              >
                <i className="fas fa-shopping-cart"></i> GIỎ HÀNG CỦA BẠN
              </div>

              {cart.length === 0 ? (
                <div className="row align-items-center">
                  <div className="col-md-6 text-center text-md-start">
                    <h1 className="fw-bold1" style={{ fontWeight: "bold" }}>
                      Bạn chưa lựa chọn được sản phẩm nào.?
                    </h1>
                    <p>
                      Tìm kiếm ngay sản phẩm mà bạn mong muốn với bộ sưu tập
                      rộng lớn của chúng tôi!
                    </p>
                    <div className="custom-search-box">
                      <input type="text" placeholder="Bạn cần tìm gì ...?" />
                      <i className="fa fa-search"></i>
                    </div>
                  </div>
                  <div className="col-md-6 text-center">
                    <img
                      width="1566"
                      height="350"
                      title="Tìm kiếm"
                      className="w-100 lazyloaded"
                      src="https://file.hstatic.net/200000584705/file/37578_dae02aa6e03e4230b958e97100__1___1__db746ec851754034b04b27f8690072c7.jpg"
                      alt="Cart none"
                    />
                  </div>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.MaSanPham}
                    className="d-flex align-items-center mb-3"
                  >
                    <img
                      src={`http://localhost:3000/uploads/AnhSP/${item.LinkAnh.split(",")[0]
                        }`}
                      alt={item.TenSanPham}
                      width="100"
                      height="100"
                      className="me-3"
                    />

                    <div>
                      <div style={{ fontSize: "20px", fontWeight: "bold" }}>
                        {item.TenSanPham}
                      </div>
                      <div>
                        Giá: <span>{item.Gia}₫</span>
                      </div>
                      <div className="d-flex align-items-center mt-2">
                        <span>Số lượng:</span>
                        <div
                          className="input-group ms-2"
                          style={{ width: "140px" }}
                        >
                          <button
                            className="btn btn-outline-secondary"
                            onClick={() =>
                              handleQuantityChange(item.MaSanPham, -1)
                            }
                            disabled={item.quantity <= 1}
                          >
                            -
                          </button>
                          <input
                            className="form-control text-center"
                            type="number"
                            value={item.quantity}
                            readOnly
                          />
                          <button
                            className="btn btn-outline-secondary"
                            onClick={() =>
                              handleQuantityChange(item.MaSanPham, 1)
                            }
                          >
                            +
                          </button>
                        </div>
                        <button
                          className="btn btn-danger ms-3"
                          onClick={() => handleRemoveItem(item.MaSanPham)}
                        >
                          Xóa
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="col-md-4" id="order-summary">
              <div className="text-end mb-2">
                Bạn đang có <span>{cart.length}</span> sản phẩm trong giỏ hàng
              </div>
              <div className="order-summary">
                <div className="fw-bold">THÔNG TIN ĐƠN HÀNG</div>
                <div className="mt-2">
                  Tổng tiền:
                  <span className="total-price">
                    {cart
                      .reduce(
                        (total, item) =>
                          total + parseFloat(item.Gia) * item.quantity,
                        0
                      )
                      .toLocaleString()}
                    ₫
                  </span>
                </div>
                <div className="text-muted mt-2">
                  Phí vận chuyển sẽ được tính ở trang thanh toán. Bạn cũng có
                  thể nhập mã giảm giá ở trang thanh toán.
                </div>
                <div className="form-check mt-3">
                  <input
                    className="form-check-input"
                    id="invoice"
                    type="checkbox"
                  />
                  <label className="form-check-label" htmlFor="invoice">
                    Xuất hóa đơn
                  </label>
                </div>
                <button
                  className="btn btn-primary w-100 mt-2"
                  onClick={handleCheckout}
                >
                  Thanh toán
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Cart;
