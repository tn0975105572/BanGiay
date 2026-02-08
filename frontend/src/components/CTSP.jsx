import { useState, useEffect } from "react";
import styles from "../styles/CTSP.module.css";
import ModalNotification from "./ModalNotification";
import LoginRequiredModal from "./LoginRequiredModal";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { getCart, saveCart, isLoggedIn } from "../utils/cartUtils";

const CTSP = () => {
  const URL_API = import.meta.env.VITE_API_URL;
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const id = searchParams.get("id");
  const [cartItems, setCartItems] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [loginModalVisible, setLoginModalVisible] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState({});
  const [images, setImages] = useState([]);
  const [products, setProducts] = useState([]);
  const [tag, setTag] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    setCartItems(getCart());
  }, []);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `${URL_API}/api/sanpham/getById/${id}`
        );
        const fetchedProduct = response.data[0];
        setProduct(fetchedProduct);

        if (fetchedProduct?.LinkAnh) {
          const imageLinks = fetchedProduct.LinkAnh.split(",").map(
            (link) => `${URL_API}/uploads/AnhSP/${link.trim()}`
          );
          setImages(imageLinks);
        }
        setTag(fetchedProduct.Tag);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchProduct();
  }, [URL_API, id]);

  useEffect(() => {
    const fetchRandomProducts = async () => {
      if (tag) {
        try {
          const response = await axios.get(
            `${URL_API}/api/sanpham/random?tag=${tag}`
          );
          setProducts(response.data.slice(0, 4));
        } catch (error) {
          console.error("Error fetching random products:", error);
        }
      }
    };

    fetchRandomProducts();
  }, [tag, URL_API]);

  useEffect(() => {
    if (cartItems.length > 0) {
      saveCart(cartItems);
    }
  }, [cartItems]);

  const handleSimilarProductClick = async (productId) => {
    try {
      const response = await axios.get(
        `${URL_API}/api/sanpham/random?tag=${tag}`
      );
      setProducts(response.data.slice(0, 4));
    } catch (error) {
      console.error("Error fetching random products:", error);
    }
  };

  const handleQuantityChange = (e) => {
    const newQuantity = Math.max(1, Number(e.target.value) || 1);
    setQuantity(newQuantity);
  };

  const handleAddToCart = (product) => {
    // Kiểm tra đăng nhập trước khi thêm giỏ hàng
    if (!isLoggedIn()) {
      setLoginModalVisible(true);
      return;
    }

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

      saveCart(updatedCart); // Cập nhật ngay lập tức
      return updatedCart;
    });

    setCurrentProduct(product);
    setModalVisible(true);
  };

  const closeModal = () => setModalVisible(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  const nextImage = () =>
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  const prevImage = () =>
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );

  return (
    <>
      <ModalNotification
        isVisible={modalVisible}
        onClose={closeModal}
        product={currentProduct}
      />
      <LoginRequiredModal
        isVisible={loginModalVisible}
        onClose={() => setLoginModalVisible(false)}
      />

      <div
        className={`${styles.trichdan} text-secondary mb-4`}
        style={{ marginLeft: "100px" }}
      >
        Home / Sneakers / Air Jordan / {product.TenSanPham}
      </div>

      <div className="row">
        <div className={`col-md-2 mb-4`} style={{ marginLeft: "70px" }}>
          <p className={`${styles.Tenmaugiay} fw-bold mb-4`}>
            Mẫu Giày Thuộc Thương Hiệu
          </p>
          <span className="fw-bold">
            Used available<span className={styles.usedAvailableArrow}></span>
          </span>
          <p>
            Returning for the first time since 2012,
            <br />
            The Air Jordan 4 'Military Blue' is set to be
            <br />
            one of the most sought-after releases of 2024.
          </p>
          <p className="text-info">
            <u>Read More</u>
          </p>
          <p className="mt-4 text-secondary">
            <b>Style Code:</b> FV5029-141
            <br />
            <b>Condition:</b> Brand New
            <br />
            <b>Release Date:</b> 2024-05-04
            <br />
            100% Authentic
          </p>
        </div>

        <div className="col-md-9 mb-4">
          <div className="container">
            <div className="row lodo" style={{ width: "110%" }}>
              <div
                className="card11"
                style={{ display: "flex", justifyContent: "center" }}
              >
                <div className="flex flex-col items-center p-4">
                  <div
                    className={`relative rounded-2xl shadow-lg transition-transform duration-300 hover:scale-105 ${zoom ? "scale-125" : ""
                      }`}
                    onMouseEnter={() => setZoom(true)}
                    onMouseLeave={() => setZoom(false)}
                  >
                    <img
                      src={images[currentIndex]}
                      alt="Gallery"
                      className="transition-transform duration-300"
                      style={{
                        width: "680px",
                        height: "540px",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                  <div className="mt-4 flex gap-4">
                    <button
                      onClick={prevImage}
                      className="px-4 py-2 bg-gray-800 text-white rounded-lg shadow hover:bg-gray-700"
                    >
                      ❮
                    </button>
                    <button
                      onClick={nextImage}
                      className="px-4 py-2 bg-gray-800 text-white rounded-lg shadow hover:bg-gray-700"
                    >
                      ❯
                    </button>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="product-content">
                    <h3 className="product-title23">{product.TenSanPham}</h3>
                    <a
                      href="#"
                      className="product-link btn btn-primary btn-sm mb-2"
                    >
                      Visit Nike Store
                    </a>
                    <div className="product-rating mb-2">
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star-half-alt"></i>
                      <span className="ml-1">{product.Sao} (21)</span>
                    </div>
                    <div className="mb-4 mt-3">
                      {product.GiamGia > 0 ? (
                        <>
                          <div className="d-flex align-items-center gap-3 mb-1">
                            <span className="text-decoration-line-through text-muted fs-4">
                              {new Intl.NumberFormat("vi-VN", {
                                style: "currency",
                                currency: "VND",
                              }).format(parseFloat(product.Gia))}
                            </span>
                            <span className="badge bg-dark rounded-pill">
                              Giảm {product.GiamGia}%
                            </span>
                          </div>
                          <div
                            className="fw-bold text-dark"
                            style={{
                              fontSize: "3.5rem",
                              lineHeight: 1,
                              fontWeight: "bold",
                            }}
                          >
                            {new Intl.NumberFormat("vi-VN", {
                              style: "currency",
                              currency: "VND",
                            }).format(
                              parseFloat(product.Gia) *
                              (1 - product.GiamGia / 100)
                            )}
                          </div>
                        </>
                      ) : (
                        <div
                          className="fw-bold text-dark"
                          style={{
                            fontSize: "3.5rem",
                            lineHeight: 1,
                            fontWeight: "bold",
                          }}
                        >
                          {new Intl.NumberFormat("vi-VN", {
                            style: "currency",
                            currency: "VND",
                          }).format(parseFloat(product.Gia))}
                        </div>
                      )}
                    </div>
                    <div className="product-detail mb-3">
                      <h4>About this item:</h4>
                      <p style={{ width: "500px" }}>{product.MoTa}</p>
                      <ul className="list-unstyled">
                        <li>
                          <strong>Tag:</strong> {product.Tag}
                        </li>
                        <li>
                          <strong>Company:</strong> {product.Hang}
                        </li>
                        <li>
                          <strong>Category:</strong> Shoes
                        </li>
                        <li>
                          <strong>Shipping Area:</strong> All over the world
                        </li>
                        <li>
                          <strong>Shipping Fee:</strong> Free
                        </li>
                      </ul>
                    </div>
                    <div className="purchase-info mb-4">
                      <input
                        type="number"
                        className="form-control d-inline w-25 mr-2"
                        min="1"
                        value={quantity}
                        onChange={handleQuantityChange}
                      />
                      <button
                        className="btn btn-primary"
                        onClick={() => handleAddToCart(product, quantity)}
                      >
                        Add to Cart <i className="fas fa-shopping-cart"></i>
                      </button>
                      <button className="btn btn-danger">Compare</button>
                    </div>
                    <div className="social-links">
                      <p>Share At:</p>
                      <a
                        href="#"
                        className="btn btn-outline-dark rounded-circle"
                      >
                        <i className="fab fa-facebook-f"></i>
                      </a>
                      <a
                        href="#"
                        className="btn btn-outline-dark rounded-circle"
                      >
                        <i className="fab fa-twitter"></i>
                      </a>
                      <a
                        href="#"
                        className="btn btn-outline-dark rounded-circle"
                      >
                        <i className="fab fa-instagram"></i>
                      </a>
                      <a
                        href="#"
                        className="btn btn-outline-dark rounded-circle"
                      >
                        <i className="fab fa-whatsapp"></i>
                      </a>
                      <a
                        href="#"
                        className="btn btn-outline-dark rounded-circle"
                      >
                        <i className="fab fa-pinterest"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.mota}>
        <p className="fs-3 fw-bold ms-3 mt-4">Mô tả chi tiết sản phẩm:</p>
        <p className="mx-5 mt-4">
          Giày thể thao sneaker là sự lựa chọn hoàn hảo cho những ai yêu thích
          sự thoải mái, năng động và phong cách. Được thiết kế với đế giày bằng
          cao su chắc chắn và mặt trên bằng vải hoặc da tổng hợp, giày sneaker
          không chỉ mang lại sự êm ái cho đôi chân mà còn giúp bạn dễ dàng di
          chuyển trên nhiều loại địa hình khác nhau.
        </p>
        <div className="row justify-content-center">
          <div className="col-auto">
            <img
              src="https://product.hstatic.net/1000037727/product/bang-so-do-kich-thuoc_925dffda1e554a5db82d02f532b79d1e_1024x1024.jpg"
              alt="Centered Image"
              className="img-fluid"
            />
          </div>
        </div>
      </div>

      <div
        className="container mt-4"
        style={{ border: "1px solid rgb(227, 214, 214)" }}
      >
        <div className="rating-box">
          <div className="row">
            <div className="col-md-3 text-center">
              <h2 className="text-success">4/5</h2>
              <div className="text-warning">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star-half-alt"></i>
              </div>
              <p>(2 đánh giá)</p>
              <button className="btn btn-success">Gửi đánh giá của bạn</button>
            </div>
            <div className="col-md-9">
              <div className="btn-group" role="group">
                <button type="button" className="btn btn-outline-secondary">
                  Tất cả
                </button>
                <button type="button" className="btn btn-outline-secondary">
                  5 Điểm (1)
                </button>
                <button type="button" className="btn btn-outline-secondary">
                  4 Điểm (0)
                </button>
                <button type="button" className="btn btn-outline-secondary">
                  3 Điểm (1)
                </button>
                <button type="button" className="btn btn-outline-secondary">
                  2 Điểm (0)
                </button>
                <button type="button" className="btn btn-outline-secondary">
                  1 Điểm (0)
                </button>
                <button type="button" className="btn btn-outline-secondary">
                  Có hình ảnh (0)
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="review mt-4">
          <div className="d-flex">
            <div className="text-warning">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star-half-alt"></i>
            </div>
            <div className="ms-2">
              <strong>a</strong>
              <p>a</p>
              <div className="actions">
                <a href="#" className="me-3">
                  <i className="fas fa-reply"></i> Gửi trả lời
                </a>
                <a href="#" className="me-3">
                  <i className="fas fa-thumbs-up"></i> Hữu ích
                </a>
                <a href="#" className="me-3">
                  <i className="fas fa-exclamation-triangle"></i> Báo cáo sai
                  phạm
                </a>
                <span>• 15:51 30/09/2024</span>
              </div>
            </div>
          </div>
        </div>
        <div className="review">
          <div className="d-flex">
            <div className="text-warning">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </div>
            <div className="ms-2">
              <strong>a</strong>
              <p>ae</p>
              <div className="actions">
                <a href="#" className="me-3">
                  <i className="fas fa-reply"></i> Gửi trả lời
                </a>
                <a href="#" className="me-3">
                  <i className="fas fa-thumbs-up"></i> Hữu ích
                </a>
                <a href="#" className="me-3">
                  <i className="fas fa-exclamation-triangle"></i> Báo cáo sai
                  phạm
                </a>
                <span>• 15:21 27/09/2024</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sptuongtu">
        <p className="fs-3 fw-bold ms-3 mt-4">Sản Phẩm Ngẫu Nhiên:</p>
        <div className="dssanpham d-flex gap-3 mx-3 mt-4">
          {products.length > 0 ? (
            products.map((product) => (
              <div
                key={product.MaSanPham}
                className="sanpham border border-secondary w-25"
              >
                <Link
                  to={`/menu/ctsp?id=${product.MaSanPham}`}
                  className="text-decoration-none"
                >
                  <img
                    src={`http://localhost:3000/uploads/AnhSP/${product.LinkAnh.split(
                      ","
                    )[0].trim()}`}
                    className="img-fluid"
                    alt={product.TenSanPham}
                    onClick={() => handleSimilarProductClick(product.MaSanPham)}
                  />
                </Link>
                <div className="product-pod p-3">
                  <h1>{product.Hang}</h1>
                  <h3 className="u-bold fw-bold text-center">
                    {product.TenSanPham}
                  </h3>
                  <p className="u-body mt-2">
                    <span className="u">
                      <span className="u-flex">
                        {new Intl.NumberFormat("vi-VN", {
                          style: "currency",
                          currency: "VND",
                        }).format(parseFloat(product.Gia))}
                      </span>
                    </span>
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p>Loading products...</p>
          )}
        </div>
      </div>
    </>
  );
};

export default CTSP;
