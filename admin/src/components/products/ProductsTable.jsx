import { motion } from "framer-motion";
import { Edit, Search, Trash2, Plus } from "lucide-react";
import { useState, useEffect } from "react";
import axios from "axios";

const ProductsTable = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    MaSanPham: "",
    TenSanPham: "",
    Hang: "",
    Gia: "",
    SoLuong: "",
    MoTa: "",
    Tag: "",
    Sao: "",
    GiamGia: "",
    MaNhaCungCap: "",
  });
  const [editProduct, setEditProduct] = useState({});
  const [images, setImages] = useState([]);
  const [discountCodes, setDiscountCodes] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  const handleDeleteProduct = async (productId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
      try {
        await axios.delete(
          `http://localhost:3000/api/sanpham/delete/${productId}`
        );
        alert("Xóa sản phẩm thành công!");
        setFilteredProducts((prev) =>
          prev.filter((product) => product.MaSanPham !== productId)
        );
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("Đã xảy ra lỗi khi xóa sản phẩm.");
      }
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/sanpham/getAll"
      );
      const products = response.data.map((product) => {
        const imageUrl = product.LinkAnh
          ? `http://localhost:3000/uploads/AnhSP/${product.LinkAnh.split(
              ","
            )[0].replace(/\\/g, "/")}`
          : "https://via.placeholder.com/150";

        return {
          MaSanPham: product.MaSanPham,
          TenSanPham: product.TenSanPham,
          Hang: product.Hang || "Unknown",
          Gia: parseFloat(product.Gia),
          SoLuong: product.SoLuong,
          MoTa: product.MoTa || "",
          Tag: product.Tag || "",
          Sao: product.Sao,
          GiamGia: product.GiamGia || "0",
          MaNhaCungCap: product.MaNhaCungCap || "",
          image: imageUrl,
        };
      });
      setFilteredProducts(products);
    } catch (error) {
      console.error("Error fetching products data:", error);
    }
  };

  useEffect(() => {
    const fetchDiscountCodes = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/magiamgia/getAll"
        );
        setDiscountCodes(response.data);
      } catch (error) {
        console.error("Error fetching discount codes:", error);
      }
    };

    const fetchSuppliers = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/nhacungcap/getAll"
        );
        setSuppliers(response.data);
      } catch (error) {
        console.error("Error fetching suppliers:", error);
      }
    };

    fetchProducts();
    fetchDiscountCodes();
    fetchSuppliers();
  }, []);

  const handleSearch = async (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    if (term) {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/sanpham/search?data=${encodeURIComponent(
            term
          )}`
        );
        setSearchResults(response.data);
      } catch (error) {
        console.error("Error searching products:", error);
      }
    } else {
      setSearchResults([]);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setNewProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setEditProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setImages(e.target.files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const productData = {
        MaSanPham: newProduct.MaSanPham,
        TenSanPham: newProduct.TenSanPham,
        Hang: newProduct.Hang,
        Gia: newProduct.Gia,
        SoLuong: newProduct.SoLuong,
        MoTa: newProduct.MoTa,
        Tag: newProduct.Tag,
        Sao: newProduct.Sao,
        GiamGia: newProduct.GiamGia || "0",
        MaNhaCungCap: newProduct.MaNhaCungCap,
      };

      if (!productData.MaSanPham) {
        throw new Error("Mã sản phẩm không được nhập.");
      }

      const response = await axios.post(
        "http://localhost:3000/api/sanpham/create",
        productData
      );
      if (response.status === 201) {
        const formData = new FormData();
        for (let i = 0; i < images.length; i++) {
          formData.append("images", images[i]);
        }

        await axios.post(
          `http://localhost:3000/api/sanphamAnh/${productData.MaSanPham}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        alert("Thêm sản phẩm thành công!");
        fetchProducts();
        setShowModal(false);
        setNewProduct({
          MaSanPham: "",
          TenSanPham: "",
          Hang: "",
          Gia: "",
          SoLuong: "",
          MoTa: "",
          Tag: "",
          Sao: "",
          GiamGia: "",
          MaNhaCungCap: "",
        });
        setImages([]);
      }
    } catch (error) {
      console.error("Error adding new product:", error);
      alert("Trùng mã sản phẩm hoặc đã xảy ra lỗi khi thêm sản phẩm.");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const { MaSanPham, image, ...updatedData } = editProduct;

      if (!MaSanPham) {
        throw new Error("Mã sản phẩm không hợp lệ.");
      }

      const response = await axios.put(
        `http://localhost:3000/api/sanpham/update/${MaSanPham}`,
        updatedData
      );

      if (response.status === 200) {
        alert("Cập nhật sản phẩm thành công!");
        fetchProducts();
        setShowEditModal(false);
      }
    } catch (error) {
      console.error("Error updating product:", error);
      alert("Đã xảy ra lỗi khi cập nhật sản phẩm.");
    }
  };

  const indexOfLastProduct = currentPage * itemsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  return (
    <motion.div
      className="bg-gray-800 bg-opacity-50 shadow-lg rounded-xl p-6 border border-gray-700 mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-100">
          Danh sách sản phẩm
        </h2>
        <div className="flex gap-4">
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Plus size={16} className="mr-2" /> Thêm mới
          </button>
          <div className="relative">
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
              onChange={handleSearch}
              value={searchTerm}
            />
            <Search
              className="absolute left-3 top-2.5 text-gray-400"
              size={18}
            />
            {searchResults.length > 0 && (
              <ul className="absolute z-10 bg-gray-800 mt-1 rounded-lg shadow-lg w-full">
                {searchResults.map((product) => {
                  const imageUrl = product.LinkAnh
                    ? `http://localhost:3000/uploads/AnhSP/${product.LinkAnh.split(
                        ","
                      )[0].replace(/\\/g, "/")}`
                    : "https://via.placeholder.com/50";
                  return (
                    <li
                      key={product.MaSanPham}
                      className="flex items-center px-4 py-2 hover:bg-gray-700 cursor-pointer"
                      onClick={() => {
                        setEditProduct(product);
                        setShowEditModal(true);
                        setSearchTerm("");
                        setSearchResults([]);
                      }}
                    >
                      <img
                        src={imageUrl}
                        alt={product.TenSanPham}
                        className="w-14 h-14 rounded-full mr-2"
                      />
                      <span>{product.TenSanPham}</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <motion.div
            className="bg-gray-800 rounded-lg p-6 w-1/3 z-60"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
          >
            <h3 className="text-lg font-semibold text-gray-100 mb-4">
              Thêm sản phẩm mới
            </h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
              <input
                type="text"
                name="MaSanPham"
                placeholder="Mã sản phẩm"
                value={newProduct.MaSanPham}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <input
                type="text"
                name="TenSanPham"
                placeholder="Tên sản phẩm"
                value={newProduct.TenSanPham}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <input
                type="text"
                name="Hang"
                placeholder="Hãng sản xuất"
                value={newProduct.Hang}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <input
                type="number"
                name="Gia"
                placeholder="Giá"
                value={newProduct.Gia}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <input
                type="number"
                name="SoLuong"
                placeholder="Số lượng"
                value={newProduct.SoLuong}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <textarea
                name="MoTa"
                placeholder="Mô tả"
                value={newProduct.MoTa}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <input
                type="text"
                name="Tag"
                placeholder="Tag"
                value={newProduct.Tag}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
              />
              <input
                type="text"
                name="Sao"
                placeholder="Sao"
                value={newProduct.Sao}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
              />
              <select
                name="GiamGia"
                value={newProduct.GiamGia}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
              >
                <option value="">Chọn mã giảm giá</option>
                {discountCodes.map((code) => (
                  <option key={code.GiamGia} value={code.GiamGia}>
                    {code.GiamGia} - {code.GiaTri} VNĐ
                  </option>
                ))}
              </select>
              <select
                name="MaNhaCungCap"
                value={newProduct.MaNhaCungCap}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              >
                <option value="">Chọn nhà cung cấp</option>
                {suppliers.map((supplier) => (
                  <option
                    key={supplier.MaNhaCungCap}
                    value={supplier.MaNhaCungCap}
                  >
                    {supplier.TenNhaCungCap}
                  </option>
                ))}
              </select>
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <button
                type="submit"
                className="text-white bg-green-500 hover:bg-green-600 rounded px-4 py-2 mt-4"
              >
                Thêm sản phẩm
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

      {showEditModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <motion.div
            className="bg-gray-800 rounded-lg p-6 w-1/3 z-60"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
          >
            <h3 className="text-lg font-semibold text-gray-100 mb-4">
              Cập nhật sản phẩm
            </h3>
            <form onSubmit={handleUpdate} className="flex flex-col gap-2">
              <input
                type="text"
                name="MaSanPham"
                placeholder="Mã sản phẩm"
                value={editProduct.MaSanPham || ""}
                onChange={handleEditFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
                disabled
              />
              <input
                type="text"
                name="TenSanPham"
                placeholder="Tên sản phẩm"
                value={editProduct.TenSanPham || ""}
                onChange={handleEditFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <input
                type="text"
                name="Hang"
                placeholder="Hãng sản xuất"
                value={editProduct.Hang || ""}
                onChange={handleEditFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <input
                type="number"
                name="Gia"
                placeholder="Giá"
                value={editProduct.Gia || ""}
                onChange={handleEditFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <input
                type="number"
                name="SoLuong"
                placeholder="Số lượng"
                value={editProduct.SoLuong || ""}
                onChange={handleEditFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <textarea
                name="MoTa"
                placeholder="Mô tả"
                value={editProduct.MoTa || ""}
                onChange={handleEditFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <input
                type="text"
                name="Tag"
                placeholder="Tag"
                value={editProduct.Tag || ""}
                onChange={handleEditFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
              />
              <input
                type="text"
                name="Sao"
                placeholder="Sao"
                value={editProduct.Sao || ""}
                onChange={handleEditFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
              />
              <select
                name="GiamGia"
                value={newProduct.GiamGia}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
              >
                <option value="">Chọn mã giảm giá</option>
                {discountCodes.map((code) => (
                  <option key={code.GiamGia} value={code.GiamGia}>
                    {code.GiamGia} - {code.GiaTri} VNĐ
                  </option>
                ))}
              </select>
              <select
                name="MaNhaCungCap"
                value={newProduct.MaNhaCungCap}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              >
                <option value="">Chọn nhà cung cấp</option>
                {suppliers.map((supplier) => (
                  <option
                    key={supplier.MaNhaCungCap}
                    value={supplier.MaNhaCungCap}
                  >
                    {supplier.TenNhaCungCap}
                  </option>
                ))}
              </select>
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <button
                type="submit"
                className="text-white bg-green-500 hover:bg-green-600 rounded px-4 py-2 mt-4"
              >
                Thêm sản phẩm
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

      {showEditModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <motion.div
            className="bg-gray-800 rounded-lg p-6 w-1/3 z-60"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
          >
            <h3 className="text-lg font-semibold text-gray-100 mb-4">
              Cập nhật sản phẩm
            </h3>
            <form onSubmit={handleUpdate} className="flex flex-col gap-2">
              <input
                type="text"
                name="MaSanPham"
                placeholder="Mã sản phẩm"
                value={editProduct.MaSanPham || ""}
                onChange={handleEditFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
                disabled
              />
              <input
                type="text"
                name="TenSanPham"
                placeholder="Tên sản phẩm"
                value={editProduct.TenSanPham || ""}
                onChange={handleEditFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <input
                type="text"
                name="Hang"
                placeholder="Hãng sản xuất"
                value={editProduct.Hang || ""}
                onChange={handleEditFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <input
                type="number"
                name="Gia"
                placeholder="Giá"
                value={editProduct.Gia || ""}
                onChange={handleEditFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <input
                type="number"
                name="SoLuong"
                placeholder="Số lượng"
                value={editProduct.SoLuong || ""}
                onChange={handleEditFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <textarea
                name="MoTa"
                placeholder="Mô tả"
                value={editProduct.MoTa || ""}
                onChange={handleEditFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              />
              <input
                type="text"
                name="Tag"
                placeholder="Tag"
                value={editProduct.Tag || ""}
                onChange={handleEditFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
              />
              <input
                type="text"
                name="Sao"
                placeholder="Sao"
                value={editProduct.Sao || ""}
                onChange={handleEditFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
              />
              <select
                name="GiamGia"
                value={newProduct.GiamGia}
                onChange={handleFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
              >
                <option value="">Chọn mã giảm giá</option>
                {discountCodes.map((code) => (
                  <option key={code.GiamGia} value={code.GiamGia}>
                    {code.GiamGia} - {code.GiaTri} VNĐ
                  </option>
                ))}
              </select>
              <select
                name="MaNhaCungCap"
                value={editProduct.MaNhaCungCap || ""}
                onChange={handleEditFormChange}
                className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-4 pr-4 py-2"
                required
              >
                <option value="">Chọn nhà cung cấp</option>
                {suppliers.map((supplier) => (
                  <option
                    key={supplier.MaNhaCungCap}
                    value={supplier.MaNhaCungCap}
                  >
                    {supplier.TenNhaCungCap}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="text-white bg-green-500 hover:bg-green-600 rounded px-4 py-2 mt-2"
              >
                Cập nhật sản phẩm
              </button>
              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="text-white bg-red-500 hover:bg-red-600 rounded px-4 py-2 mt-2"
              >
                Hủy
              </button>
            </form>
          </motion.div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700">
          <thead>
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Price
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Stock
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Sales
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {currentProducts.map((product) => (
              <motion.tr
                key={product.MaSanPham}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100 flex gap-2 items-center">
                  <img
                    src={product.image}
                    alt="Product img"
                    className="size-28 rounded-full"
                  />
                  {product.TenSanPham}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {product.Hang}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  ${product.Gia.toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {product.SoLuong}
                </td>
                <td className="px-6 py-4 text-gray-300">
                  <div className="flex items-center">⭐ {product.Sao}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  <button
                    className="text-indigo-400 hover:text-indigo-300 mr-2"
                    onClick={() => {
                      setEditProduct(product);
                      setShowEditModal(true);
                    }}
                  >
                    <Edit size={24} />
                  </button>
                  <button
                    className="text-red-400 hover:text-red-300"
                    onClick={() => handleDeleteProduct(product.MaSanPham)}
                  >
                    <Trash2 size={24} />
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
          className="text-blue-500 hover:text-blue-400 disabled:text-gray-500"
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
          className="text-blue-500 hover:text-blue-400 disabled:text-gray-500"
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </motion.div>
  );
};

export default ProductsTable;
