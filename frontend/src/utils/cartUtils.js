import { jwtDecode } from "jwt-decode";

/**
 * Kiểm tra user đã đăng nhập chưa
 * @returns {boolean} true nếu đã đăng nhập
 */
export const isLoggedIn = () => {
    try {
        const token = sessionStorage.getItem("token");
        if (token) {
            const decoded = jwtDecode(token);
            // Kiểm tra token còn hạn không
            if (decoded.exp && decoded.exp * 1000 < Date.now()) {
                return false;
            }
            return true;
        }
    } catch (error) {
        console.error("Error checking login:", error);
    }
    return false;
};

/**
 * Lấy user ID từ token JWT
 * @returns {string} User ID hoặc "guest" nếu chưa đăng nhập
 */
export const getUserId = () => {
    try {
        const token = sessionStorage.getItem("token");
        if (token) {
            const decoded = jwtDecode(token);
            // Sử dụng MaKhachHang hoặc Email làm identifier
            return decoded.MaKhachHang || decoded.Email || decoded.id || "guest";
        }
    } catch (error) {
        console.error("Error decoding token:", error);
    }
    return "guest";
};

/**
 * Lấy cart key riêng cho mỗi user
 * @returns {string} Cart key dạng "cart_<userId>"
 */
export const getCartKey = () => {
    const userId = getUserId();
    return `cart_${userId}`;
};

/**
 * Lấy giỏ hàng của user hiện tại
 * @returns {Array} Danh sách sản phẩm trong giỏ hàng
 */
export const getCart = () => {
    try {
        const cartKey = getCartKey();
        const savedCart = sessionStorage.getItem(cartKey);
        return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
        console.error("Error getting cart:", error);
        return [];
    }
};

/**
 * Lưu giỏ hàng cho user hiện tại
 * @param {Array} cartItems - Danh sách sản phẩm trong giỏ hàng
 */
export const saveCart = (cartItems) => {
    try {
        const cartKey = getCartKey();
        sessionStorage.setItem(cartKey, JSON.stringify(cartItems));
    } catch (error) {
        console.error("Error saving cart:", error);
    }
};

/**
 * Xóa giỏ hàng của user hiện tại
 */
export const clearCart = () => {
    try {
        const cartKey = getCartKey();
        sessionStorage.removeItem(cartKey);
    } catch (error) {
        console.error("Error clearing cart:", error);
    }
};
