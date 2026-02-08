import { useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import { auth, provider, signInWithPopup } from "./firebaseConfig"; // Import Firebase
import FacebookLogin from "react-facebook-login"; // Import Facebook Login
import "../styles/Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/api/taikhoan/login",
        {
          Email: email,
          MatKhau: password,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.data && response.data.token) {
        sessionStorage.setItem("token", response.data.token);
        const decodedToken = jwtDecode(response.data.token);

        if (decodedToken.Role === "admin") {
          if (window.confirm("Vào trang admin?")) {
            window.location.href = "http://localhost:3002/";
          } else {
            navigate("/menu");
          }
        } else {
          alert("Welcome User");
          navigate("/menu");
        }
      }
    } catch (error) {
      alert("Email hoặc mật khẩu không đúng hoặc có lỗi xảy ra!");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const userData = {
        email: user.email,
      };
      const response = await axios.post(
        "http://localhost:3000/api/taikhoan/google-login",
        userData,
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.data && response.data.token) {
        sessionStorage.setItem("token", response.data.token);
        alert("Đăng nhập thành công!");
        navigate("/menu");
      }
    } catch (error) {
      console.error("Error during Google login:", error);
      alert("Đăng nhập Google thất bại!");
    }
  };

  const responseFacebook = async (response) => {
    if (response.accessToken) {
      const userData = {
        email: response.email,
        name: response.name,
      };
      try {
        const res = await axios.post(
          "http://localhost:3000/api/taikhoan/facebook-login",
          userData,
          {
            headers: { "Content-Type": "application/json" },
          }
        );

        if (res.data && res.data.token) {
          sessionStorage.setItem("token", res.data.token);
          alert("Đăng nhập thành công vào Facebook!");
          navigate("/menu");
        }
      } catch (error) {
        console.error("Error during Facebook login:", error);
        alert("Đăng nhập Facebook thất bại!");
      }
    }
  };

  return (
    <section className="login-container">
      <div className="form-box">
        <div className="form-value">
          <form onSubmit={handleLogin}>
            <h2>Login</h2>
            <div className="inputbox">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label>Email</label>
            </div>
            <div className="inputbox">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label>Password</label>
            </div>
            <div className="forget">
              <label>
                <input type="checkbox" /> Remember Me
                <a href="#"> Forget Password</a>
              </label>
            </div>
            <button className="btn123" type="submit">
              Log in
            </button>
            <div
              className="social-login"
              style={{
                display: "flex",
                gap: "5px",
                align: "center",
                justifyContent: "center",
              }}
            >
              <img
                src="https://cdn-icons-png.flaticon.com/128/300/300221.png"
                alt="Google Login"
                style={{
                  width: "40px",
                  height: "40px",
                  cursor: "pointer",
                  marginTop: "20px",
                }}
                onClick={handleGoogleLogin}
              />

              <FacebookLogin
                appId="1891835694900676"
                autoLoad={false}
                fields="name,email,picture"
                callback={responseFacebook}
                icon={
                  <img
                    src="/facebook.png"
                    alt="Facebook"
                    style={{ width: "40px", height: "40px", border: "none" }}
                  />
                }
                textButton=""
                cssClass="facebook-icon-btn"
              />
            </div>

            <div className="register">
              <p>
                Don't have an account? <a href="/SignUp">Register</a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Login;
