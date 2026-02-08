-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: api
-- ------------------------------------------------------
-- Server version	8.0.41

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `bangluong`
--

DROP TABLE IF EXISTS `bangluong`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bangluong` (
  `MaBangLuong` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `MaNhanVien` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `TongLuong` decimal(18,2) DEFAULT NULL,
  `ThoiGian` date DEFAULT NULL,
  PRIMARY KEY (`MaBangLuong`),
  KEY `FK__BangLuong__MaNha__5629CD9C` (`MaNhanVien`),
  CONSTRAINT `FK__BangLuong__MaNha__5629CD9C` FOREIGN KEY (`MaNhanVien`) REFERENCES `nhanvien` (`MaNhanVien`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bangluong`
--

LOCK TABLES `bangluong` WRITE;
/*!40000 ALTER TABLE `bangluong` DISABLE KEYS */;
INSERT INTO `bangluong` VALUES ('1','1',6000000.00,'2024-05-16'),('2','1',0.00,'2024-04-28');
/*!40000 ALTER TABLE `bangluong` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `chitietchamcong`
--

DROP TABLE IF EXISTS `chitietchamcong`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `chitietchamcong` (
  `Macc` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `MaNhanVien` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `NgayChamCong` date DEFAULT NULL,
  PRIMARY KEY (`Macc`),
  KEY `FK__ChiTietCh__MaNha__5AEE82B9` (`MaNhanVien`),
  CONSTRAINT `FK__ChiTietCh__MaNha__5AEE82B9` FOREIGN KEY (`MaNhanVien`) REFERENCES `nhanvien` (`MaNhanVien`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `chitietchamcong`
--

LOCK TABLES `chitietchamcong` WRITE;
/*!40000 ALTER TABLE `chitietchamcong` DISABLE KEYS */;
INSERT INTO `chitietchamcong` VALUES ('1','1','2024-03-01'),('10','3','2024-05-31'),('11','3','2024-05-31'),('12','3','2024-05-31'),('2','2','2024-03-02'),('3','3','2024-03-02'),('4','4','2024-03-02'),('5','5','2024-03-02'),('8','2','2024-12-12'),('9','5','2024-05-11');
/*!40000 ALTER TABLE `chitietchamcong` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `chitietdonhang`
--

DROP TABLE IF EXISTS `chitietdonhang`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `chitietdonhang` (
  `MaChiTietHoaDon` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `MaDonHang` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `MaSanPham` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `SoLuong` int DEFAULT NULL,
  `Gia` decimal(18,2) DEFAULT NULL,
  `MaNhanVien` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `MaGiamGia` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  PRIMARY KEY (`MaChiTietHoaDon`),
  KEY `FK__ChiTietDo__MaDon__5DCAEF64` (`MaDonHang`),
  KEY `FK__ChiTietDo__MaSan__5EBF139D` (`MaSanPham`),
  KEY `FK__ChiTietDo__MaNha__5FB337D6` (`MaNhanVien`),
  KEY `FK__ChiTietDo__MaGia__60A75C0F` (`MaGiamGia`),
  CONSTRAINT `FK__ChiTietDo__MaDon__5DCAEF64` FOREIGN KEY (`MaDonHang`) REFERENCES `donhang` (`MaDonHang`),
  CONSTRAINT `FK__ChiTietDo__MaGia__60A75C0F` FOREIGN KEY (`MaGiamGia`) REFERENCES `magiamgia` (`MaGiamGia`),
  CONSTRAINT `FK__ChiTietDo__MaNha__5FB337D6` FOREIGN KEY (`MaNhanVien`) REFERENCES `nhanvien` (`MaNhanVien`),
  CONSTRAINT `FK__ChiTietDo__MaSan__5EBF139D` FOREIGN KEY (`MaSanPham`) REFERENCES `sanpham` (`MaSanPham`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `chitietdonhang`
--

LOCK TABLES `chitietdonhang` WRITE;
/*!40000 ALTER TABLE `chitietdonhang` DISABLE KEYS */;
INSERT INTO `chitietdonhang` VALUES ('bcc48b77-b571-4251-b934-d4c7a1452c74','5','003',1,354900000.00,'1','1');
/*!40000 ALTER TABLE `chitietdonhang` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `donhang`
--

DROP TABLE IF EXISTS `donhang`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `donhang` (
  `MaDonHang` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `MaKhachHang` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `NgayDat` datetime(6) DEFAULT NULL,
  `TongTien` decimal(18,2) DEFAULT NULL,
  `TrangThaiThanhToan` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`MaDonHang`),
  KEY `FK__DonHang__MaKhach__534D60F1` (`MaKhachHang`),
  CONSTRAINT `FK__DonHang__MaKhach__534D60F1` FOREIGN KEY (`MaKhachHang`) REFERENCES `khachhang` (`MaKhachHang`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `donhang`
--

LOCK TABLES `donhang` WRITE;
/*!40000 ALTER TABLE `donhang` DISABLE KEYS */;
INSERT INTO `donhang` VALUES ('1','1','2024-04-28 00:00:00.000000',130200.00,1),('2',NULL,NULL,NULL,1),('3',NULL,NULL,NULL,1),('4',NULL,NULL,12353.00,1),('5',NULL,NULL,354900000.00,1);
/*!40000 ALTER TABLE `donhang` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `hoadonnhap`
--

DROP TABLE IF EXISTS `hoadonnhap`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hoadonnhap` (
  `MaHoaDonNhap` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `MaNhaCungCap` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `MaSanPham` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `NgayNhap` datetime(6) DEFAULT NULL,
  `TongTien` decimal(18,2) DEFAULT NULL,
  PRIMARY KEY (`MaHoaDonNhap`),
  KEY `FK__HoaDonNha__MaNha__6383C8BA` (`MaNhaCungCap`),
  KEY `FK__HoaDonNha__MaSan__6477ECF3` (`MaSanPham`),
  CONSTRAINT `FK__HoaDonNha__MaNha__6383C8BA` FOREIGN KEY (`MaNhaCungCap`) REFERENCES `nhacungcap` (`MaNhaCungCap`),
  CONSTRAINT `FK__HoaDonNha__MaSan__6477ECF3` FOREIGN KEY (`MaSanPham`) REFERENCES `sanpham` (`MaSanPham`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hoadonnhap`
--

LOCK TABLES `hoadonnhap` WRITE;
/*!40000 ALTER TABLE `hoadonnhap` DISABLE KEYS */;
/*!40000 ALTER TABLE `hoadonnhap` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `khachhang`
--

DROP TABLE IF EXISTS `khachhang`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `khachhang` (
  `MaKhachHang` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `HoTen` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `DiaChi` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `SoDienThoai` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `Email` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  PRIMARY KEY (`MaKhachHang`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `khachhang`
--

LOCK TABLES `khachhang` WRITE;
/*!40000 ALTER TABLE `khachhang` DISABLE KEYS */;
INSERT INTO `khachhang` VALUES ('1','Nguyễn Văn Dũng','Hưng Yên','0987658263','ducon@gmail.com'),('2','Nguyễn Thị Nhung','Hà Nội','0976826374','nhung@gmail.com'),('3','Chu Tuấn Anh','Hà Nội','0983725483','anhdz@gmail.com'),('4','Ðào Ngọc  Anh','Nam ','0398762583','123@gmail.com'),('5','Ðào Ngọc Anh','Nam Ðịnh','0398762583','123@gmail.com'),('6','Nguyễn Duy Tuấn','Mộc Châu','08722874674','12@gmail.com'),('7','Ðào Ngọc Anh1','Nam Cinh','0398762583','123@gmail.com'),('8','Nguyễn Duy Tuấn','HYn','0984728294','tn@gmail.com');
/*!40000 ALTER TABLE `khachhang` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `magiamgia`
--

DROP TABLE IF EXISTS `magiamgia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `magiamgia` (
  `MaGiamGia` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `GiaTri` decimal(18,2) DEFAULT NULL,
  `MoTa` varchar(0) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  PRIMARY KEY (`MaGiamGia`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `magiamgia`
--

LOCK TABLES `magiamgia` WRITE;
/*!40000 ALTER TABLE `magiamgia` DISABLE KEYS */;
/*!40000 ALTER TABLE `magiamgia` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `nhacungcap`
--

DROP TABLE IF EXISTS `nhacungcap`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `nhacungcap` (
  `MaNhaCungCap` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `TenNhaCungCap` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `DiaChi` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `SoDienThoai` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  PRIMARY KEY (`MaNhaCungCap`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `nhacungcap`
--

LOCK TABLES `nhacungcap` WRITE;
/*!40000 ALTER TABLE `nhacungcap` DISABLE KEYS */;
INSERT INTO `nhacungcap` VALUES ('1','Công Ty TNHH Điện Tử ABECO Việt Nam','Số 48, Đường Hoa Bằng Lăng, Khu Đô Thị Long Việt, Thị Trấn Quang Minh, Huyện Mê Linh, Hà Nội',' 033 4050129'),('10','tuấn243423','Hưng Yên','092443436434'),('2','Công Ty TNHH GENESISTEK VINA','D9-26, Đường D9, The Manhattan, Khu đô thị Vinhomes Grand Park, Phường Long Bình, TP. Thủ Đức, Tp. Hồ Chí Minh',' 0902430821'),('3','Công Ty TNHH Điện Tử Minh Hà','Tầng 3, Số 1, Ngõ 120 Trường Chinh, P. Phương Mai, Q. Đống Đa, Hà Nội','0965 891 166'),('4','Công Ty TNHH SI YUAN TECH','Lô G3, Đường N5, KCN Châu Sơn, P. Châu Sơn, Tp. Phủ Lý, Hà Nam','08123 96 336'),('5','Công ty cổ phần điện tử tự động Nguyên Phi','170 Bùi Hữu Nghĩa, P. 8, Q. 5, Tp. Hồ Chí Minh','0396845041'),('6','12','12','12'),('7','tuấn','Hưng Yên','09872434232'),('8','tuấn','Hưng Yên','09872434232'),('9','tuấn2144','Hưng Yên','09872434232');
/*!40000 ALTER TABLE `nhacungcap` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `nhanvien`
--

DROP TABLE IF EXISTS `nhanvien`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `nhanvien` (
  `MaNhanVien` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `HoTen` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `GioiTinh` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `NgaySinh` date DEFAULT NULL,
  `DiaChi` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `SoDienThoai` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `Email` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  PRIMARY KEY (`MaNhanVien`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `nhanvien`
--

LOCK TABLES `nhanvien` WRITE;
/*!40000 ALTER TABLE `nhanvien` DISABLE KEYS */;
INSERT INTO `nhanvien` VALUES ('1','Chu Tuấn Vũ','Nam','2004-12-12','HungYen','0948726482','chuvu@gmail.com'),('2','Đỗ Đức Thụy','Nam','2002-01-30','HaNoi','0398764916','ducthuy@gmail.com'),('3','Nguyễn Quốc Anh','Nam','2004-10-23','HaGiang','0234859392','anh23@gmail.com'),('3a006997-dcb0-43e6-bb0a-4f34b5e077f1','string','string','2024-12-24','string','string','string'),('4','string','string','2024-12-14','string','string','string'),('5','Hoàng Thị Kim Tuyến','Nu','2004-03-15','HungYen','098726371','kimtuy@gmail.com'),('6','12','Nu','2024-04-28','123','123','123'),('7','Nguyễn Duy Tuấn','Nam','2004-08-10','123','0974737828','tn029@gmail.com'),('f59bf8bd-fcaf-4a97-a2ee-a74b90df5b8d','nguyenquocanh','nam','2024-12-08','HY','0983299912','string'),('string','khachhang','nam','2024-12-08','Hưng Yên','0929302012','String');
/*!40000 ALTER TABLE `nhanvien` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sanpham`
--

DROP TABLE IF EXISTS `sanpham`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sanpham` (
  `MaSanPham` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `TenSanPham` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `Gia` decimal(18,2) DEFAULT NULL,
  `MoTa` varchar(0) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `MaNhaCungCap` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `SoLuong` int DEFAULT NULL,
  `Hang` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `Tag` varchar(0) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `Sao` char(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `LinkAnh` varchar(0) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `GiamGia` decimal(5,2) DEFAULT '0.00',
  PRIMARY KEY (`MaSanPham`),
  KEY `FK__SanPham__MaNhaCu__4D94879B` (`MaNhaCungCap`),
  CONSTRAINT `FK__SanPham__MaNhaCu__4D94879B` FOREIGN KEY (`MaNhaCungCap`) REFERENCES `nhacungcap` (`MaNhaCungCap`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sanpham`
--

LOCK TABLES `sanpham` WRITE;
/*!40000 ALTER TABLE `sanpham` DISABLE KEYS */;
/*!40000 ALTER TABLE `sanpham` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sanphamsize`
--

DROP TABLE IF EXISTS `sanphamsize`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sanphamsize` (
  `ID` int NOT NULL,
  `MaSanPham` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `Size` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `SoLuong` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`ID`),
  KEY `FK_SanPhamSize` (`MaSanPham`),
  CONSTRAINT `FK_SanPhamSize` FOREIGN KEY (`MaSanPham`) REFERENCES `sanpham` (`MaSanPham`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sanphamsize`
--

LOCK TABLES `sanphamsize` WRITE;
/*!40000 ALTER TABLE `sanphamsize` DISABLE KEYS */;
INSERT INTO `sanphamsize` VALUES (1,'001','38',19),(2,'001','39',9),(3,'001','40',9),(4,'001','41',17),(5,'001','42',20),(6,'001','43',14),(7,'002','38',9),(8,'002','39',17),(9,'002','40',17),(10,'002','41',19),(11,'002','42',18),(12,'002','43',17),(13,'003','38',14),(14,'003','39',11),(15,'003','40',16),(16,'003','41',5),(17,'003','42',5),(18,'003','43',11),(19,'004','38',16),(20,'004','39',16),(21,'004','40',10),(22,'004','41',12),(23,'004','42',12),(24,'004','43',12),(31,'006','38',11),(32,'006','39',11),(33,'006','40',7),(34,'006','41',14),(35,'006','42',15),(36,'006','43',16),(37,'007','38',20),(38,'007','39',8),(39,'007','40',11),(40,'007','41',14),(41,'007','42',10),(42,'007','43',16),(43,'008','38',10),(44,'008','39',12),(45,'008','40',18),(46,'008','41',10),(47,'008','42',15),(48,'008','43',6),(49,'009','38',18),(50,'009','39',20),(51,'009','40',16),(52,'009','41',18),(53,'009','42',5),(54,'009','43',18),(55,'010','38',18),(56,'010','39',19),(57,'010','40',7),(58,'010','41',19),(59,'010','42',18),(60,'010','43',14),(61,'011','38',11),(62,'011','39',16),(63,'011','40',18),(64,'011','41',19),(65,'011','42',13),(66,'011','43',5),(67,'012','38',12),(68,'012','39',11),(69,'012','40',18),(70,'012','41',7),(71,'012','42',15),(72,'012','43',9),(73,'013','38',18),(74,'013','39',5),(75,'013','40',12),(76,'013','41',11),(77,'013','42',5),(78,'013','43',13),(79,'014','38',9),(80,'014','39',10),(81,'014','40',7),(82,'014','41',17),(83,'014','42',20),(84,'014','43',9),(85,'015','38',9),(86,'015','39',20),(87,'015','40',9),(88,'015','41',13),(89,'015','42',6),(90,'015','43',15),(91,'016','38',20),(92,'016','39',15),(93,'016','40',14),(94,'016','41',10),(95,'016','42',20),(96,'016','43',9),(97,'017','38',9),(98,'017','39',12),(99,'017','40',14),(100,'017','41',12),(101,'017','42',20),(102,'017','43',12),(103,'018','38',8),(104,'018','39',13),(105,'018','40',8),(106,'018','41',20),(107,'018','42',10),(108,'018','43',7),(109,'019','38',9),(110,'019','39',7),(111,'019','40',12),(112,'019','41',9),(113,'019','42',8),(114,'019','43',16),(115,'020','38',12),(116,'020','39',16),(117,'020','40',5),(118,'020','41',13),(119,'020','42',17),(120,'020','43',14),(121,'021','38',7),(122,'021','39',11),(123,'021','40',5),(124,'021','41',11),(125,'021','42',18),(126,'021','43',19),(127,'022','38',11),(128,'022','39',9),(129,'022','40',15),(130,'022','41',19),(131,'022','42',9),(132,'022','43',11),(133,'023','38',19),(134,'023','39',15),(135,'023','40',17),(136,'023','41',18),(137,'023','42',19),(138,'023','43',5),(139,'024','38',14),(140,'024','39',17),(141,'024','40',16),(142,'024','41',6),(143,'024','42',18),(144,'024','43',6),(145,'025','38',15),(146,'025','39',6),(147,'025','40',13),(148,'025','41',6),(149,'025','42',20),(150,'025','43',17),(151,'026','38',18),(152,'026','39',16),(153,'026','40',20),(154,'026','41',20),(155,'026','42',19),(156,'026','43',18),(157,'027','38',6),(158,'027','39',8),(159,'027','40',14),(160,'027','41',12),(161,'027','42',10),(162,'027','43',14),(163,'028','38',20),(164,'028','39',9),(165,'028','40',6),(166,'028','41',13),(167,'028','42',8),(168,'028','43',20),(169,'029','38',12),(170,'029','39',6),(171,'029','40',14),(172,'029','41',15),(173,'029','42',10),(174,'029','43',15),(175,'030','38',12),(176,'030','39',14),(177,'030','40',19),(178,'030','41',13),(179,'030','42',19),(180,'030','43',16),(181,'031','38',9),(182,'031','39',7),(183,'031','40',14),(184,'031','41',12),(185,'031','42',6),(186,'031','43',8),(187,'032','38',7),(188,'032','39',7),(189,'032','40',14),(190,'032','41',13),(191,'032','42',10),(192,'032','43',8),(193,'033','38',18),(194,'033','39',7),(195,'033','40',8),(196,'033','41',13),(197,'033','42',8),(198,'033','43',12),(199,'034','38',13),(200,'034','39',7),(201,'034','40',20),(202,'034','41',16),(203,'034','42',16),(204,'034','43',17),(205,'035','38',18),(206,'035','39',16),(207,'035','40',16),(208,'035','41',13),(209,'035','42',15),(210,'035','43',14),(211,'036','38',11),(212,'036','39',6),(213,'036','40',9),(214,'036','41',16),(215,'036','42',13),(216,'036','43',6),(217,'037','38',15),(218,'037','39',9),(219,'037','40',13),(220,'037','41',16),(221,'037','42',8),(222,'037','43',17),(223,'038','38',6),(224,'038','39',17),(225,'038','40',17),(226,'038','41',10),(227,'038','42',8),(228,'038','43',7),(229,'039','38',9),(230,'039','39',5),(231,'039','40',10),(232,'039','41',8),(233,'039','42',13),(234,'039','43',12),(235,'040','38',9),(236,'040','39',20),(237,'040','40',15),(238,'040','41',15),(239,'040','42',11),(240,'040','43',6),(241,'041','38',18),(242,'041','39',18),(243,'041','40',8),(244,'041','41',20),(245,'041','42',17),(246,'041','43',13);
/*!40000 ALTER TABLE `sanphamsize` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `taikhoan`
--

DROP TABLE IF EXISTS `taikhoan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `taikhoan` (
  `Email` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `TaiKhoan` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `MatKhau` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `SDT` int DEFAULT NULL,
  `NgaySinh` datetime(6) DEFAULT NULL,
  `MaNhanVien` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `Role` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  PRIMARY KEY (`TaiKhoan`),
  KEY `FK__TaiKhoan__MaNhan__5070F446` (`MaNhanVien`),
  CONSTRAINT `FK__TaiKhoan__MaNhan__5070F446` FOREIGN KEY (`MaNhanVien`) REFERENCES `nhanvien` (`MaNhanVien`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `taikhoan`
--

LOCK TABLES `taikhoan` WRITE;
/*!40000 ALTER TABLE `taikhoan` DISABLE KEYS */;
INSERT INTO `taikhoan` VALUES ('Tuan@gmail.com','Duy Tuấn','123',123,'2025-01-04 00:00:00.000000','1','thuong'),('123@gmail.com','tuan','123',928288821,'2004-08-10 00:00:00.000000','3','admin'),('123','Tuan0810','123',986387286,'2004-08-10 00:00:00.000000','1','admin');
/*!40000 ALTER TABLE `taikhoan` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'api'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-03-27 17:40:45
