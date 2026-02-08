const pool = require("../config/database");
const { v4: uuidv4 } = require("uuid");
const chitietdonhang = {}; // Using an object to hold methods

// Lấy tất cả chitietdonhang
chitietdonhang.getAll = async () => {
  const [rows] = await pool.query("SELECT * FROM chitietdonhang");
  return rows;
};

// Lấy chitietdonhang theo ID
chitietdonhang.getById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM chitietdonhang WHERE id = ?", [
    id,
  ]);
  return rows[0];
};

// Thêm chitietdonhang
chitietdonhang.insert = async (data) => {
  data.MaChiTietHoaDon = uuidv4();
  const [result] = await pool.query("INSERT INTO chitietdonhang SET ?", [data]);
  return data.MaChiTietHoaDon;
};

// Cập nhật chitietdonhang
chitietdonhang.update = async (id, data) => {
  const [result] = await pool.query(
    "UPDATE chitietdonhang SET ? WHERE id = ?",
    [data, id]
  );
  return result.affectedRows;
};

// Xóa chitietdonhang
chitietdonhang.delete = async (id) => {
  const [result] = await pool.query("DELETE FROM chitietdonhang WHERE id = ?", [
    id,
  ]);
  return result.affectedRows;
};

module.exports = chitietdonhang;
