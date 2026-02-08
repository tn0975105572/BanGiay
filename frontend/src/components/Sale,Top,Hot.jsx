import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import ModalNotification from "./ModalNotification";
import LoginRequiredModal from "./LoginRequiredModal";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { getCart, saveCart, isLoggedIn } from "../utils/cartUtils";

const API_URL = import.meta.env.VITE_API_URL;

const ProductCarousel = ({ tag, carouselId }) => {
  const navigate = useNavigate();
  const [modalVisible, setModalVisible] = useState(false);
  const [loginModalVisible, setLoginModalVisible] = useState(false);
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [discounts, setDiscounts] = useState({});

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

      saveCart(updatedCart);
      return updatedCart;
    });

    setCurrentProduct(product);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  useEffect(() => {
    setCartItems(getCart());
  }, []);

  useEffect(() => {
    if (cartItems.length > 0) {
      saveCart(cartItems);
    }
  }, [cartItems]);

  useEffect(() => {
    axios
      .get(`${API_URL}/api/sanpham/random?tag=${tag}`)
      .then((response) => {
        if (Array.isArray(response.data)) {
          setProducts(response.data);
          const discountPromises = response.data.map((product) =>
            axios
              .get(`${API_URL}/api/magiamgia/getById/${product.GiamGia}`)
              .then((res) => {
                if (res.data) {
                  return {
                    id: product.GiamGia,
                    value: parseFloat(res.data.GiaTri),
                  };
                }
              })
          );

          Promise.all(discountPromises).then((discountsArray) => {
            const discountsObj = discountsArray.reduce((acc, discount) => {
              if (discount) {
                acc[discount.id] = discount.value;
              }
              return acc;
            }, {});
            setDiscounts(discountsObj);
          });
        }
      })
      .catch((error) =>
        console.error(`Error fetching products for tag ${tag}:`, error)
      );
  }, [tag]);

  const chunkArray = (arr, size) => {
    return Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
      arr.slice(i * size, i * size + size)
    );
  };

  const processImageUrl = (url) => {
    if (!url) return "";
    return `${API_URL}/uploads/AnhSP/${url.replace(/\\/g, "/")}`;
  };

  const productGroups = chunkArray(products, 4);

  return (
    <div
      id={carouselId}
      className="carousel slide"
      data-bs-ride="carousel"
      data-bs-wrap="true"
    >
      <ModalNotification
        isVisible={modalVisible}
        onClose={closeModal}
        product={currentProduct}
      />
      <LoginRequiredModal
        isVisible={loginModalVisible}
        onClose={() => setLoginModalVisible(false)}
      />
      <div className="carousel-inner">
        {productGroups.map((group, index) => (
          <div
            key={index}
            className={`carousel-item ${index === 0 ? "active" : ""}`}
          >
            <div className="row">
              {group.map((product, j) => {
                const imagePaths =
                  product.LinkAnh.split(",").map(processImageUrl);
                const formattedPrice = new Intl.NumberFormat("vi-VN", {
                  style: "currency",
                  currency: "VND",
                }).format(product.Gia);
                const discountValue = discounts[product.GiamGia] || 0;

                const discountedPrice = product.Gia * (1 - discountValue / 100);
                const formattedDiscountedPrice = new Intl.NumberFormat(
                  "vi-VN",
                  {
                    style: "currency",
                    currency: "VND",
                  }
                ).format(discountedPrice);

                return (
                  <div key={j} className="col-md-3">
                    <div className="product-image">
                      {product.Tag?.toLowerCase() === "top" && (
                        <div className="flash"></div>
                      )}

                      <Link
                        to={`/menu/ctsp?id=${product.MaSanPham}`}
                        className="text-decoration-none"
                      >
                        <img
                          alt={product.TenSanPham}
                          className="img-fluid"
                          style={{
                            height: "225px",
                            width: "100%",
                            objectFit: "cover",
                          }}
                          src={imagePaths[0] || ""}
                        />
                      </Link>

                      <div
                        className="thumbnail-images"
                        style={{ marginTop: 10 }}
                      >
                        {imagePaths.slice(1, 4).map((imgPath, k) => (
                          <img
                            key={k}
                            alt="Thumbnail"
                            height="100px"
                            src={imgPath}
                            width="200px"
                          />
                        ))}
                      </div>
                      {discountValue > 0 && (
                        <div
                          className="discount-badge"
                          style={{ borderRadius: "12%" }}
                        >
                          -{discountValue}%
                        </div>
                      )}
                      <button
                        className="choose-button them"
                        onClick={() => handleAddToCart(product)}
                      >
                        TÙY CHỌN
                      </button>
                    </div>
                    <div className="text-center mt-3">
                      <div
                        className="product-title"
                        style={{
                          fontFamily:
                            "Georgia, 'Times New Roman', Times, serif",
                          marginTop: "60px",
                        }}
                      >
                        {product.TenSanPham}
                      </div>
                      <div className="product-brand">{product.Hang}</div>
                      <div className="price">{formattedDiscountedPrice}</div>
                      <div className="original-price">{formattedPrice}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target={`#${carouselId}`}
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target={`#${carouselId}`}
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
      </button>
    </div>
  );
};

export default ProductCarousel;
