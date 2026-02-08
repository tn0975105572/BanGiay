import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import axios from "axios";

const UsersTable = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 8;
  const [users, setUsers] = useState([]);
  const openEditModal = (user) => {
    setNewUser(user);
    setShowModal(true);
  };
  // State for the modal and new user form
  const [showModal, setShowModal] = useState(false);
  const [newUser, setNewUser] = useState({
    Email: "",
    TaiKhoan: "",
    MatKhau: "",
    SDT: "",
    NgaySinh: "",
    Role: "thuong", // Default value
    LoaiTaiKhoan: "khachhang", // Default value
  });

  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/taikhoan/getAll"
      );
      setUsers(response.data);
      setTotalPages(Math.ceil(response.data.length / itemsPerPage));
      setFilteredUsers(response.data.slice(0, itemsPerPage)); // Set initial users for the first page
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    setFilteredUsers(users.slice(startIndex, endIndex));
  }, [currentPage, users]);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    const filtered = users.filter(
      (user) =>
        user.Email.toLowerCase().includes(term) ||
        user.TaiKhoan.toLowerCase().includes(term)
    );
    setFilteredUsers(filtered.slice(0, itemsPerPage));
    setTotalPages(Math.ceil(filtered.length / itemsPerPage));
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setNewUser((prev) => ({ ...prev, [name]: value }));
  };
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:3000/api/taikhoan/update/${newUser.TaiKhoan}`,
        newUser
      );
      alert("Sửa thành công thông tin người dùng!");
      fetchUsers();
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error("Error updating user:", error);
      alert("An error occurred while updating the user.");
    }
  };

  const resetForm = () => {
    setNewUser({
      Email: "",
      TaiKhoan: "",
      MatKhau: "",
      SDT: "",
      NgaySinh: "",
      Role: "thuong",
      LoaiTaiKhoan: "khachhang",
    });
  };
  const handleDelete = async (TaiKhoan) => {
    try {
      await axios.delete(
        `http://localhost:3000/api/taikhoan/delete/${TaiKhoan}`
      );
      alert("Đã xóa người dùng thành công!");
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("An error occurred while deleting the user.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/api/taikhoan/create", newUser);
      alert("User added successfully!");
      fetchUsers();
      setShowModal(false);
      setNewUser({
        Email: "",
        TaiKhoan: "",
        MatKhau: "",
        SDT: "",
        NgaySinh: "",
        Role: "thuong",
        LoaiTaiKhoan: "khachhang",
      }); // Reset form
    } catch (error) {
      console.error("Error adding user:", error);
      alert("An error occurred while adding the user.");
    }
  };

  return (
    <motion.div
      className="bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-100">Users</h2>
        <div className="flex gap-4">
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Thêm mới
          </button>
          <div className="relative">
            <input
              type="text"
              placeholder="Tìm kiếm người dùng..."
              className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
              onChange={handleSearch}
              value={searchTerm}
            />
            <Search
              className="absolute left-3 top-2.5 text-gray-400"
              size={18}
            />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700">
          <thead>
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Username
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Vai Trò
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Loại Tài Khoản
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {filteredUsers.map((user) => (
              <motion.tr
                key={user.Email}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {user.Email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {user.TaiKhoan}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {user.Role}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {user.LoaiTaiKhoan}
                </td>

                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  <button
                    onClick={() => openEditModal(user)}
                    className="text-indigo-400 hover:text-indigo-300 mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(user.TaiKhoan)}
                    className="text-red-400 hover:text-red-300"
                  >
                    Delete
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center mt-4">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          className="text-blue-500 hover:text-blue-400"
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <div className="flex items-center space-x-2">
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index + 1}
              onClick={() => setCurrentPage(index + 1)}
              className={`px-2 py-1 rounded ${
                currentPage === index + 1
                  ? "bg-blue-500 text-white"
                  : "text-blue-500 hover:bg-blue-100"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
        <button
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          className="text-blue-500 hover:text-blue-400"
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>

      {/* Modal for adding new user */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <motion.div
            className="bg-gray-800 rounded-lg p-6 w-1/3 z-60"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
          >
            <h3 className="text-lg font-semibold text-gray-100 mb-4">
              {newUser.TaiKhoan ? "Cập nhật người dùng" : "Thêm người dùng mới"}
            </h3>
            <form onSubmit={handleUpdate} className="flex flex-col gap-2">
              <input
                type="text"
                name="TaiKhoan"
                value={newUser.TaiKhoan}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                readOnly
              />
              <input
                type="text"
                name="Email"
                placeholder="Email"
                value={newUser.Email}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <input
                type="password"
                name="MatKhau"
                placeholder="Mật khẩu"
                value={newUser.MatKhau}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <input
                type="text"
                name="SDT"
                placeholder="Số điện thoại"
                value={newUser.SDT}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <input
                type="date"
                name="NgaySinh"
                value={newUser.NgaySinh}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <select
                name="Role"
                value={newUser.Role}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              >
                <option value="admin">Admin</option>
                <option value="thuong">Thường</option>
              </select>
              <select
                name="LoaiTaiKhoan"
                value={newUser.LoaiTaiKhoan}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              >
                <option value="nhanvien">Nhân viên</option>
                <option value="khachhang">Khách hàng</option>
              </select>
              <button
                type="submit"
                className="text-white bg-green-500 hover:bg-green-600 rounded px-4 py-2 mt-4"
              >
                Cập nhật người dùng
              </button>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-white bg-red-500 hover:bg-red-600 rounded px-4 py-2 mt-2"
              >
                Hủy
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default UsersTable;
