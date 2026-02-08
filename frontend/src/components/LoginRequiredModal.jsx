import React, { useEffect, useRef } from "react";
import { LogIn, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LoginRequiredModal = ({ isVisible, onClose }) => {
    const modalRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (modalRef.current) {
            if (isVisible) {
                modalRef.current.classList.add("visible");
            } else {
                modalRef.current.classList.remove("visible");
            }
        }
    }, [isVisible]);

    const handleLogin = () => {
        onClose();
        navigate("/login");
    };

    const handleContinue = () => {
        onClose();
    };

    if (!isVisible) return null;

    return (
        <div className="overlay visible" ref={modalRef}>
            <div className="card" style={{
                textAlign: "center",
                padding: "30px",
                borderRadius: "16px",
                boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
                animation: "slideIn 0.3s ease-out"
            }}>
                <div className="icon" style={{ marginBottom: "15px" }}>
                    <div style={{
                        width: "80px",
                        height: "80px",
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto",
                        animation: "pulse 1.5s infinite"
                    }}>
                        <ShoppingCart size={40} style={{ color: "white" }} />
                    </div>
                </div>

                <div className="message" style={{
                    fontSize: "24px",
                    fontWeight: "bold",
                    color: "#333",
                    marginBottom: "10px"
                }}>
                    Vui lòng đăng nhập!
                </div>

                <div className="sub-message" style={{
                    color: "#666",
                    marginBottom: "25px",
                    fontSize: "14px"
                }}>
                    Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng
                </div>

                <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                    <button
                        className="btn"
                        onClick={handleContinue}
                        style={{
                            padding: "12px 24px",
                            borderRadius: "8px",
                            border: "2px solid #ddd",
                            background: "white",
                            color: "#666",
                            fontWeight: "600",
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                            whiteSpace: "nowrap",
                            minWidth: "120px"
                        }}
                    >
                        Tiếp tục xem
                    </button>
                    <button
                        className="btn"
                        onClick={handleLogin}
                        style={{
                            padding: "12px 24px",
                            borderRadius: "8px",
                            border: "none",
                            background: "linear-gradient(135deg, #b1130e 0%, #e74c3c 100%)",
                            color: "white",
                            fontWeight: "600",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "8px",
                            transition: "all 0.3s ease",
                            whiteSpace: "nowrap",
                            minWidth: "160px"
                        }}
                    >
                        <LogIn size={18} />
                        Đăng nhập ngay
                    </button>
                </div>
            </div>

            <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
      `}</style>
        </div>
    );
};

export default LoginRequiredModal;
