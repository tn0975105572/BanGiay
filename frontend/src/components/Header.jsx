import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import "../styles/main.css";
import "../styles/OrderModal.css";
import { getCart, saveCart, isLoggedIn } from "../utils/cartUtils";
import { jwtDecode } from "jwt-decode";
import logoImg from "../assets/img/Remove-bg.ai_1731162030508.png";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const Header = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const handleCartDetails = () => {
    if (cartItems.length === 0) {
      alert("Giỏ hàng của bạn trống!");
      return;
    }
    navigate("/menu/giohang"); // chuyển đến trang giỏ hàng
  };
  const handleCartDetailsClick = () => {
    handleCartDetails();
    setIsCartOpen(false);
  };
  const handleSearch = () => {
    if (searchTerm.trim() !== "") {
      navigate(`/menu/sanpham?search=${encodeURIComponent(searchTerm)}`);
    } else {
      navigate("/menu/sanpham");
    }
  };

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const cartRef = useRef(null);
  const ordersRef = useRef(null);
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [orderDetails, setOrderDetails] = useState([]);
  const [products, setProducts] = useState([]); // Thêm state cho products
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [activeTab, setActiveTab] = useState("all"); // Tab filter
  const [user, setUser] = useState(null); // Thêm state user

  // Kiểm tra user đăng nhập
  useEffect(() => {
    const checkUser = () => {
      try {
        const token = sessionStorage.getItem("token");
        if (token) {
          const decoded = jwtDecode(token);
          setUser({
            name: decoded.TenKhachHang || decoded.HoTen || decoded.name || decoded.Email?.split('@')[0] || 'User',
            email: decoded.Email,
            maKhachHang: decoded.MaKhachHang,
            role: decoded.Role
          });
        } else {


          setUser(null);
        }
      } catch (error) {
        console.error("Error decoding token:", error);
        setUser(null);
      }
    };

    checkUser();
    // Kiểm tra lại khi token thay đổi
    const intervalId = setInterval(checkUser, 1000);
    return () => clearInterval(intervalId);
  }, []);

  // Hàm đăng xuất
  const handleLogout = () => {
    sessionStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  const handleToggleCart = () => {
    setIsCartOpen((prevState) => !prevState);
  };

  useEffect(() => {
    const handleCartToggle = () => {
      handleToggleCart();
    };

    window.addEventListener("toggleCart", handleCartToggle);

    return () => {
      window.removeEventListener("toggleCart", handleCartToggle);
    };
  }, []);
  const loadCartItems = () => {
    setCartItems(getCart());
  };

  useEffect(() => {
    loadCartItems();
    const intervalId = setInterval(loadCartItems, 50);

    return () => clearInterval(intervalId);
  }, []);

  // Hide navbar on scroll
  useEffect(() => {
    const navbar = document.querySelector(".navbar");
    let lastScrollTop = 0;

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      navbar.classList.toggle("navbar-hidden", scrollTop > lastScrollTop);
      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const calculateTotalPrice = () => {
    return cartItems
      .reduce((total, item) => total + item.Gia * item.quantity, 0)
      .toLocaleString();
  };

  const renderCartItems = () => {
    return (
      <ul className="cart-list">
        {cartItems.map((item) => (
          <li className="cart-item" key={item.MaSanPham}>
            <img
              src={`${API_URL}/uploads/AnhSP/${item.LinkAnh.split(",")[0]}`}
              alt={item.TenSanPham}
              style={{
                height: "50px",
                width: "50px",
                objectFit: "cover",
                marginRight: "10px",
              }}
            />
            <span>
              {item.TenSanPham}{" "}
              <span className="quantity" style={{ color: "red" }}>
                X{item.quantity}
              </span>
            </span>
            <p>{item.Gia}đ</p>
            <div className="d-flex align-items-center gap-2">
              <button
                className="increase-quantity btn btn-outline-danger rounded-circle"
                onClick={() => updateQuantity(item.MaSanPham, 1)}
              >
                +
              </button>
              <button
                className="decrease-quantity btn btn-outline-danger rounded-circle"
                onClick={() => updateQuantity(item.MaSanPham, -1)}
              >
                -
              </button>
            </div>
          </li>
        ))}
      </ul>
    );
  };

  const updateQuantity = (productId, change) => {
    const updatedCart = cartItems.reduce((acc, item) => {
      if (item.MaSanPham === productId) {
        const newQuantity = item.quantity + change;
        if (newQuantity > 0) {
          acc.push({ ...item, quantity: newQuantity });
        }
      } else {
        acc.push(item);
      }
      return acc;
    }, []);

    setCartItems(updatedCart);
    saveCart(updatedCart);
  };

  // Fetch orders
  const fetchOrders = async () => {
    try {
      if (!user || !user.email) {
        setOrders([]);
        return;
      }

      // Lọc theo Email để đảm bảo luôn lấy đúng đơn hàng của người dùng đang đăng nhập
      const url = `http://localhost:3000/api/donhang/getByEmail/${user.email}`;
      const response = await axios.get(url);
      setOrders(response.data);
    } catch (error) {
      console.error("Lỗi khi lấy đơn hàng:", error);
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

  // Fetch products - dùng LinkAnh có sẵn trong bảng sanpham
  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/sanpham/getAll");
      setProducts(response.data);
    } catch (error) {
      console.error("Lỗi khi lấy sản phẩm:", error);
    }
  };

  useEffect(() => {
    if (isOrdersOpen) {
      fetchOrders();
      fetchOrderDetails();
      fetchProducts();
    }
  }, [isOrdersOpen]);

  const getOrderDetails = (orderId) => {
    return orderDetails.filter((detail) => detail.MaDonHang === orderId);
  };

  const handleBuyAgain = (e, product) => {
    e.stopPropagation(); // Ngăn chặn sự kiện click lan ra ngoài

    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.MaSanPham === product.MaSanPham
      );

      let updatedCart;
      if (existingItem) {
        updatedCart = prevItems.map((item) =>
          item.MaSanPham === product.MaSanPham
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedCart = [
          ...prevItems,
          {
            MaSanPham: product.MaSanPham,
            TenSanPham: product.TenSanPham,
            LinkAnh: product.LinkAnh,
            Gia: product.Gia,
            quantity: 1,
          },
        ];
      }

      saveCart(updatedCart); // Cập nhật localStorage
      return updatedCart;
    });

    // Thông báo cho người dùng
    alert(`Đã thêm ${product.TenSanPham} vào giỏ hàng!`);
    setIsCartOpen(true); // Mở giỏ hàng để xem
    setIsOrdersOpen(false); // Đóng modal đơn hàng
  };

  const getProductInfo = (productId) => {
    return products.find((p) => p.MaSanPham === productId);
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

  const toggleOrderDetails = (orderId) => {
    if (expandedOrderId === orderId) {
      setExpandedOrderId(null);
    } else {
      setExpandedOrderId(orderId);
    }
  };

  // Filter orders theo tab
  const getFilteredOrders = () => {
    if (activeTab === "all") return orders;

    const statusMap = {
      "processing": "Chờ xử lý",
      "processed": "Đã xử lý",
      "shipping": "Đang giao",
      "delivered": "Đã giao",
      "cancelled": "Đã hủy"
    };

    if (statusMap[activeTab]) {
      return orders.filter(o => o.TrangThaiDonHang === statusMap[activeTab]);
    }

    return orders;
  };

  return (
    <header className="test">
      <nav
        className="navbar navbar-expand-lg bg-light fixed-top"
        onClick={() => {
          setIsCartOpen(false);
          setIsOrdersOpen(false);
        }}
        id="navar"
      >
        <div className="container">
          <Link className="navbar-brand" to="/">
            <img
              src={logoImg}
              alt="Logo"
              style={{ height: "180px" }}
            />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-toggle="collapse"
            data-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <div className="d-flex justify-content-center mt-5">
              <div
                className="search-container"
                style={{ height: "60px", position: "relative" }}
              >
                <input
                  type="text"
                  placeholder="Tìm kiếm sản phẩm ..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <i
                  className="fa-solid fa-magnifying-glass"
                  style={{
                    marginRight: "10px",
                    fontSize: "25px",
                    cursor: "pointer",
                  }}
                  onClick={handleSearch}
                ></i>

                <button className="filter-button" id="filter-button">
                  <i className="fa fa-filter"></i>
                  <span>Lọc</span>
                </button>
                <span
                  className="shop-name"
                  style={{
                    position: "absolute",
                    left: "10px",
                    transform: "translateY(-90%)",
                  }}
                >
                  SHOP SHOE
                </span>
              </div>
            </div>
            <div
              className="d-flex justify-content-end p-3"
              style={{ marginLeft: "110px" }}
            >
              {user ? (
                // Đã đăng nhập - Hiển thị tên user
                <div className="account-section me-4" style={{ cursor: "pointer" }}>
                  <i className="fa fa-user"></i>
                  <div>
                    <div style={{ fontWeight: "bold", color: "#b1130e" }}>{user.name}</div>
                    <div onClick={handleLogout} style={{ color: "#666", fontSize: "12px" }}>
                      Đăng xuất <i className="fas fa-sign-out-alt"></i>
                    </div>
                  </div>
                </div>
              ) : (
                // Chưa đăng nhập - Hiển thị link đăng nhập
                <Link to="/login">
                  <div className="account-section me-4">
                    <i className="fa fa-user"></i>
                    <div>
                      <div>Đăng nhập / Đăng ký</div>
                      <div>
                        Tài khoản <i className="fas fa-caret-down"></i>
                      </div>
                    </div>
                  </div>
                </Link>
              )}
              <div
                className="orders-section me-4"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOrdersOpen(true);
                  setIsCartOpen(false);
                }}
              >
                <i className="fa fa-file-text"></i>
                <div>Đơn hàng</div>
              </div>
              <div
                className="cart-section"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsCartOpen(true);
                }}
              >
                <i className="fa fa-shopping-basket"></i>
                <span className="badge">{cartItems.length}</span>
                <div>Giỏ hàng</div>
              </div>
            </div>
          </div>
        </div>
      </nav>
      <div
        className={`modal-cart ${isCartOpen ? "open" : ""}`}
        ref={cartRef}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-container" style={{ width: "550px" }}>
          <div className="cart-header">
            <h3 className="cart-header-title">
              <i className="fa fa-shopping-basket"></i> Giỏ hàng
            </h3>
            <button className="cart-close" onClick={() => setIsCartOpen(false)}>
              <i className="fa fa-times"></i>
            </button>
          </div>
          <div className="cart-body">
            {cartItems.length === 0 ? (
              <div className="gio-hang-trong">
                <i className="fa fa-cart-plus"></i>
                <p>Không có sản phẩm nào trong giỏ hàng của bạn</p>
              </div>
            ) : (
              renderCartItems()
            )}
          </div>
          <div className="cart-footer">
            <div className="cart-total-price">
              <p className="text-tt">Tổng tiền:</p>
              <p className="text-price">{calculateTotalPrice()}đ</p>
            </div>
            <div className="cart-footer-payment">
              <a href="#listProduct" className="them-mon">
                <button
                  className="them-mon"
                  onClick={() => setIsCartOpen(false)}
                >
                  Thêm món hàng
                </button>
              </a>
              <button
                className="thanh-toan disabled"
                onClick={handleCartDetailsClick}
              >
                Chi Tiết Giỏ Hàng
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal đơn hàng - TO HƠN */}
      <div
        className={`modal-orders ${isOrdersOpen ? "open" : ""}`}
        ref={ordersRef}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="orders-container" style={{ width: "750px" }}>
          <div className="orders-header">
            <h3 className="orders-header-title">
              <i className="fa fa-file-text"></i> Đơn hàng của tôi
            </h3>
            <button className="orders-close" onClick={() => setIsOrdersOpen(false)}>
              <i className="fa fa-times"></i>
            </button>
          </div>

          {/* Tabs navigation */}
          <div className="orders-tabs">
            <button
              className={`tab-btn ${activeTab === "all" ? "active" : ""}`}
              onClick={() => setActiveTab("all")}
            >
              Tất cả
            </button>
            <button
              className={`tab-btn ${activeTab === "processing" ? "active" : ""}`}
              onClick={() => setActiveTab("processing")}
            >
              Chờ xử lý
            </button>
            <button
              className={`tab-btn ${activeTab === "processed" ? "active" : ""}`}
              onClick={() => setActiveTab("processed")}
            >
              Đã xử lý
            </button>
            <button
              className={`tab-btn ${activeTab === "shipping" ? "active" : ""}`}
              onClick={() => setActiveTab("shipping")}
            >
              Đang giao
            </button>
            <button
              className={`tab-btn ${activeTab === "delivered" ? "active" : ""}`}
              onClick={() => setActiveTab("delivered")}
            >
              Đã giao
            </button>
            <button
              className={`tab-btn ${activeTab === "cancelled" ? "active" : ""}`}
              onClick={() => setActiveTab("cancelled")}
            >
              Đã hủy
            </button>
          </div>

          <div className="orders-body">
            {getFilteredOrders().length === 0 ? (
              <div className="no-orders">
                <i className="fa fa-inbox"></i>
                <p>Bạn chưa có đơn hàng nào</p>
              </div>
            ) : (
              <div className="orders-list">
                {getFilteredOrders().map((order) => {
                  const details = getOrderDetails(order.MaDonHang);
                  const isExpanded = expandedOrderId === order.MaDonHang;

                  return (
                    <div key={order.MaDonHang} className="order-item">
                      <div className="order-header-info">
                        <div className="order-main-info">
                          <h4 className="order-id">
                            <i className="fas fa-hashtag"></i> Đơn #{order.MaDonHang}
                          </h4>
                          <p className="order-date">
                            <i className="far fa-calendar-alt"></i> {formatDate(order.NgayDat)}
                          </p>
                          <p className="order-payment-method" style={{ fontSize: '13px', color: '#666', margin: '4px 0 0 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <i className="fas fa-credit-card" style={{ color: '#b1130e', fontSize: '12px' }}></i>
                            {order.PhuongThucThanhToan || "Tiền mặt"}
                          </p>
                        </div>
                        <div className="order-right-info">
                          <div className="order-total-price">
                            {formatCurrency(order.TongTien)}
                          </div>
                          <div className={`order-status-badge status-${(order.TrangThaiDonHang || "").toLowerCase().replace(/\s/g, '-')}`}>
                            {order.TrangThaiDonHang === 'Chờ xử lý' && <><i className="fas fa-clock"></i> Chờ xử lý</>}
                            {order.TrangThaiDonHang === 'Đã xử lý' && <><i className="fas fa-check"></i> Đã xử lý</>}
                            {order.TrangThaiDonHang === 'Đang giao' && <><i className="fas fa-truck"></i> Đang giao</>}
                            {order.TrangThaiDonHang === 'Đã giao' && <><i className="fas fa-check-circle"></i> Đã giao</>}
                            {order.TrangThaiDonHang === 'Đã hủy' && <><i className="fas fa-times-circle"></i> Đã hủy</>}
                            {!order.TrangThaiDonHang && <><i className="fas fa-info-circle"></i> {order.TrangThaiDonHang || 'Chờ xử lý'}</>}
                          </div>
                        </div>
                      </div>

                      {/* HIỂN THỊ SẢN PHẨM TRỰC TIẾP */}
                      <div className="product-list">
                        {details.length === 0 ? (
                          <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
                            Không có thông tin chi tiết
                          </div>
                        ) : (
                          details.map((detail, index) => {
                            const product = getProductInfo(detail.MaSanPham);
                            return (
                              <div key={index} className="product-item-detail">
                                <div className="product-image-section">
                                  <Link to={`/menu/ctsp?id=${detail.MaSanPham}`} onClick={() => setIsOrdersOpen(false)}>
                                    {product && product.LinkAnh ? (
                                      <img
                                        src={`${API_URL}/uploads/AnhSP/${product.LinkAnh.split(',')[0].trim()}`}
                                        alt={product.TenSanPham || "Sản phẩm"}
                                        className="product-thumbnail clickable-image"
                                        onError={(e) => {
                                          e.target.style.display = 'none';
                                          e.target.parentElement.innerHTML = '<div class="no-image"><i class="fas fa-image"></i></div>';
                                        }}
                                      />
                                    ) : (
                                      <div className="no-image">
                                        <i className="fas fa-image"></i>
                                      </div>
                                    )}
                                  </Link>
                                </div>
                                <div className="product-info-section">
                                  <Link to={`/menu/ctsp?id=${detail.MaSanPham}`} onClick={() => setIsOrdersOpen(false)} style={{ textDecoration: 'none' }}>
                                    <h6 className="product-name clickable-name">
                                      {product ? product.TenSanPham : `Sản phẩm #${detail.MaSanPham}`}
                                    </h6>
                                  </Link>
                                  <p className="product-brand" style={{ fontSize: '12px', color: '#666', margin: '0 0 4px 0' }}>
                                    <i className="fas fa-tag" style={{ marginRight: '4px' }}></i>
                                    Hãng: <strong>{product?.Hang || "N/A"}</strong>
                                  </p>

                                  <p className="product-rating" style={{ fontSize: '12px', color: '#ffa500', margin: '0 0 4px 0' }}>
                                    <i className="fas fa-star" style={{ marginRight: '4px' }}></i>
                                    {product?.Sao || "0"} sao
                                  </p>
                                  <p className="product-category">
                                    {product && product.PhanLoai ? product.PhanLoai : ""}
                                  </p>
                                  <div className="product-qty-price">
                                    <span className="qty-text">x{detail.SoLuong}</span>
                                    <span className="price-text">{formatCurrency(detail.Gia)}</span>
                                  </div>
                                </div>
                                <div className="product-total-section">
                                  <div className="item-total">
                                    {formatCurrency(detail.Gia * detail.SoLuong)}
                                  </div>
                                  <button
                                    className="buy-again-btn"
                                    onClick={(e) => handleBuyAgain(e, {
                                      MaSanPham: detail.MaSanPham,
                                      TenSanPham: product?.TenSanPham || `Sản phẩm #${detail.MaSanPham}`,
                                      LinkAnh: product?.LinkAnh || "",
                                      Gia: detail.Gia
                                    })}
                                  >
                                    Mua lại
                                  </button>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
      <div
        className="text-center bg-white border-bottom"
        style={{ paddingTop: "200px" }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-10">
              <div className="main-navigation">
                <nav className="header-menu">
                  <ul className="menu food-nav-menu">
                    <li>
                      <Link to="/menu">Home</Link>
                    </li>
                    <li>
                      <Link to="/menu/sanpham">Sản phẩm</Link>
                    </li>
                    <li>
                      <Link to="/menu/phukien" style={{ fontSize: "22px" }}>
                        Phụ trang
                      </Link>
                    </li>
                    <li>
                      <Link to="/menu/giohang">Giỏ Hàng</Link>
                    </li>
                    <li>
                      <Link to="/menu/tintuc">Tin tức</Link>
                    </li>
                    <li>
                      <Link to="/menu/lienhe">Liên hệ</Link>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
