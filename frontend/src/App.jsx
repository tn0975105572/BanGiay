import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./components/Home";
import SanPham from "./components/SanPham";
import PhuKien from "./components/PhuKien";
import GioHang from "./components/CTDH";
import TinTuc from "./components/TinTuc";
import LienHe from "./components/LienHe";
import CTSP from "./components/CTSP";
import DONHANG from "./components/DonHang";
import DanhSachDonHang from "./components/DanhSachDonHang";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Menu from "./pages/Menu";

function App() {
  return (
    <Router>
      <Routes>
        {/* Trang chủ mặc định là Menu, không cần đăng nhập */}
        <Route path="/" element={<Navigate to="/menu" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        <Route path="/menu" element={<Menu />}>
          <Route index element={<Home />} />
          <Route path="sanpham" element={<SanPham />} />
          <Route path="phukien" element={<PhuKien />} />
          <Route path="giohang" element={<GioHang />} />
          <Route path="tintuc" element={<TinTuc />} />
          <Route path="lienhe" element={<LienHe />} />
          <Route path="ctsp" element={<CTSP />} />
          <Route path="donhang" element={<DONHANG />} />
          <Route path="danhsachdonhang" element={<DanhSachDonHang />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
