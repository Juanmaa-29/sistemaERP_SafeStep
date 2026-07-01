-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: safestep_erp
-- ------------------------------------------------------
-- Server version	5.5.5-10.4.32-MariaDB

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
-- Table structure for table `clientes`
--

DROP TABLE IF EXISTS `clientes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `clientes` (
  `id_cliente` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `nombre` varchar(120) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `correo` varchar(120) DEFAULT NULL,
  `direccion` varchar(180) DEFAULT NULL,
  `ciudad` varchar(80) DEFAULT NULL,
  `tipo_cliente` varchar(20) NOT NULL DEFAULT 'Familiar',
  `fecha_registro` date NOT NULL DEFAULT curdate(),
  `estado` varchar(20) NOT NULL DEFAULT 'Activo',
  PRIMARY KEY (`id_cliente`),
  UNIQUE KEY `uk_clientes_correo` (`correo`),
  KEY `idx_clientes_nombre` (`nombre`),
  KEY `idx_clientes_tipo_estado` (`tipo_cliente`,`estado`),
  CONSTRAINT `chk_clientes_tipo` CHECK (`tipo_cliente` in ('Familiar','Institución')),
  CONSTRAINT `chk_clientes_estado` CHECK (`estado` in ('Activo','Inactivo'))
) ENGINE=InnoDB AUTO_INCREMENT=36 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `clientes`
--

LOCK TABLES `clientes` WRITE;
/*!40000 ALTER TABLE `clientes` DISABLE KEYS */;
INSERT INTO `clientes` VALUES (1,'María López Hernández','6691234567','maria.lopez@gmail.com','Col. Centro #120','Mazatlán','Familiar','2026-06-01','Activo'),(2,'José Ramírez Soto','6691234568','jose.ramirez@gmail.com','Av. Insurgentes #45','Mazatlán','Familiar','2026-06-02','Activo'),(3,'Ana Torres Ruiz','6671234569','ana.torres@gmail.com','Blvd. Zapata #89','Culiacán','Familiar','2026-06-03','Activo'),(4,'Carlos Medina López','6681234570','carlos.medina@gmail.com','Col. Las Palmas #33','Los Mochis','Familiar','2026-06-04','Activo'),(5,'Residencia Vida Plena','6691234571','contacto@vidaplena.com','Av. del Mar #210','Mazatlán','Institución','2026-06-05','Activo'),(6,'Casa del Abuelo Feliz','6671234572','admin@abuelofeliz.com','Col. Humaya #76','Culiacán','Institución','2026-06-06','Activo'),(7,'Rosa Martínez','6691234573','rosa.martinez@gmail.com','Col. Juárez #18','Mazatlán','Familiar','2026-06-07','Activo'),(8,'Pedro García','6731234574','pedro.garcia@gmail.com','Centro #50','Guamúchil','Familiar','2026-06-08','Activo'),(9,'Laura Sánchez','6691234575','laura.sanchez@gmail.com','Col. Lomas #122','Mazatlán','Familiar','2026-06-09','Activo'),(10,'Alberto Castro','6951234576','alberto.castro@gmail.com','Zona Centro #44','Escuinapa','Familiar','2026-06-10','Activo'),(11,'Clínica San Ángel','6691234577','info@clinicasanangel.com','Av. Reforma #100','Mazatlán','Institución','2026-06-11','Activo'),(12,'Diana Flores','6671234578','diana.flores@gmail.com','Col. Chapultepec #22','Culiacán','Familiar','2026-06-12','Activo'),(13,'Hogar Luz de Vida','6691234579','contacto@luzdevida.com','Av. Ejército Mexicano #300','Mazatlán','Institución','2026-06-13','Activo'),(14,'Miguel Ortega','6681234580','miguel.ortega@gmail.com','Fracc. Jardines #61','Los Mochis','Familiar','2026-06-14','Activo'),(15,'Elena Castillo','6691234581','elena.castillo@gmail.com','Col. Libertad #12','Mazatlán','Familiar','2026-06-15','Activo'),(16,'Roberto Navarro Díaz','6692101001','roberto.navarro@gmail.com','Col. Ferrocarrilera #145','Mazatlán','Familiar','2026-01-02','Activo'),(17,'Fundación Edad Dorada','6692101002','contacto@edaddorada.org','Av. Camarón Sábalo #810','Mazatlán','Institución','2026-01-03','Activo'),(18,'Patricia Vega Morales','6672101003','patricia.vega@gmail.com','Col. Las Quintas #221','Culiacán','Familiar','2026-01-06','Activo'),(19,'Centro Geriátrico Amanecer','6682101004','administracion@amanecer.org','Blvd. Rosales #420','Los Mochis','Institución','2026-01-08','Activo'),(20,'Fernando Luna Carrasco','6692101005','fernando.luna@gmail.com','Fracc. Pradera Dorada #92','Mazatlán','Familiar','2026-01-12','Activo'),(21,'Gabriela Cota Sandoval','6732101006','gabriela.cota@gmail.com','Col. Centro #81','Guamúchil','Familiar','2026-01-15','Activo'),(22,'Residencia Los Pinos','6672101007','contacto@residencialospinos.com','Col. Guadalupe #310','Culiacán','Institución','2026-02-01','Activo'),(23,'Martín Salazar Núñez','6692101008','martin.salazar@gmail.com','Col. López Mateos #55','Mazatlán','Familiar','2026-02-04','Activo'),(24,'Isabel Núñez Ríos','6952101009','isabel.nunez@gmail.com','Col. Pueblo Nuevo #17','Escuinapa','Familiar','2026-02-07','Activo'),(25,'Centro de Atención Renacer','6942101010','info@renacerasistencia.org','Av. Independencia #204','El Rosario','Institución','2026-02-10','Activo'),(26,'Raúl Esparza Meza','6692101011','raul.esparza@gmail.com','Fracc. Real del Valle #63','Mazatlán','Familiar','2026-02-15','Activo'),(27,'Teresa Acosta Valdez','6672101012','teresa.acosta@gmail.com','Col. Tierra Blanca #144','Culiacán','Familiar','2026-02-18','Activo'),(28,'Hogar Santa Elena','6682101013','contacto@hogarsantaelena.org','Col. Scally #37','Los Mochis','Institución','2026-03-01','Activo'),(29,'Eduardo Zamora Leyva','6692101014','eduardo.zamora@gmail.com','Col. Villa Galaxia #118','Mazatlán','Familiar','2026-03-03','Activo'),(30,'Carmen Valdez Ibarra','6872101015','carmen.valdez@gmail.com','Col. Centro #209','Guasave','Familiar','2026-03-07','Activo'),(31,'Clínica Bienestar Integral','6672101016','recepcion@bienestarintegral.com','Blvd. Pedro Infante #505','Culiacán','Institución','2026-03-10','Activo'),(32,'Héctor Cabrera Osuna','6692101017','hector.cabrera@gmail.com','Col. Palos Prietos #77','Mazatlán','Familiar','2026-03-14','Activo'),(33,'Lucía Beltrán Soto','6682101018','lucia.beltran@gmail.com','Fracc. Las Fuentes #29','Los Mochis','Familiar','2026-03-18','Activo'),(34,'Asociación Manos Mayores','6692101019','contacto@manosmayores.org','Av. Rafael Buelna #330','Mazatlán','Institución','2026-03-20','Activo'),(35,'Óscar Villaseñor Mora','6672101020','oscar.villasenor@gmail.com','Col. Infonavit Humaya #88','Culiacán','Familiar','2026-03-25','Activo');
/*!40000 ALTER TABLE `clientes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `compras`
--

DROP TABLE IF EXISTS `compras`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `compras` (
  `id_compra` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `id_proveedor` int(10) unsigned NOT NULL,
  `fecha_compra` datetime NOT NULL DEFAULT current_timestamp(),
  `fecha_recepcion` datetime DEFAULT NULL,
  `total` decimal(12,2) NOT NULL DEFAULT 0.00,
  `estado` varchar(20) NOT NULL DEFAULT 'Pendiente',
  `observaciones` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_compra`),
  KEY `idx_compras_proveedor` (`id_proveedor`),
  KEY `idx_compras_fecha` (`fecha_compra`),
  KEY `idx_compras_estado` (`estado`),
  CONSTRAINT `fk_compras_proveedor` FOREIGN KEY (`id_proveedor`) REFERENCES `proveedores` (`id_proveedor`) ON UPDATE CASCADE,
  CONSTRAINT `chk_compras_total` CHECK (`total` >= 0),
  CONSTRAINT `chk_compras_estado` CHECK (`estado` in ('Pendiente','Recibida','Cancelada'))
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `compras`
--

LOCK TABLES `compras` WRITE;
/*!40000 ALTER TABLE `compras` DISABLE KEYS */;
INSERT INTO `compras` VALUES (1,1,'2026-05-25 09:00:00','2026-05-25 16:00:00',3050.00,'Recibida',NULL),(2,2,'2026-05-26 09:00:00','2026-05-26 16:00:00',5000.00,'Recibida',NULL),(3,3,'2026-05-27 09:00:00','2026-05-27 16:00:00',6450.00,'Recibida',NULL),(4,4,'2026-05-28 09:00:00','2026-05-28 16:00:00',3900.00,'Recibida',NULL),(5,5,'2026-05-29 09:00:00','2026-05-29 16:00:00',8300.00,'Recibida',NULL),(6,6,'2026-05-30 09:00:00','2026-05-30 16:00:00',3200.00,'Recibida',NULL),(7,7,'2026-06-01 09:00:00','2026-06-01 16:00:00',2700.00,'Recibida',NULL),(8,8,'2026-06-02 09:00:00','2026-06-02 16:00:00',3000.00,'Recibida',NULL),(9,1,'2026-06-03 09:00:00',NULL,1900.00,'Pendiente',NULL),(10,2,'2026-06-04 09:00:00',NULL,3300.00,'Pendiente',NULL),(11,4,'2026-01-04 09:00:00','2026-01-04 16:00:00',2400.00,'Recibida',NULL),(12,3,'2026-01-16 09:30:00','2026-01-16 16:30:00',3200.00,'Recibida',NULL),(13,2,'2026-01-27 10:00:00','2026-01-27 17:00:00',3150.00,'Recibida',NULL),(14,7,'2026-02-05 09:15:00','2026-02-05 16:15:00',2400.00,'Recibida',NULL),(15,1,'2026-02-17 10:10:00','2026-02-17 17:10:00',3200.00,'Recibida',NULL),(16,5,'2026-02-26 11:00:00','2026-02-26 18:00:00',4800.00,'Recibida',NULL),(17,7,'2026-03-06 09:20:00','2026-03-06 16:20:00',3300.00,'Recibida',NULL),(18,6,'2026-03-18 10:40:00','2026-03-18 17:40:00',3500.00,'Recibida',NULL),(19,4,'2026-03-28 09:50:00','2026-03-28 16:50:00',3725.00,'Recibida',NULL),(20,2,'2026-04-05 10:00:00','2026-04-05 17:00:00',3900.00,'Recibida',NULL),(21,8,'2026-04-16 09:35:00','2026-04-16 16:35:00',2700.00,'Recibida',NULL),(22,3,'2026-04-27 11:15:00','2026-04-27 18:15:00',4800.00,'Recibida',NULL),(23,1,'2026-05-06 09:25:00','2026-05-06 16:25:00',5000.00,'Recibida',NULL),(24,7,'2026-05-17 10:30:00','2026-05-17 17:30:00',4200.00,'Recibida',NULL),(25,6,'2026-05-28 09:45:00','2026-05-28 16:45:00',3400.00,'Recibida',NULL),(26,5,'2026-06-22 08:50:00','2026-06-22 15:50:00',4200.00,'Recibida',NULL),(27,4,'2026-06-26 10:20:00','2026-06-30 05:57:02',5300.00,'Recibida','Pedido programado para la primera semana de julio.'),(28,7,'2026-06-27 12:00:00',NULL,3300.00,'Cancelada','Compra cancelada por cambio de condiciones del proveedor.'),(29,8,'2026-06-30 20:42:06','2026-06-30 20:42:33',8500.00,'Recibida',NULL),(30,5,'2026-06-30 20:49:48','2026-06-30 20:50:03',9750.00,'Recibida',NULL);
/*!40000 ALTER TABLE `compras` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `detalle_compras`
--

DROP TABLE IF EXISTS `detalle_compras`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `detalle_compras` (
  `id_detalle_compra` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `id_compra` int(10) unsigned NOT NULL,
  `id_producto` int(10) unsigned NOT NULL,
  `cantidad` int(10) unsigned NOT NULL,
  `costo_unitario` decimal(12,2) NOT NULL,
  `subtotal` decimal(12,2) NOT NULL,
  PRIMARY KEY (`id_detalle_compra`),
  UNIQUE KEY `uk_detalle_compra_producto` (`id_compra`,`id_producto`),
  KEY `idx_detalle_compras_producto` (`id_producto`),
  CONSTRAINT `fk_detalle_compras_compra` FOREIGN KEY (`id_compra`) REFERENCES `compras` (`id_compra`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_detalle_compras_producto` FOREIGN KEY (`id_producto`) REFERENCES `productos` (`id_producto`) ON UPDATE CASCADE,
  CONSTRAINT `chk_detalle_compras_cantidad` CHECK (`cantidad` > 0),
  CONSTRAINT `chk_detalle_compras_importes` CHECK (`costo_unitario` >= 0 and `subtotal` >= 0)
) ENGINE=InnoDB AUTO_INCREMENT=59 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `detalle_compras`
--

LOCK TABLES `detalle_compras` WRITE;
/*!40000 ALTER TABLE `detalle_compras` DISABLE KEYS */;
INSERT INTO `detalle_compras` VALUES (1,1,3,50,55.00,2750.00),(2,2,5,50,90.00,4500.00),(3,3,4,50,120.00,6000.00),(4,4,3,60,55.00,3300.00),(5,5,4,60,120.00,7200.00),(6,6,7,100,20.00,2000.00),(7,7,8,60,30.00,1800.00),(8,8,9,40,60.00,2400.00),(9,9,6,100,15.00,1500.00),(10,10,5,30,90.00,2700.00),(11,1,6,20,15.00,300.00),(12,2,7,25,20.00,500.00),(13,3,8,15,30.00,450.00),(14,4,9,10,60.00,600.00),(15,5,3,20,55.00,1100.00),(16,6,4,10,120.00,1200.00),(17,7,5,10,90.00,900.00),(18,8,6,40,15.00,600.00),(19,9,7,20,20.00,400.00),(20,10,8,20,30.00,600.00),(21,11,3,30,55.00,1650.00),(22,11,6,50,15.00,750.00),(23,12,4,20,120.00,2400.00),(24,12,7,40,20.00,800.00),(25,13,5,25,90.00,2250.00),(26,13,8,30,30.00,900.00),(27,14,9,20,60.00,1200.00),(28,14,6,80,15.00,1200.00),(29,15,3,40,55.00,2200.00),(30,15,7,50,20.00,1000.00),(31,16,4,25,120.00,3000.00),(32,16,5,20,90.00,1800.00),(33,17,8,50,30.00,1500.00),(34,17,9,30,60.00,1800.00),(35,18,6,100,15.00,1500.00),(36,18,7,100,20.00,2000.00),(37,19,3,35,55.00,1925.00),(38,19,4,15,120.00,1800.00),(39,20,5,30,90.00,2700.00),(40,20,8,40,30.00,1200.00),(41,21,9,25,60.00,1500.00),(42,21,7,60,20.00,1200.00),(43,22,4,30,120.00,3600.00),(44,22,6,80,15.00,1200.00),(45,23,3,50,55.00,2750.00),(46,23,5,25,90.00,2250.00),(47,24,8,60,30.00,1800.00),(48,24,9,40,60.00,2400.00),(49,25,6,120,15.00,1800.00),(50,25,7,80,20.00,1600.00),(51,26,4,20,120.00,2400.00),(52,26,5,20,90.00,1800.00),(53,27,3,60,55.00,3300.00),(54,27,7,100,20.00,2000.00),(55,28,8,50,30.00,1500.00),(56,28,9,30,60.00,1800.00),(57,29,2,10,850.00,8500.00),(58,30,1,15,650.00,9750.00);
/*!40000 ALTER TABLE `detalle_compras` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `detalle_ventas`
--

DROP TABLE IF EXISTS `detalle_ventas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `detalle_ventas` (
  `id_detalle_venta` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `id_venta` int(10) unsigned NOT NULL,
  `id_producto` int(10) unsigned NOT NULL,
  `cantidad` int(10) unsigned NOT NULL,
  `precio_unitario` decimal(12,2) NOT NULL,
  `subtotal` decimal(12,2) NOT NULL,
  PRIMARY KEY (`id_detalle_venta`),
  UNIQUE KEY `uk_detalle_venta_producto` (`id_venta`,`id_producto`),
  KEY `idx_detalle_ventas_producto` (`id_producto`),
  CONSTRAINT `fk_detalle_ventas_producto` FOREIGN KEY (`id_producto`) REFERENCES `productos` (`id_producto`) ON UPDATE CASCADE,
  CONSTRAINT `fk_detalle_ventas_venta` FOREIGN KEY (`id_venta`) REFERENCES `ventas` (`id_venta`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `chk_detalle_ventas_cantidad` CHECK (`cantidad` > 0),
  CONSTRAINT `chk_detalle_ventas_importes` CHECK (`precio_unitario` >= 0 and `subtotal` >= 0)
) ENGINE=InnoDB AUTO_INCREMENT=82 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `detalle_ventas`
--

LOCK TABLES `detalle_ventas` WRITE;
/*!40000 ALTER TABLE `detalle_ventas` DISABLE KEYS */;
INSERT INTO `detalle_ventas` VALUES (1,1,1,1,1200.00,1200.00),(2,2,2,1,1500.00,1500.00),(3,3,1,1,1200.00,1200.00),(4,4,2,3,1500.00,4500.00),(5,5,1,5,1200.00,6000.00),(6,6,2,1,1500.00,1500.00),(7,7,1,1,1200.00,1200.00),(8,8,1,1,1200.00,1200.00),(9,9,2,1,1500.00,1500.00),(10,10,1,1,1200.00,1200.00),(11,11,2,4,1500.00,6000.00),(12,12,2,1,1500.00,1500.00),(13,13,1,4,1200.00,4800.00),(14,14,1,1,1200.00,1200.00),(15,15,2,1,1500.00,1500.00),(16,16,10,1,300.00,300.00),(17,17,10,3,300.00,900.00),(18,18,1,1,1200.00,1200.00),(19,19,2,1,1500.00,1500.00),(20,20,2,2,1500.00,3000.00),(21,21,1,1,1200.00,1200.00),(22,22,2,1,1500.00,1500.00),(23,22,9,1,120.00,120.00),(24,23,1,2,1200.00,2400.00),(25,24,10,2,300.00,600.00),(26,24,8,2,80.00,160.00),(27,25,2,1,1500.00,1500.00),(28,26,1,1,1200.00,1200.00),(29,26,10,1,300.00,300.00),(30,27,1,1,1200.00,1200.00),(31,28,2,1,1500.00,1500.00),(32,29,1,2,1200.00,2400.00),(33,29,9,1,120.00,120.00),(34,30,10,1,300.00,300.00),(35,31,2,1,1500.00,1500.00),(36,31,8,1,80.00,80.00),(37,32,1,1,1200.00,1200.00),(38,33,1,1,1200.00,1200.00),(39,33,10,2,300.00,600.00),(40,34,2,1,1500.00,1500.00),(41,35,1,2,1200.00,2400.00),(42,36,10,1,300.00,300.00),(43,36,9,2,120.00,240.00),(44,37,2,1,1500.00,1500.00),(45,38,1,1,1200.00,1200.00),(46,38,8,2,80.00,160.00),(47,39,2,2,1500.00,3000.00),(48,40,10,2,300.00,600.00),(49,41,1,1,1200.00,1200.00),(50,42,2,1,1500.00,1500.00),(51,43,1,2,1200.00,2400.00),(52,43,10,1,300.00,300.00),(53,44,2,1,1500.00,1500.00),(54,44,9,1,120.00,120.00),(55,45,1,1,1200.00,1200.00),(56,46,10,2,300.00,600.00),(57,46,8,1,80.00,80.00),(58,47,2,1,1500.00,1500.00),(59,48,1,2,1200.00,2400.00),(60,49,1,1,1200.00,1200.00),(61,49,9,1,120.00,120.00),(62,50,2,1,1500.00,1500.00),(63,51,10,1,300.00,300.00),(64,51,8,2,80.00,160.00),(65,52,1,1,1200.00,1200.00),(66,53,2,1,1500.00,1500.00),(67,53,10,1,300.00,300.00),(68,54,1,2,1200.00,2400.00),(69,55,10,2,300.00,600.00),(70,56,2,1,1500.00,1500.00),(71,57,1,1,1200.00,1200.00),(72,57,8,1,80.00,80.00),(73,57,9,1,120.00,120.00),(74,58,1,1,1200.00,1200.00),(75,59,2,1,1500.00,1500.00),(76,60,1,1,1200.00,1200.00),(77,61,2,3,1500.00,4500.00),(78,62,1,4,1200.00,4800.00),(79,63,10,3,300.00,900.00),(80,64,9,4,120.00,480.00),(81,65,9,1,120.00,120.00);
/*!40000 ALTER TABLE `detalle_ventas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `empleados`
--

DROP TABLE IF EXISTS `empleados`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `empleados` (
  `id_empleado` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `nombre` varchar(120) NOT NULL,
  `puesto` varchar(80) NOT NULL,
  `departamento` varchar(80) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `correo` varchar(120) DEFAULT NULL,
  `salario` decimal(12,2) NOT NULL DEFAULT 0.00,
  `fecha_ingreso` date NOT NULL,
  `estado` varchar(20) NOT NULL DEFAULT 'Activo',
  PRIMARY KEY (`id_empleado`),
  UNIQUE KEY `uk_empleados_correo` (`correo`),
  KEY `idx_empleados_departamento` (`departamento`),
  KEY `idx_empleados_estado` (`estado`),
  CONSTRAINT `chk_empleados_salario` CHECK (`salario` >= 0),
  CONSTRAINT `chk_empleados_estado` CHECK (`estado` in ('Activo','Inactivo'))
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `empleados`
--

LOCK TABLES `empleados` WRITE;
/*!40000 ALTER TABLE `empleados` DISABLE KEYS */;
INSERT INTO `empleados` VALUES (1,'Juan Carlos Mendoza','Director General','Dirección','6690001111','direccion@safestep.com',25000.00,'2026-01-10','Activo'),(2,'Ana Ruiz Castro','Técnico de Soporte','Soporte Técnico','6692223333','soporte@safestep.com',13000.00,'2026-02-01','Activo'),(3,'Luis Pérez','Ejecutivo de Ventas','Ventas','6693334444','ventas1@safestep.com',11000.00,'2026-02-15','Activo'),(4,'Carlos Gómez','Encargado de Inventario','Inventario','6694445555','inventario@safestep.com',13000.00,'2026-03-01','Activo'),(5,'Andrea Torres','Contadora','Finanzas','6695556666','finanzas@safestep.com',15000.00,'2026-03-05','Activo'),(6,'Jorge Hernández','Encargado de Compras','Compras','6696667777','compras@safestep.com',12500.00,'2026-03-10','Activo'),(7,'Ricardo López','Desarrollador','Tecnología','6697778888','dev@safestep.com',18000.00,'2026-03-20','Activo'),(8,'Sofía Martínez','Atención a Clientes','Soporte Técnico','6698889999','atencion@safestep.com',10500.00,'2026-04-01','Activo'),(9,'Diego Ruiz','Técnico Electrónico','Producción','6699990000','tecnico@safestep.com',11500.00,'2026-04-10','Activo'),(10,'Valeria Soto','Recursos Humanos','RRHH','6691010101','rrhh@safestep.com',14000.00,'2026-04-15','Activo');
/*!40000 ALTER TABLE `empleados` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `incidencias_soporte`
--

DROP TABLE IF EXISTS `incidencias_soporte`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `incidencias_soporte` (
  `id_incidencia` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `id_cliente` int(10) unsigned NOT NULL,
  `id_producto` int(10) unsigned DEFAULT NULL,
  `id_empleado_asignado` int(10) unsigned DEFAULT NULL,
  `fecha_reporte` datetime NOT NULL DEFAULT current_timestamp(),
  `fecha_resolucion` datetime DEFAULT NULL,
  `descripcion` text NOT NULL,
  `prioridad` varchar(20) NOT NULL DEFAULT 'Media',
  `estado` varchar(20) NOT NULL DEFAULT 'Abierta',
  `resolucion` text DEFAULT NULL,
  PRIMARY KEY (`id_incidencia`),
  KEY `idx_incidencias_cliente` (`id_cliente`),
  KEY `idx_incidencias_producto` (`id_producto`),
  KEY `idx_incidencias_empleado` (`id_empleado_asignado`),
  KEY `idx_incidencias_estado_prioridad` (`estado`,`prioridad`),
  KEY `idx_incidencias_fecha` (`fecha_reporte`),
  CONSTRAINT `fk_incidencias_cliente` FOREIGN KEY (`id_cliente`) REFERENCES `clientes` (`id_cliente`) ON UPDATE CASCADE,
  CONSTRAINT `fk_incidencias_empleado` FOREIGN KEY (`id_empleado_asignado`) REFERENCES `empleados` (`id_empleado`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_incidencias_producto` FOREIGN KEY (`id_producto`) REFERENCES `productos` (`id_producto`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `chk_incidencias_prioridad` CHECK (`prioridad` in ('Baja','Media','Alta')),
  CONSTRAINT `chk_incidencias_estado` CHECK (`estado` in ('Abierta','En proceso','Cerrada'))
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `incidencias_soporte`
--

LOCK TABLES `incidencias_soporte` WRITE;
/*!40000 ALTER TABLE `incidencias_soporte` DISABLE KEYS */;
INSERT INTO `incidencias_soporte` VALUES (1,1,1,2,'2026-06-08 09:00:00','2026-06-09 15:00:00','No llegan notificaciones al celular','Alta','Cerrada','Se restablecieron permisos de notificaciones y se volvió a vincular el dispositivo.'),(2,2,2,8,'2026-06-09 10:00:00',NULL,'Problema de conexión Bluetooth','Media','Abierta',NULL),(3,3,1,2,'2026-06-10 11:00:00','2026-06-11 13:00:00','Pulsera sin carga','Baja','Cerrada','Se reemplazó el cable de carga y se verificó la batería.'),(4,5,2,2,'2026-06-11 12:00:00',NULL,'Error de sincronización con app','Alta','En proceso',NULL),(5,6,1,9,'2026-06-12 09:30:00',NULL,'Sensor no detecta caída correctamente','Alta','En proceso',NULL),(6,7,2,8,'2026-06-13 10:30:00','2026-06-14 12:00:00','Problema de conexión Wi-Fi','Media','Cerrada','Se actualizaron las credenciales de red y el firmware.'),(7,8,1,9,'2026-06-14 11:30:00','2026-06-15 16:00:00','Solicitud de cambio de batería','Baja','Cerrada','Se realizó el cambio preventivo de batería.'),(8,9,1,8,'2026-06-15 12:30:00',NULL,'Error de registro en la aplicación','Media','Abierta',NULL),(9,10,2,2,'2026-06-16 09:00:00',NULL,'Falsa alarma frecuente','Alta','En proceso',NULL),(10,4,1,7,'2026-06-17 10:00:00','2026-06-18 14:00:00','Actualización fallida de dispositivo','Media','Cerrada','Se reinstaló el firmware y se verificó la comunicación con la aplicación.');
/*!40000 ALTER TABLE `incidencias_soporte` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `inventario`
--

DROP TABLE IF EXISTS `inventario`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `inventario` (
  `id_inventario` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `id_producto` int(10) unsigned NOT NULL,
  `stock_actual` int(10) unsigned NOT NULL DEFAULT 0,
  `ubicacion` varchar(100) DEFAULT NULL,
  `ultima_actualizacion` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id_inventario`),
  UNIQUE KEY `uk_inventario_producto` (`id_producto`),
  KEY `idx_inventario_stock` (`stock_actual`),
  CONSTRAINT `fk_inventario_producto` FOREIGN KEY (`id_producto`) REFERENCES `productos` (`id_producto`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `inventario`
--

LOCK TABLES `inventario` WRITE;
/*!40000 ALTER TABLE `inventario` DISABLE KEYS */;
INSERT INTO `inventario` VALUES (1,1,23,'Almacén principal','2026-06-30 20:50:03'),(2,2,15,'Almacén principal','2026-06-30 20:42:33'),(3,3,335,'Almacén de componentes','2026-06-30 05:57:02'),(4,4,210,'Almacén de componentes','2026-06-28 18:00:00'),(5,5,200,'Almacén de componentes','2026-06-28 18:00:00'),(6,6,580,'Almacén de componentes','2026-06-28 18:00:00'),(7,7,520,'Almacén de componentes','2026-06-30 05:57:02'),(8,8,231,'Almacén de accesorios','2026-06-28 18:00:00'),(9,9,143,'Almacén de accesorios','2026-06-30 20:50:46'),(10,10,16,'Almacén principal','2026-06-30 08:17:50');
/*!40000 ALTER TABLE `inventario` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `movimientos_caja`
--

DROP TABLE IF EXISTS `movimientos_caja`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `movimientos_caja` (
  `id_movimiento_caja` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `tipo` varchar(20) NOT NULL,
  `concepto` varchar(180) NOT NULL,
  `monto` decimal(12,2) NOT NULL,
  `metodo_pago` varchar(30) NOT NULL,
  `fecha_movimiento` datetime NOT NULL DEFAULT current_timestamp(),
  `referencia_tipo` varchar(30) DEFAULT NULL,
  `referencia_id` int(10) unsigned DEFAULT NULL,
  `estado` varchar(20) NOT NULL DEFAULT 'Confirmado',
  PRIMARY KEY (`id_movimiento_caja`),
  KEY `idx_caja_fecha_tipo` (`fecha_movimiento`,`tipo`),
  KEY `idx_caja_referencia` (`referencia_tipo`,`referencia_id`),
  KEY `idx_caja_estado` (`estado`),
  CONSTRAINT `chk_caja_tipo` CHECK (`tipo` in ('Ingreso','Egreso')),
  CONSTRAINT `chk_caja_monto` CHECK (`monto` > 0),
  CONSTRAINT `chk_caja_metodo` CHECK (`metodo_pago` in ('Efectivo','Tarjeta','Transferencia','Otro')),
  CONSTRAINT `chk_caja_referencia` CHECK (`referencia_tipo` is null or `referencia_tipo` in ('Saldo inicial','Pago venta','Pago compra','Gasto','Ajuste')),
  CONSTRAINT `chk_caja_estado` CHECK (`estado` in ('Confirmado','Cancelado'))
) ENGINE=InnoDB AUTO_INCREMENT=173 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `movimientos_caja`
--

LOCK TABLES `movimientos_caja` WRITE;
/*!40000 ALTER TABLE `movimientos_caja` DISABLE KEYS */;
INSERT INTO `movimientos_caja` VALUES (1,'Ingreso','Saldo inicial de caja',50000.00,'Transferencia','2026-05-01 08:00:00','Saldo inicial',NULL,'Confirmado'),(2,'Ingreso','Cobro de venta 1',1200.00,'Transferencia','2026-06-01 10:05:00','Pago venta',1,'Confirmado'),(3,'Ingreso','Cobro de venta 2',1500.00,'Tarjeta','2026-06-02 11:05:00','Pago venta',2,'Confirmado'),(4,'Ingreso','Cobro de venta 3',1200.00,'Efectivo','2026-06-03 12:05:00','Pago venta',3,'Confirmado'),(5,'Ingreso','Cobro de venta 5',6000.00,'Transferencia','2026-06-05 13:05:00','Pago venta',4,'Confirmado'),(6,'Ingreso','Cobro de venta 6',1500.00,'Tarjeta','2026-06-06 10:35:00','Pago venta',5,'Confirmado'),(7,'Ingreso','Cobro de venta 7',1200.00,'Transferencia','2026-06-07 12:35:00','Pago venta',6,'Confirmado'),(8,'Ingreso','Cobro de venta 8',1200.00,'Efectivo','2026-06-08 09:35:00','Pago venta',7,'Confirmado'),(9,'Ingreso','Cobro de venta 10',1200.00,'Transferencia','2026-06-10 10:05:00','Pago venta',8,'Confirmado'),(10,'Ingreso','Cobro de venta 11',6000.00,'Transferencia','2026-06-11 11:05:00','Pago venta',9,'Confirmado'),(11,'Ingreso','Cobro de venta 12',1500.00,'Tarjeta','2026-06-12 12:05:00','Pago venta',10,'Confirmado'),(12,'Ingreso','Cobro de venta 14',1200.00,'Efectivo','2026-06-14 10:05:00','Pago venta',11,'Confirmado'),(13,'Ingreso','Cobro de venta 15',1500.00,'Transferencia','2026-06-15 11:05:00','Pago venta',12,'Confirmado'),(14,'Ingreso','Cobro de venta 16',300.00,'Transferencia','2026-06-16 12:05:00','Pago venta',13,'Confirmado'),(15,'Ingreso','Cobro de venta 17',900.00,'Tarjeta','2026-06-17 13:05:00','Pago venta',14,'Confirmado'),(16,'Ingreso','Cobro de venta 18',1200.00,'Transferencia','2026-06-18 10:35:00','Pago venta',15,'Confirmado'),(17,'Ingreso','Cobro de venta 20',3000.00,'Transferencia','2026-06-20 12:35:00','Pago venta',16,'Confirmado'),(18,'Egreso','Pago de compra 1',3050.00,'Transferencia','2026-05-25 17:00:00','Pago compra',1,'Confirmado'),(19,'Egreso','Pago de compra 2',5000.00,'Transferencia','2026-05-26 17:00:00','Pago compra',2,'Confirmado'),(20,'Egreso','Pago de compra 3',6450.00,'Transferencia','2026-05-27 17:00:00','Pago compra',3,'Confirmado'),(21,'Egreso','Pago de compra 4',3900.00,'Transferencia','2026-05-28 17:00:00','Pago compra',4,'Confirmado'),(22,'Egreso','Pago de compra 5',8300.00,'Transferencia','2026-05-29 17:00:00','Pago compra',5,'Confirmado'),(23,'Egreso','Pago de compra 6',3200.00,'Transferencia','2026-05-30 17:00:00','Pago compra',6,'Confirmado'),(24,'Egreso','Pago de compra 7',2700.00,'Transferencia','2026-06-01 17:00:00','Pago compra',7,'Confirmado'),(25,'Egreso','Pago de compra 8',3000.00,'Transferencia','2026-06-02 17:00:00','Pago compra',8,'Confirmado'),(26,'Ingreso','Cobro de venta 21',1200.00,'Transferencia','2026-01-05 10:05:00','Pago venta',17,'Confirmado'),(27,'Ingreso','Cobro de venta 22',1620.00,'Tarjeta','2026-01-09 11:35:00','Pago venta',18,'Confirmado'),(28,'Ingreso','Cobro de venta 23',1200.00,'Efectivo','2026-01-20 12:15:00','Pago venta',19,'Confirmado'),(29,'Ingreso','Cobro de venta 23',1200.00,'Transferencia','2026-01-30 12:15:00','Pago venta',20,'Confirmado'),(30,'Ingreso','Cobro de venta 24',760.00,'Transferencia','2026-01-20 09:45:00','Pago venta',21,'Confirmado'),(31,'Ingreso','Cobro de venta 25',1500.00,'Tarjeta','2026-01-25 16:15:00','Pago venta',22,'Confirmado'),(32,'Ingreso','Cobro de venta 26',900.00,'Otro','2026-02-05 13:20:00','Pago venta',23,'Confirmado'),(33,'Ingreso','Cobro de venta 27',1200.00,'Transferencia','2026-02-03 10:30:00','Pago venta',24,'Confirmado'),(34,'Ingreso','Cobro de venta 28',1500.00,'Tarjeta','2026-02-08 11:15:00','Pago venta',25,'Confirmado'),(35,'Ingreso','Cobro de venta 30',300.00,'Transferencia','2026-02-18 09:20:00','Pago venta',26,'Confirmado'),(36,'Ingreso','Cobro de venta 31',1580.00,'Tarjeta','2026-02-23 12:55:00','Pago venta',27,'Confirmado'),(37,'Ingreso','Cobro de venta 32',1200.00,'Otro','2026-02-27 17:10:00','Pago venta',28,'Confirmado'),(38,'Ingreso','Cobro de venta 33',900.00,'Transferencia','2026-03-10 10:40:00','Pago venta',29,'Confirmado'),(39,'Ingreso','Cobro de venta 33',900.00,'Tarjeta','2026-03-20 10:40:00','Pago venta',30,'Confirmado'),(40,'Ingreso','Cobro de venta 34',1500.00,'Tarjeta','2026-03-08 11:25:00','Pago venta',31,'Confirmado'),(41,'Ingreso','Cobro de venta 35',1200.00,'Efectivo','2026-03-19 14:35:00','Pago venta',32,'Confirmado'),(42,'Ingreso','Cobro de venta 36',540.00,'Transferencia','2026-03-17 09:35:00','Pago venta',33,'Confirmado'),(43,'Ingreso','Cobro de venta 37',1500.00,'Tarjeta','2026-03-22 11:00:00','Pago venta',34,'Confirmado'),(44,'Ingreso','Cobro de venta 38',1360.00,'Otro','2026-03-26 13:20:00','Pago venta',35,'Confirmado'),(45,'Ingreso','Cobro de venta 40',600.00,'Tarjeta','2026-04-03 09:15:00','Pago venta',36,'Confirmado'),(46,'Ingreso','Cobro de venta 41',1200.00,'Efectivo','2026-04-07 10:35:00','Pago venta',37,'Confirmado'),(47,'Ingreso','Cobro de venta 43',1350.00,'Tarjeta','2026-04-20 11:45:00','Pago venta',38,'Confirmado'),(48,'Ingreso','Cobro de venta 43',1350.00,'Transferencia','2026-04-30 11:45:00','Pago venta',39,'Confirmado'),(49,'Ingreso','Cobro de venta 44',1620.00,'Otro','2026-04-18 13:25:00','Pago venta',40,'Confirmado'),(50,'Ingreso','Cobro de venta 45',600.00,'Transferencia','2026-04-29 15:10:00','Pago venta',41,'Confirmado'),(51,'Ingreso','Cobro de venta 46',680.00,'Tarjeta','2026-04-26 10:10:00','Pago venta',42,'Confirmado'),(52,'Ingreso','Cobro de venta 47',1500.00,'Efectivo','2026-04-29 17:25:00','Pago venta',43,'Confirmado'),(53,'Ingreso','Cobro de venta 48',2400.00,'Transferencia','2026-05-03 09:55:00','Pago venta',44,'Confirmado'),(54,'Ingreso','Cobro de venta 49',1320.00,'Tarjeta','2026-05-07 11:40:00','Pago venta',45,'Confirmado'),(55,'Ingreso','Cobro de venta 51',460.00,'Transferencia','2026-05-15 10:30:00','Pago venta',46,'Confirmado'),(56,'Ingreso','Cobro de venta 52',1200.00,'Tarjeta','2026-05-19 12:50:00','Pago venta',47,'Confirmado'),(57,'Ingreso','Cobro de venta 53',1800.00,'Efectivo','2026-05-23 16:05:00','Pago venta',48,'Confirmado'),(58,'Ingreso','Cobro de venta 54',1200.00,'Transferencia','2026-06-02 13:30:00','Pago venta',49,'Confirmado'),(59,'Ingreso','Cobro de venta 54',1200.00,'Tarjeta','2026-06-12 13:30:00','Pago venta',50,'Confirmado'),(60,'Ingreso','Cobro de venta 55',600.00,'Tarjeta','2026-06-21 10:20:00','Pago venta',51,'Confirmado'),(61,'Ingreso','Cobro de venta 56',750.00,'Otro','2026-06-23 11:40:00','Pago venta',52,'Confirmado'),(62,'Ingreso','Cobro de venta 57',1400.00,'Transferencia','2026-06-23 09:40:00','Pago venta',53,'Confirmado'),(63,'Egreso','Pago de compra 11',2400.00,'Transferencia','2026-01-04 17:00:00','Pago compra',11,'Confirmado'),(64,'Egreso','Pago de compra 12',3200.00,'Transferencia','2026-01-16 17:30:00','Pago compra',12,'Confirmado'),(65,'Egreso','Pago de compra 13',3150.00,'Transferencia','2026-01-27 18:00:00','Pago compra',13,'Confirmado'),(66,'Egreso','Pago de compra 14',2400.00,'Transferencia','2026-02-05 17:15:00','Pago compra',14,'Confirmado'),(67,'Egreso','Pago de compra 15',3200.00,'Transferencia','2026-02-17 18:10:00','Pago compra',15,'Confirmado'),(68,'Egreso','Pago de compra 16',4800.00,'Transferencia','2026-02-26 19:00:00','Pago compra',16,'Confirmado'),(69,'Egreso','Pago de compra 17',3300.00,'Transferencia','2026-03-06 17:20:00','Pago compra',17,'Confirmado'),(70,'Egreso','Pago de compra 18',3500.00,'Transferencia','2026-03-18 18:40:00','Pago compra',18,'Confirmado'),(71,'Egreso','Pago de compra 19',3725.00,'Transferencia','2026-03-28 17:50:00','Pago compra',19,'Confirmado'),(72,'Egreso','Pago de compra 20',3900.00,'Transferencia','2026-04-05 18:00:00','Pago compra',20,'Confirmado'),(73,'Egreso','Pago de compra 21',2700.00,'Transferencia','2026-04-16 17:35:00','Pago compra',21,'Confirmado'),(74,'Egreso','Pago de compra 22',4800.00,'Transferencia','2026-04-27 19:15:00','Pago compra',22,'Confirmado'),(75,'Egreso','Pago de compra 23',5000.00,'Transferencia','2026-05-06 17:25:00','Pago compra',23,'Confirmado'),(76,'Egreso','Pago de compra 24',4200.00,'Transferencia','2026-05-17 18:30:00','Pago compra',24,'Confirmado'),(77,'Egreso','Pago de compra 25',3400.00,'Transferencia','2026-05-28 17:45:00','Pago compra',25,'Confirmado'),(78,'Egreso','Pago de compra 26',4200.00,'Transferencia','2026-06-22 16:50:00','Pago compra',26,'Confirmado'),(79,'Egreso','Renta de oficina enero',6500.00,'Transferencia','2026-01-02 09:00:00','Gasto',NULL,'Confirmado'),(80,'Egreso','Servicios y telecomunicaciones enero',1450.00,'Transferencia','2026-01-31 16:00:00','Gasto',NULL,'Confirmado'),(81,'Egreso','Renta de oficina febrero',6500.00,'Transferencia','2026-02-02 09:00:00','Gasto',NULL,'Confirmado'),(82,'Egreso','Campaña digital de febrero',2200.00,'Tarjeta','2026-02-20 12:00:00','Gasto',NULL,'Confirmado'),(83,'Egreso','Renta de oficina marzo',6500.00,'Transferencia','2026-03-02 09:00:00','Gasto',NULL,'Confirmado'),(84,'Egreso','Servicios en la nube y telefonía',1800.00,'Tarjeta','2026-03-25 13:00:00','Gasto',NULL,'Confirmado'),(85,'Egreso','Renta de oficina abril',6500.00,'Transferencia','2026-04-02 09:00:00','Gasto',NULL,'Confirmado'),(86,'Egreso','Mantenimiento de herramientas',1750.00,'Efectivo','2026-04-21 15:30:00','Gasto',NULL,'Confirmado'),(87,'Egreso','Renta de oficina mayo',6500.00,'Transferencia','2026-05-04 09:00:00','Gasto',NULL,'Confirmado'),(88,'Egreso','Publicidad para feria tecnológica',3000.00,'Tarjeta','2026-05-22 11:00:00','Gasto',NULL,'Confirmado'),(89,'Egreso','Renta de oficina junio',6500.00,'Transferencia','2026-06-03 09:00:00','Gasto',NULL,'Confirmado'),(90,'Egreso','Papelería y consumibles',980.00,'Efectivo','2026-06-18 17:00:00','Gasto',NULL,'Confirmado'),(91,'Ingreso','Devolución parcial de proveedor',900.00,'Transferencia','2026-06-24 12:30:00','Ajuste',NULL,'Confirmado'),(92,'Egreso','Cargo bancario duplicado',500.00,'Tarjeta','2026-06-25 10:00:00','Ajuste',NULL,'Cancelado'),(93,'Ingreso','Cobro de venta #13 - Hogar Luz de Vida',2400.00,'Efectivo','2026-06-29 19:00:00','Pago venta',13,'Confirmado'),(94,'Ingreso','Cobro de venta #13 - Hogar Luz de Vida',2400.00,'Transferencia','2026-06-29 19:00:00','Pago venta',13,'Confirmado'),(95,'Ingreso','Cobro de venta #50 - Raúl Esparza Meza',1500.00,'Transferencia','2026-06-29 19:00:00','Pago venta',50,'Confirmado'),(96,'Ingreso','Cobro de venta #39 - Asociación Manos Mayores',3000.00,'Tarjeta','2026-06-29 19:00:00','Pago venta',39,'Confirmado'),(97,'Egreso','Pago de compra #27',5300.00,'Efectivo','2026-06-30 05:57:02','Pago compra',27,'Confirmado'),(98,'Ingreso','Cobro de venta #5 - pago #4',6000.00,'Transferencia','2026-06-05 13:05:00','Pago venta',5,'Confirmado'),(99,'Ingreso','Cobro de venta #6 - pago #5',1500.00,'Tarjeta','2026-06-06 10:35:00','Pago venta',6,'Confirmado'),(100,'Ingreso','Cobro de venta #7 - pago #6',1200.00,'Transferencia','2026-06-07 12:35:00','Pago venta',7,'Confirmado'),(101,'Ingreso','Cobro de venta #8 - pago #7',1200.00,'Efectivo','2026-06-08 09:35:00','Pago venta',8,'Confirmado'),(102,'Ingreso','Cobro de venta #10 - pago #8',1200.00,'Transferencia','2026-06-10 10:05:00','Pago venta',10,'Confirmado'),(103,'Ingreso','Cobro de venta #11 - pago #9',6000.00,'Transferencia','2026-06-11 11:05:00','Pago venta',11,'Confirmado'),(104,'Ingreso','Cobro de venta #12 - pago #10',1500.00,'Tarjeta','2026-06-12 12:05:00','Pago venta',12,'Confirmado'),(105,'Ingreso','Cobro de venta #14 - pago #11',1200.00,'Efectivo','2026-06-14 10:05:00','Pago venta',14,'Confirmado'),(106,'Ingreso','Cobro de venta #15 - pago #12',1500.00,'Transferencia','2026-06-15 11:05:00','Pago venta',15,'Confirmado'),(107,'Ingreso','Cobro de venta #16 - pago #13',300.00,'Transferencia','2026-06-16 12:05:00','Pago venta',16,'Confirmado'),(108,'Ingreso','Cobro de venta #17 - pago #14',900.00,'Tarjeta','2026-06-17 13:05:00','Pago venta',17,'Confirmado'),(109,'Ingreso','Cobro de venta #18 - pago #15',1200.00,'Transferencia','2026-06-18 10:35:00','Pago venta',18,'Confirmado'),(110,'Ingreso','Cobro de venta #20 - pago #16',3000.00,'Transferencia','2026-06-20 12:35:00','Pago venta',20,'Confirmado'),(111,'Ingreso','Cobro de venta #21 - pago #17',1200.00,'Transferencia','2026-01-05 10:05:00','Pago venta',21,'Confirmado'),(112,'Ingreso','Cobro de venta #22 - pago #18',1620.00,'Tarjeta','2026-01-09 11:35:00','Pago venta',22,'Confirmado'),(113,'Ingreso','Cobro de venta #23 - pago #19',1200.00,'Efectivo','2026-01-20 12:15:00','Pago venta',23,'Confirmado'),(114,'Ingreso','Cobro de venta #23 - pago #20',1200.00,'Transferencia','2026-01-30 12:15:00','Pago venta',23,'Confirmado'),(115,'Ingreso','Cobro de venta #24 - pago #21',760.00,'Transferencia','2026-01-20 09:45:00','Pago venta',24,'Confirmado'),(116,'Ingreso','Cobro de venta #25 - pago #22',1500.00,'Tarjeta','2026-01-25 16:15:00','Pago venta',25,'Confirmado'),(117,'Ingreso','Cobro de venta #26 - pago #23',900.00,'Otro','2026-02-05 13:20:00','Pago venta',26,'Confirmado'),(118,'Ingreso','Cobro de venta #27 - pago #24',1200.00,'Transferencia','2026-02-03 10:30:00','Pago venta',27,'Confirmado'),(119,'Ingreso','Cobro de venta #28 - pago #25',1500.00,'Tarjeta','2026-02-08 11:15:00','Pago venta',28,'Confirmado'),(120,'Ingreso','Cobro de venta #30 - pago #26',300.00,'Transferencia','2026-02-18 09:20:00','Pago venta',30,'Confirmado'),(121,'Ingreso','Cobro de venta #31 - pago #27',1580.00,'Tarjeta','2026-02-23 12:55:00','Pago venta',31,'Confirmado'),(122,'Ingreso','Cobro de venta #32 - pago #28',1200.00,'Otro','2026-02-27 17:10:00','Pago venta',32,'Confirmado'),(123,'Ingreso','Cobro de venta #33 - pago #29',900.00,'Transferencia','2026-03-10 10:40:00','Pago venta',33,'Confirmado'),(124,'Ingreso','Cobro de venta #33 - pago #30',900.00,'Tarjeta','2026-03-20 10:40:00','Pago venta',33,'Confirmado'),(125,'Ingreso','Cobro de venta #34 - pago #31',1500.00,'Tarjeta','2026-03-08 11:25:00','Pago venta',34,'Confirmado'),(126,'Ingreso','Cobro de venta #35 - pago #32',1200.00,'Efectivo','2026-03-19 14:35:00','Pago venta',35,'Confirmado'),(127,'Ingreso','Cobro de venta #36 - pago #33',540.00,'Transferencia','2026-03-17 09:35:00','Pago venta',36,'Confirmado'),(128,'Ingreso','Cobro de venta #37 - pago #34',1500.00,'Tarjeta','2026-03-22 11:00:00','Pago venta',37,'Confirmado'),(129,'Ingreso','Cobro de venta #38 - pago #35',1360.00,'Otro','2026-03-26 13:20:00','Pago venta',38,'Confirmado'),(130,'Ingreso','Cobro de venta #40 - pago #36',600.00,'Tarjeta','2026-04-03 09:15:00','Pago venta',40,'Confirmado'),(131,'Ingreso','Cobro de venta #41 - pago #37',1200.00,'Efectivo','2026-04-07 10:35:00','Pago venta',41,'Confirmado'),(132,'Ingreso','Cobro de venta #43 - pago #38',1350.00,'Tarjeta','2026-04-20 11:45:00','Pago venta',43,'Confirmado'),(133,'Ingreso','Cobro de venta #43 - pago #39',1350.00,'Transferencia','2026-04-30 11:45:00','Pago venta',43,'Confirmado'),(134,'Ingreso','Cobro de venta #44 - pago #40',1620.00,'Otro','2026-04-18 13:25:00','Pago venta',44,'Confirmado'),(135,'Ingreso','Cobro de venta #45 - pago #41',600.00,'Transferencia','2026-04-29 15:10:00','Pago venta',45,'Confirmado'),(136,'Ingreso','Cobro de venta #46 - pago #42',680.00,'Tarjeta','2026-04-26 10:10:00','Pago venta',46,'Confirmado'),(137,'Ingreso','Cobro de venta #47 - pago #43',1500.00,'Efectivo','2026-04-29 17:25:00','Pago venta',47,'Confirmado'),(138,'Ingreso','Cobro de venta #48 - pago #44',2400.00,'Transferencia','2026-05-03 09:55:00','Pago venta',48,'Confirmado'),(139,'Ingreso','Cobro de venta #49 - pago #45',1320.00,'Tarjeta','2026-05-07 11:40:00','Pago venta',49,'Confirmado'),(140,'Ingreso','Cobro de venta #51 - pago #46',460.00,'Transferencia','2026-05-15 10:30:00','Pago venta',51,'Confirmado'),(141,'Ingreso','Cobro de venta #52 - pago #47',1200.00,'Tarjeta','2026-05-19 12:50:00','Pago venta',52,'Confirmado'),(142,'Ingreso','Cobro de venta #53 - pago #48',1800.00,'Efectivo','2026-05-23 16:05:00','Pago venta',53,'Confirmado'),(143,'Ingreso','Cobro de venta #54 - pago #49',1200.00,'Transferencia','2026-06-02 13:30:00','Pago venta',54,'Confirmado'),(144,'Ingreso','Cobro de venta #54 - pago #50',1200.00,'Tarjeta','2026-06-12 13:30:00','Pago venta',54,'Confirmado'),(145,'Ingreso','Cobro de venta #55 - pago #51',600.00,'Tarjeta','2026-06-21 10:20:00','Pago venta',55,'Confirmado'),(146,'Ingreso','Cobro de venta #56 - pago #52',750.00,'Otro','2026-06-23 11:40:00','Pago venta',56,'Confirmado'),(147,'Ingreso','Cobro de venta #57 - pago #53',1400.00,'Transferencia','2026-06-23 09:40:00','Pago venta',57,'Confirmado'),(161,'Ingreso','Cobro de venta #61',4500.00,'Efectivo','2026-06-30 07:31:16','Pago venta',61,'Confirmado'),(162,'Ingreso','Cobro de venta #62',4800.00,'Tarjeta','2026-06-30 08:02:31','Pago venta',62,'Confirmado'),(163,'Ingreso','Cobro de venta #26 - Gabriela Cota Sandoval',600.00,'Transferencia','2026-06-30 19:00:00','Pago venta',26,'Confirmado'),(164,'Ingreso','Cobro de venta #4 - Residencia Vida Plena',4500.00,'Transferencia','2026-06-30 19:00:00','Pago venta',4,'Confirmado'),(165,'Ingreso','Cobro de venta #59 - Centro Geriátrico Amanecer',1500.00,'Transferencia','2026-06-30 19:00:00','Pago venta',59,'Confirmado'),(166,'Ingreso','Cobro de venta #63',900.00,'Tarjeta','2026-06-30 08:17:50','Pago venta',63,'Confirmado'),(167,'Ingreso','Cobro de venta #64',480.00,'Efectivo','2026-06-30 19:45:02','Pago venta',64,'Confirmado'),(168,'Ingreso','Cobro de venta #45 - Roberto Navarro Díaz',600.00,'Transferencia','2026-06-30 19:00:00','Pago venta',45,'Confirmado'),(169,'Ingreso','Cobro de venta #65',120.00,'Efectivo','2026-06-30 20:33:29','Pago venta',65,'Confirmado'),(170,'Egreso','Pago de compra #29',8500.00,'Transferencia','2026-06-30 20:42:33','Pago compra',29,'Confirmado'),(171,'Egreso','Pago de compra #30',9750.00,'Tarjeta','2026-06-30 20:50:03','Pago compra',30,'Confirmado'),(172,'Ingreso','Cobro de venta #19 - Clínica San Ángel',1500.00,'Transferencia','2026-06-30 20:52:00','Pago venta',19,'Confirmado');
/*!40000 ALTER TABLE `movimientos_caja` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `movimientos_inventario`
--

DROP TABLE IF EXISTS `movimientos_inventario`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `movimientos_inventario` (
  `id_movimiento` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `id_producto` int(10) unsigned NOT NULL,
  `tipo_movimiento` varchar(20) NOT NULL,
  `cantidad` int(10) unsigned NOT NULL,
  `fecha_movimiento` datetime NOT NULL DEFAULT current_timestamp(),
  `motivo` varchar(180) NOT NULL,
  `referencia_tipo` varchar(30) DEFAULT NULL,
  `referencia_id` int(10) unsigned DEFAULT NULL,
  PRIMARY KEY (`id_movimiento`),
  KEY `idx_movimientos_producto_fecha` (`id_producto`,`fecha_movimiento`),
  KEY `idx_movimientos_referencia` (`referencia_tipo`,`referencia_id`),
  CONSTRAINT `fk_movimientos_producto` FOREIGN KEY (`id_producto`) REFERENCES `productos` (`id_producto`) ON UPDATE CASCADE,
  CONSTRAINT `chk_movimientos_tipo` CHECK (`tipo_movimiento` in ('Entrada','Salida')),
  CONSTRAINT `chk_movimientos_cantidad` CHECK (`cantidad` > 0),
  CONSTRAINT `chk_movimientos_referencia` CHECK (`referencia_tipo` is null or `referencia_tipo` in ('Inicial','Compra','Venta','Producción','Ajuste'))
) ENGINE=InnoDB AUTO_INCREMENT=142 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `movimientos_inventario`
--

LOCK TABLES `movimientos_inventario` WRITE;
/*!40000 ALTER TABLE `movimientos_inventario` DISABLE KEYS */;
INSERT INTO `movimientos_inventario` VALUES (1,1,'Entrada',51,'2026-05-24 08:00:00','Saldo inicial de inventario','Inicial',NULL),(2,2,'Entrada',37,'2026-05-24 08:00:00','Saldo inicial de inventario','Inicial',NULL),(3,5,'Entrada',20,'2026-05-24 08:00:00','Saldo inicial de inventario','Inicial',NULL),(4,6,'Entrada',90,'2026-05-24 08:00:00','Saldo inicial de inventario','Inicial',NULL),(5,10,'Entrada',29,'2026-05-24 08:00:00','Saldo inicial de inventario','Inicial',NULL),(6,3,'Entrada',50,'2026-05-25 16:00:00','Recepción de compra 1','Compra',1),(7,6,'Entrada',20,'2026-05-25 16:00:00','Recepción de compra 1','Compra',1),(8,5,'Entrada',50,'2026-05-26 16:00:00','Recepción de compra 2','Compra',2),(9,7,'Entrada',25,'2026-05-26 16:00:00','Recepción de compra 2','Compra',2),(10,4,'Entrada',50,'2026-05-27 16:00:00','Recepción de compra 3','Compra',3),(11,8,'Entrada',15,'2026-05-27 16:00:00','Recepción de compra 3','Compra',3),(12,3,'Entrada',60,'2026-05-28 16:00:00','Recepción de compra 4','Compra',4),(13,9,'Entrada',10,'2026-05-28 16:00:00','Recepción de compra 4','Compra',4),(14,4,'Entrada',60,'2026-05-29 16:00:00','Recepción de compra 5','Compra',5),(15,3,'Entrada',20,'2026-05-29 16:00:00','Recepción de compra 5','Compra',5),(16,7,'Entrada',100,'2026-05-30 16:00:00','Recepción de compra 6','Compra',6),(17,4,'Entrada',10,'2026-05-30 16:00:00','Recepción de compra 6','Compra',6),(18,8,'Entrada',60,'2026-06-01 16:00:00','Recepción de compra 7','Compra',7),(19,5,'Entrada',10,'2026-06-01 16:00:00','Recepción de compra 7','Compra',7),(20,9,'Entrada',40,'2026-06-02 16:00:00','Recepción de compra 8','Compra',8),(21,6,'Entrada',40,'2026-06-02 16:00:00','Recepción de compra 8','Compra',8),(22,1,'Salida',1,'2026-06-01 10:00:00','Venta 1','Venta',1),(23,2,'Salida',1,'2026-06-02 11:00:00','Venta 2','Venta',2),(24,1,'Salida',1,'2026-06-03 12:00:00','Venta 3','Venta',3),(25,2,'Salida',3,'2026-06-04 09:00:00','Venta 4','Venta',4),(26,1,'Salida',5,'2026-06-05 13:00:00','Venta 5','Venta',5),(27,2,'Salida',1,'2026-06-06 10:30:00','Venta 6','Venta',6),(28,1,'Salida',1,'2026-06-07 12:30:00','Venta 7','Venta',7),(29,1,'Salida',1,'2026-06-08 09:30:00','Venta 8','Venta',8),(30,2,'Salida',1,'2026-06-09 14:00:00','Venta 9','Venta',9),(31,1,'Salida',1,'2026-06-10 10:00:00','Venta 10','Venta',10),(32,2,'Salida',4,'2026-06-11 11:00:00','Venta 11','Venta',11),(33,2,'Salida',1,'2026-06-12 12:00:00','Venta 12','Venta',12),(34,1,'Salida',4,'2026-06-13 13:00:00','Venta 13','Venta',13),(35,1,'Salida',1,'2026-06-14 10:00:00','Venta 14','Venta',14),(36,2,'Salida',1,'2026-06-15 11:00:00','Venta 15','Venta',15),(37,10,'Salida',1,'2026-06-16 12:00:00','Venta 16','Venta',16),(38,10,'Salida',3,'2026-06-17 13:00:00','Venta 17','Venta',17),(39,1,'Salida',1,'2026-06-18 10:30:00','Venta 18','Venta',18),(40,2,'Salida',1,'2026-06-19 11:30:00','Venta 19','Venta',19),(41,2,'Salida',2,'2026-06-20 12:30:00','Venta 20','Venta',20),(42,3,'Salida',10,'2026-06-20 17:00:00','Ajuste por consumo histórico en ensamblaje','Ajuste',NULL),(43,4,'Salida',20,'2026-06-20 17:00:00','Ajuste por consumo histórico en ensamblaje','Ajuste',NULL),(44,7,'Salida',35,'2026-06-20 17:00:00','Ajuste por consumo histórico en ensamblaje','Ajuste',NULL),(45,8,'Salida',15,'2026-06-20 17:00:00','Ajuste por consumo histórico en ensamblaje','Ajuste',NULL),(46,9,'Salida',10,'2026-06-20 17:00:00','Ajuste por consumo histórico en ensamblaje','Ajuste',NULL),(47,3,'Entrada',30,'2026-01-04 16:00:00','Recepción de compra 11','Compra',11),(48,6,'Entrada',50,'2026-01-04 16:00:00','Recepción de compra 11','Compra',11),(49,4,'Entrada',20,'2026-01-16 16:30:00','Recepción de compra 12','Compra',12),(50,7,'Entrada',40,'2026-01-16 16:30:00','Recepción de compra 12','Compra',12),(51,5,'Entrada',25,'2026-01-27 17:00:00','Recepción de compra 13','Compra',13),(52,8,'Entrada',30,'2026-01-27 17:00:00','Recepción de compra 13','Compra',13),(53,9,'Entrada',20,'2026-02-05 16:15:00','Recepción de compra 14','Compra',14),(54,6,'Entrada',80,'2026-02-05 16:15:00','Recepción de compra 14','Compra',14),(55,3,'Entrada',40,'2026-02-17 17:10:00','Recepción de compra 15','Compra',15),(56,7,'Entrada',50,'2026-02-17 17:10:00','Recepción de compra 15','Compra',15),(57,4,'Entrada',25,'2026-02-26 18:00:00','Recepción de compra 16','Compra',16),(58,5,'Entrada',20,'2026-02-26 18:00:00','Recepción de compra 16','Compra',16),(59,8,'Entrada',50,'2026-03-06 16:20:00','Recepción de compra 17','Compra',17),(60,9,'Entrada',30,'2026-03-06 16:20:00','Recepción de compra 17','Compra',17),(61,6,'Entrada',100,'2026-03-18 17:40:00','Recepción de compra 18','Compra',18),(62,7,'Entrada',100,'2026-03-18 17:40:00','Recepción de compra 18','Compra',18),(63,3,'Entrada',35,'2026-03-28 16:50:00','Recepción de compra 19','Compra',19),(64,4,'Entrada',15,'2026-03-28 16:50:00','Recepción de compra 19','Compra',19),(65,5,'Entrada',30,'2026-04-05 17:00:00','Recepción de compra 20','Compra',20),(66,8,'Entrada',40,'2026-04-05 17:00:00','Recepción de compra 20','Compra',20),(67,9,'Entrada',25,'2026-04-16 16:35:00','Recepción de compra 21','Compra',21),(68,7,'Entrada',60,'2026-04-16 16:35:00','Recepción de compra 21','Compra',21),(69,4,'Entrada',30,'2026-04-27 18:15:00','Recepción de compra 22','Compra',22),(70,6,'Entrada',80,'2026-04-27 18:15:00','Recepción de compra 22','Compra',22),(71,3,'Entrada',50,'2026-05-06 16:25:00','Recepción de compra 23','Compra',23),(72,5,'Entrada',25,'2026-05-06 16:25:00','Recepción de compra 23','Compra',23),(73,8,'Entrada',60,'2026-05-17 17:30:00','Recepción de compra 24','Compra',24),(74,9,'Entrada',40,'2026-05-17 17:30:00','Recepción de compra 24','Compra',24),(75,6,'Entrada',120,'2026-05-28 16:45:00','Recepción de compra 25','Compra',25),(76,7,'Entrada',80,'2026-05-28 16:45:00','Recepción de compra 25','Compra',25),(77,4,'Entrada',20,'2026-06-22 15:50:00','Recepción de compra 26','Compra',26),(78,5,'Entrada',20,'2026-06-22 15:50:00','Recepción de compra 26','Compra',26),(79,1,'Salida',1,'2026-01-05 10:00:00','Venta 21','Venta',21),(80,2,'Salida',1,'2026-01-09 11:30:00','Venta 22','Venta',22),(81,9,'Salida',1,'2026-01-09 11:30:00','Venta 22','Venta',22),(82,1,'Salida',2,'2026-01-14 12:15:00','Venta 23','Venta',23),(83,10,'Salida',2,'2026-01-20 09:40:00','Venta 24','Venta',24),(84,8,'Salida',2,'2026-01-20 09:40:00','Venta 24','Venta',24),(85,2,'Salida',1,'2026-01-25 16:10:00','Venta 25','Venta',25),(86,1,'Salida',1,'2026-01-29 13:20:00','Venta 26','Venta',26),(87,10,'Salida',1,'2026-01-29 13:20:00','Venta 26','Venta',26),(88,1,'Salida',1,'2026-02-03 10:25:00','Venta 27','Venta',27),(89,2,'Salida',1,'2026-02-08 11:10:00','Venta 28','Venta',28),(90,1,'Salida',2,'2026-02-13 15:30:00','Venta 29','Venta',29),(91,9,'Salida',1,'2026-02-13 15:30:00','Venta 29','Venta',29),(92,10,'Salida',1,'2026-02-18 09:15:00','Venta 30','Venta',30),(93,2,'Salida',1,'2026-02-23 12:50:00','Venta 31','Venta',31),(94,8,'Salida',1,'2026-02-23 12:50:00','Venta 31','Venta',31),(95,1,'Salida',1,'2026-02-27 17:05:00','Venta 32','Venta',32),(96,1,'Salida',1,'2026-03-04 10:40:00','Venta 33','Venta',33),(97,10,'Salida',2,'2026-03-04 10:40:00','Venta 33','Venta',33),(98,2,'Salida',1,'2026-03-08 11:20:00','Venta 34','Venta',34),(99,1,'Salida',2,'2026-03-12 14:35:00','Venta 35','Venta',35),(100,10,'Salida',1,'2026-03-17 09:30:00','Venta 36','Venta',36),(101,9,'Salida',2,'2026-03-17 09:30:00','Venta 36','Venta',36),(102,2,'Salida',1,'2026-03-22 10:55:00','Venta 37','Venta',37),(103,1,'Salida',1,'2026-03-26 13:15:00','Venta 38','Venta',38),(104,8,'Salida',2,'2026-03-26 13:15:00','Venta 38','Venta',38),(105,2,'Salida',2,'2026-03-30 16:45:00','Venta 39','Venta',39),(106,10,'Salida',2,'2026-04-03 09:10:00','Venta 40','Venta',40),(107,1,'Salida',1,'2026-04-07 10:30:00','Venta 41','Venta',41),(108,1,'Salida',2,'2026-04-14 11:45:00','Venta 43','Venta',43),(109,10,'Salida',1,'2026-04-14 11:45:00','Venta 43','Venta',43),(110,2,'Salida',1,'2026-04-18 13:20:00','Venta 44','Venta',44),(111,9,'Salida',1,'2026-04-18 13:20:00','Venta 44','Venta',44),(112,1,'Salida',1,'2026-04-22 15:10:00','Venta 45','Venta',45),(113,10,'Salida',2,'2026-04-26 10:05:00','Venta 46','Venta',46),(114,8,'Salida',1,'2026-04-26 10:05:00','Venta 46','Venta',46),(115,2,'Salida',1,'2026-04-29 17:20:00','Venta 47','Venta',47),(116,1,'Salida',2,'2026-05-03 09:50:00','Venta 48','Venta',48),(117,1,'Salida',1,'2026-05-07 11:35:00','Venta 49','Venta',49),(118,9,'Salida',1,'2026-05-07 11:35:00','Venta 49','Venta',49),(119,2,'Salida',1,'2026-05-11 14:10:00','Venta 50','Venta',50),(120,10,'Salida',1,'2026-05-15 10:25:00','Venta 51','Venta',51),(121,8,'Salida',2,'2026-05-15 10:25:00','Venta 51','Venta',51),(122,1,'Salida',1,'2026-05-19 12:45:00','Venta 52','Venta',52),(123,2,'Salida',1,'2026-05-23 16:00:00','Venta 53','Venta',53),(124,10,'Salida',1,'2026-05-23 16:00:00','Venta 53','Venta',53),(125,1,'Salida',2,'2026-05-27 13:30:00','Venta 54','Venta',54),(126,10,'Salida',2,'2026-06-21 10:15:00','Venta 55','Venta',55),(127,2,'Salida',1,'2026-06-22 11:40:00','Venta 56','Venta',56),(128,1,'Salida',1,'2026-06-23 09:35:00','Venta 57','Venta',57),(129,8,'Salida',1,'2026-06-23 09:35:00','Venta 57','Venta',57),(130,9,'Salida',1,'2026-06-23 09:35:00','Venta 57','Venta',57),(131,2,'Salida',1,'2026-06-25 12:10:00','Venta 59','Venta',59),(132,3,'Entrada',60,'2026-06-30 05:57:02','Recepción de compra #27','Compra',27),(133,7,'Entrada',100,'2026-06-30 05:57:02','Recepción de compra #27','Compra',27),(134,2,'Salida',3,'2026-06-30 07:31:16','Venta #61','Venta',61),(135,1,'Salida',4,'2026-06-30 08:02:31','Venta #62','Venta',62),(136,10,'Entrada',10,'2026-06-30 08:04:35','Ajuste manual: conteo fisico','Ajuste',NULL),(137,10,'Salida',3,'2026-06-30 08:17:50','Venta #63','Venta',63),(138,9,'Salida',4,'2026-06-30 19:45:02','Venta #64','Venta',64),(139,9,'Salida',1,'2026-06-30 20:33:29','Venta #65','Venta',65),(140,2,'Entrada',10,'2026-06-30 20:42:33','Recepción de compra #29','Compra',29),(141,1,'Entrada',15,'2026-06-30 20:50:03','Recepción de compra #30','Compra',30);
/*!40000 ALTER TABLE `movimientos_inventario` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pagos`
--

DROP TABLE IF EXISTS `pagos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pagos` (
  `id_pago` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `id_venta` int(10) unsigned NOT NULL,
  `fecha_pago` datetime NOT NULL DEFAULT current_timestamp(),
  `monto` decimal(12,2) NOT NULL,
  `metodo_pago` varchar(30) NOT NULL,
  `referencia` varchar(100) DEFAULT NULL,
  `estado` varchar(20) NOT NULL DEFAULT 'Confirmado',
  PRIMARY KEY (`id_pago`),
  KEY `idx_pagos_venta` (`id_venta`),
  KEY `idx_pagos_fecha_estado` (`fecha_pago`,`estado`),
  CONSTRAINT `fk_pagos_venta` FOREIGN KEY (`id_venta`) REFERENCES `ventas` (`id_venta`) ON UPDATE CASCADE,
  CONSTRAINT `chk_pagos_monto` CHECK (`monto` > 0),
  CONSTRAINT `chk_pagos_metodo` CHECK (`metodo_pago` in ('Efectivo','Tarjeta','Transferencia','Otro')),
  CONSTRAINT `chk_pagos_estado` CHECK (`estado` in ('Confirmado','Cancelado'))
) ENGINE=InnoDB AUTO_INCREMENT=68 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pagos`
--

LOCK TABLES `pagos` WRITE;
/*!40000 ALTER TABLE `pagos` DISABLE KEYS */;
INSERT INTO `pagos` VALUES (1,1,'2026-06-01 10:05:00',1200.00,'Transferencia','TR-0001','Confirmado'),(2,2,'2026-06-02 11:05:00',1500.00,'Tarjeta','TJ-0002','Confirmado'),(3,3,'2026-06-03 12:05:00',1200.00,'Efectivo',NULL,'Confirmado'),(4,5,'2026-06-05 13:05:00',6000.00,'Transferencia','TR-0005','Confirmado'),(5,6,'2026-06-06 10:35:00',1500.00,'Tarjeta','TJ-0006','Confirmado'),(6,7,'2026-06-07 12:35:00',1200.00,'Transferencia','TR-0007','Confirmado'),(7,8,'2026-06-08 09:35:00',1200.00,'Efectivo',NULL,'Confirmado'),(8,10,'2026-06-10 10:05:00',1200.00,'Transferencia','TR-0010','Confirmado'),(9,11,'2026-06-11 11:05:00',6000.00,'Transferencia','TR-0011','Confirmado'),(10,12,'2026-06-12 12:05:00',1500.00,'Tarjeta','TJ-0012','Confirmado'),(11,14,'2026-06-14 10:05:00',1200.00,'Efectivo',NULL,'Confirmado'),(12,15,'2026-06-15 11:05:00',1500.00,'Transferencia','TR-0015','Confirmado'),(13,16,'2026-06-16 12:05:00',300.00,'Transferencia','TR-0016','Confirmado'),(14,17,'2026-06-17 13:05:00',900.00,'Tarjeta','TJ-0017','Confirmado'),(15,18,'2026-06-18 10:35:00',1200.00,'Transferencia','TR-0018','Confirmado'),(16,20,'2026-06-20 12:35:00',3000.00,'Transferencia','TR-0020','Confirmado'),(17,21,'2026-01-05 10:05:00',1200.00,'Transferencia','TR-DEMO-0017','Confirmado'),(18,22,'2026-01-09 11:35:00',1620.00,'Tarjeta','TJ-DEMO-0018','Confirmado'),(19,23,'2026-01-20 12:15:00',1200.00,'Efectivo',NULL,'Confirmado'),(20,23,'2026-01-30 12:15:00',1200.00,'Transferencia','TR-DEMO-0020','Confirmado'),(21,24,'2026-01-20 09:45:00',760.00,'Transferencia','TR-DEMO-0021','Confirmado'),(22,25,'2026-01-25 16:15:00',1500.00,'Tarjeta','TJ-DEMO-0022','Confirmado'),(23,26,'2026-02-05 13:20:00',900.00,'Otro','OT-DEMO-0023','Confirmado'),(24,27,'2026-02-03 10:30:00',1200.00,'Transferencia','TR-DEMO-0024','Confirmado'),(25,28,'2026-02-08 11:15:00',1500.00,'Tarjeta','TJ-DEMO-0025','Confirmado'),(26,30,'2026-02-18 09:20:00',300.00,'Transferencia','TR-DEMO-0026','Confirmado'),(27,31,'2026-02-23 12:55:00',1580.00,'Tarjeta','TJ-DEMO-0027','Confirmado'),(28,32,'2026-02-27 17:10:00',1200.00,'Otro','OT-DEMO-0028','Confirmado'),(29,33,'2026-03-10 10:40:00',900.00,'Transferencia','TR-DEMO-0029','Confirmado'),(30,33,'2026-03-20 10:40:00',900.00,'Tarjeta','TJ-DEMO-0030','Confirmado'),(31,34,'2026-03-08 11:25:00',1500.00,'Tarjeta','TJ-DEMO-0031','Confirmado'),(32,35,'2026-03-19 14:35:00',1200.00,'Efectivo',NULL,'Confirmado'),(33,36,'2026-03-17 09:35:00',540.00,'Transferencia','TR-DEMO-0033','Confirmado'),(34,37,'2026-03-22 11:00:00',1500.00,'Tarjeta','TJ-DEMO-0034','Confirmado'),(35,38,'2026-03-26 13:20:00',1360.00,'Otro','OT-DEMO-0035','Confirmado'),(36,40,'2026-04-03 09:15:00',600.00,'Tarjeta','TJ-DEMO-0036','Confirmado'),(37,41,'2026-04-07 10:35:00',1200.00,'Efectivo',NULL,'Confirmado'),(38,43,'2026-04-20 11:45:00',1350.00,'Tarjeta','TJ-DEMO-0038','Confirmado'),(39,43,'2026-04-30 11:45:00',1350.00,'Transferencia','TR-DEMO-0039','Confirmado'),(40,44,'2026-04-18 13:25:00',1620.00,'Otro','OT-DEMO-0040','Confirmado'),(41,45,'2026-04-29 15:10:00',600.00,'Transferencia','TR-DEMO-0041','Confirmado'),(42,46,'2026-04-26 10:10:00',680.00,'Tarjeta','TJ-DEMO-0042','Confirmado'),(43,47,'2026-04-29 17:25:00',1500.00,'Efectivo',NULL,'Confirmado'),(44,48,'2026-05-03 09:55:00',2400.00,'Transferencia','TR-DEMO-0044','Confirmado'),(45,49,'2026-05-07 11:40:00',1320.00,'Tarjeta','TJ-DEMO-0045','Confirmado'),(46,51,'2026-05-15 10:30:00',460.00,'Transferencia','TR-DEMO-0046','Confirmado'),(47,52,'2026-05-19 12:50:00',1200.00,'Tarjeta','TJ-DEMO-0047','Confirmado'),(48,53,'2026-05-23 16:05:00',1800.00,'Efectivo',NULL,'Confirmado'),(49,54,'2026-06-02 13:30:00',1200.00,'Transferencia','TR-DEMO-0049','Confirmado'),(50,54,'2026-06-12 13:30:00',1200.00,'Tarjeta','TJ-DEMO-0050','Confirmado'),(51,55,'2026-06-21 10:20:00',600.00,'Tarjeta','TJ-DEMO-0051','Confirmado'),(52,56,'2026-06-23 11:40:00',750.00,'Otro','OT-DEMO-0052','Confirmado'),(53,57,'2026-06-23 09:40:00',1400.00,'Transferencia','TR-DEMO-0053','Confirmado'),(54,13,'2026-06-29 19:00:00',2400.00,'Efectivo','Abono venta #13','Confirmado'),(55,13,'2026-06-29 19:00:00',2400.00,'Transferencia','Abono venta #13','Confirmado'),(56,50,'2026-06-29 19:00:00',1500.00,'Transferencia','Abono venta #50','Confirmado'),(57,39,'2026-06-29 19:00:00',3000.00,'Tarjeta','Abono venta #39','Confirmado'),(58,61,'2026-06-30 07:31:16',4500.00,'Efectivo','Pago de venta #61','Confirmado'),(59,62,'2026-06-30 08:02:31',4800.00,'Tarjeta','Pago de venta #62','Confirmado'),(60,26,'2026-06-30 19:00:00',600.00,'Transferencia','Abono venta #26','Confirmado'),(61,4,'2026-06-30 19:00:00',4500.00,'Transferencia','Abono venta #4','Confirmado'),(62,59,'2026-06-30 19:00:00',1500.00,'Transferencia','Abono venta #59','Confirmado'),(63,63,'2026-06-30 08:17:50',900.00,'Tarjeta','Pago de venta #63','Confirmado'),(64,64,'2026-06-30 19:45:02',480.00,'Efectivo','Pago de venta #64','Confirmado'),(65,45,'2026-06-30 19:00:00',600.00,'Transferencia','Abono venta #45','Confirmado'),(66,65,'2026-06-30 20:33:29',120.00,'Efectivo','Pago de venta #65','Confirmado'),(67,19,'2026-06-30 20:52:00',1500.00,'Transferencia','Abono venta #19','Confirmado');
/*!40000 ALTER TABLE `pagos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `productos`
--

DROP TABLE IF EXISTS `productos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `productos` (
  `id_producto` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `sku` varchar(30) NOT NULL,
  `nombre` varchar(120) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `categoria` varchar(30) NOT NULL,
  `precio_venta` decimal(12,2) NOT NULL DEFAULT 0.00,
  `costo_unitario` decimal(12,2) NOT NULL DEFAULT 0.00,
  `stock_minimo` int(10) unsigned NOT NULL DEFAULT 0,
  `estado` varchar(20) NOT NULL DEFAULT 'Activo',
  PRIMARY KEY (`id_producto`),
  UNIQUE KEY `uk_productos_sku` (`sku`),
  KEY `idx_productos_nombre` (`nombre`),
  KEY `idx_productos_categoria_estado` (`categoria`,`estado`),
  CONSTRAINT `chk_productos_categoria` CHECK (`categoria` in ('Producto terminado','Componente','Accesorio','Kit','Servicio')),
  CONSTRAINT `chk_productos_precios` CHECK (`precio_venta` >= 0 and `costo_unitario` >= 0),
  CONSTRAINT `chk_productos_estado` CHECK (`estado` in ('Activo','Inactivo'))
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `productos`
--

LOCK TABLES `productos` WRITE;
/*!40000 ALTER TABLE `productos` DISABLE KEYS */;
INSERT INTO `productos` VALUES (1,'SS-V1','Pulsera SafeStep V1','Pulsera inteligente detectora de caídas','Producto terminado',1200.00,650.00,15,'Activo'),(2,'SS-V2','Pulsera SafeStep V2','Versión mejorada con mayor autonomía','Producto terminado',1500.00,850.00,10,'Activo'),(3,'CMP-MPU6050','Sensor MPU6050','Sensor de movimiento para detección de caídas','Componente',90.00,55.00,30,'Activo'),(4,'CMP-ESP32','ESP32','Microcontrolador Wi-Fi/Bluetooth','Componente',180.00,120.00,25,'Activo'),(5,'CMP-BAT18650','Batería 18650','Batería recargable para pulsera','Componente',150.00,90.00,25,'Activo'),(6,'CMP-SOS','Pulsador SOS','Botón físico para cancelar o confirmar alerta','Componente',30.00,15.00,40,'Activo'),(7,'CMP-TP4056','Módulo Cargador TP4056','Módulo de carga para batería recargable','Componente',40.00,20.00,30,'Activo'),(8,'ACC-CORREA','Correa de Silicón','Correa ajustable para pulsera','Accesorio',80.00,30.00,20,'Activo'),(9,'ACC-CARGADOR','Cargador USB','Cargador para pulsera SafeStep','Accesorio',120.00,70.00,20,'Activo'),(10,'KIT-REF','Kit Refacción SafeStep','Kit básico de mantenimiento','Kit',300.00,150.00,10,'Activo');
/*!40000 ALTER TABLE `productos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `proveedores`
--

DROP TABLE IF EXISTS `proveedores`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `proveedores` (
  `id_proveedor` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `nombre` varchar(120) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `correo` varchar(120) DEFAULT NULL,
  `direccion` varchar(180) DEFAULT NULL,
  `ciudad` varchar(80) DEFAULT NULL,
  `producto_suministrado` varchar(150) DEFAULT NULL,
  `estado` varchar(20) NOT NULL DEFAULT 'Activo',
  PRIMARY KEY (`id_proveedor`),
  UNIQUE KEY `uk_proveedores_correo` (`correo`),
  KEY `idx_proveedores_nombre` (`nombre`),
  KEY `idx_proveedores_estado` (`estado`),
  CONSTRAINT `chk_proveedores_estado` CHECK (`estado` in ('Activo','Inactivo'))
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `proveedores`
--

LOCK TABLES `proveedores` WRITE;
/*!40000 ALTER TABLE `proveedores` DISABLE KEYS */;
INSERT INTO `proveedores` VALUES (1,'Electrónica del Pacífico','6691112233','ventas@electronica.com','Av. Internacional #500','Mazatlán','Sensores y módulos','Activo'),(2,'Baterías MX','6674445566','contacto@bateriasmx.com','Parque Industrial #12','Culiacán','Baterías recargables','Activo'),(3,'Componentes Electrónicos SA','5551237890','ventas@componentessa.com','Eje Central #200','Ciudad de México','ESP32 y módulos IoT','Activo'),(4,'Sensores México','3332221111','info@sensoresmexico.com','Av. Tecnología #91','Guadalajara','Sensores MPU6050','Activo'),(5,'ESP World','8185557788','ventas@espworld.com','Col. Industrial #43','Monterrey','Tarjetas ESP32','Activo'),(6,'Tech Components','5559876543','contacto@techcomponents.com','Av. Universidad #70','Ciudad de México','Módulos cargadores','Activo'),(7,'Importaciones Sinaloa','6695552233','ventas@importsinaloa.com','Zona Industrial #18','Mazatlán','Correas y accesorios','Activo'),(8,'Distribuidora IoT','6672223344','contacto@distribuidoraiot.com','Blvd. Industrial #30','Culiacán','Componentes IoT','Activo');
/*!40000 ALTER TABLE `proveedores` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `ventas`
--

DROP TABLE IF EXISTS `ventas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ventas` (
  `id_venta` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `id_cliente` int(10) unsigned NOT NULL,
  `fecha_venta` datetime NOT NULL DEFAULT current_timestamp(),
  `total` decimal(12,2) NOT NULL DEFAULT 0.00,
  `condicion_pago` varchar(20) NOT NULL DEFAULT 'Contado',
  `metodo_pago` varchar(30) DEFAULT NULL,
  `estado_venta` varchar(20) NOT NULL DEFAULT 'Confirmada',
  `estado_pago` varchar(20) NOT NULL DEFAULT 'Pendiente',
  `fecha_vencimiento` date DEFAULT NULL,
  `observaciones` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_venta`),
  KEY `idx_ventas_cliente` (`id_cliente`),
  KEY `idx_ventas_fecha` (`fecha_venta`),
  KEY `idx_ventas_estados` (`estado_venta`,`estado_pago`),
  CONSTRAINT `fk_ventas_cliente` FOREIGN KEY (`id_cliente`) REFERENCES `clientes` (`id_cliente`) ON UPDATE CASCADE,
  CONSTRAINT `chk_ventas_total` CHECK (`total` >= 0),
  CONSTRAINT `chk_ventas_condicion` CHECK (`condicion_pago` in ('Contado','Crédito')),
  CONSTRAINT `chk_ventas_metodo` CHECK (`metodo_pago` is null or `metodo_pago` in ('Efectivo','Tarjeta','Transferencia','Otro')),
  CONSTRAINT `chk_ventas_estado` CHECK (`estado_venta` in ('Borrador','Confirmada','Cancelada')),
  CONSTRAINT `chk_ventas_estado_pago` CHECK (`estado_pago` in ('Pendiente','Parcial','Pagada'))
) ENGINE=InnoDB AUTO_INCREMENT=66 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ventas`
--

LOCK TABLES `ventas` WRITE;
/*!40000 ALTER TABLE `ventas` DISABLE KEYS */;
INSERT INTO `ventas` VALUES (1,1,'2026-06-01 10:00:00',1200.00,'Contado','Transferencia','Confirmada','Pagada',NULL,NULL),(2,2,'2026-06-02 11:00:00',1500.00,'Contado','Tarjeta','Confirmada','Pagada',NULL,NULL),(3,3,'2026-06-03 12:00:00',1200.00,'Contado','Efectivo','Confirmada','Pagada',NULL,NULL),(4,5,'2026-06-04 09:00:00',4500.00,'Crédito',NULL,'Confirmada','Pagada','2026-07-04',NULL),(5,6,'2026-06-05 13:00:00',6000.00,'Contado','Transferencia','Confirmada','Pagada',NULL,NULL),(6,7,'2026-06-06 10:30:00',1500.00,'Contado','Tarjeta','Confirmada','Pagada',NULL,NULL),(7,8,'2026-06-07 12:30:00',1200.00,'Contado','Transferencia','Confirmada','Pagada',NULL,NULL),(8,9,'2026-06-08 09:30:00',1200.00,'Contado','Efectivo','Confirmada','Pagada',NULL,NULL),(9,10,'2026-06-09 14:00:00',1500.00,'Crédito',NULL,'Confirmada','Pendiente','2026-07-09',NULL),(10,4,'2026-06-10 10:00:00',1200.00,'Contado','Transferencia','Confirmada','Pagada',NULL,NULL),(11,11,'2026-06-11 11:00:00',6000.00,'Contado','Transferencia','Confirmada','Pagada',NULL,NULL),(12,12,'2026-06-12 12:00:00',1500.00,'Contado','Tarjeta','Confirmada','Pagada',NULL,NULL),(13,13,'2026-06-13 13:00:00',4800.00,'Crédito',NULL,'Confirmada','Pagada','2026-07-13',NULL),(14,14,'2026-06-14 10:00:00',1200.00,'Contado','Efectivo','Confirmada','Pagada',NULL,NULL),(15,15,'2026-06-15 11:00:00',1500.00,'Contado','Transferencia','Confirmada','Pagada',NULL,NULL),(16,1,'2026-06-16 12:00:00',300.00,'Contado','Transferencia','Confirmada','Pagada',NULL,NULL),(17,5,'2026-06-17 13:00:00',900.00,'Contado','Tarjeta','Confirmada','Pagada',NULL,NULL),(18,6,'2026-06-18 10:30:00',1200.00,'Contado','Transferencia','Confirmada','Pagada',NULL,NULL),(19,11,'2026-06-19 11:30:00',1500.00,'Crédito',NULL,'Confirmada','Pagada','2026-07-19',NULL),(20,13,'2026-06-20 12:30:00',3000.00,'Contado','Transferencia','Confirmada','Pagada',NULL,NULL),(21,16,'2026-01-05 10:00:00',1200.00,'Contado','Transferencia','Confirmada','Pagada',NULL,NULL),(22,17,'2026-01-09 11:30:00',1620.00,'Contado','Tarjeta','Confirmada','Pagada',NULL,NULL),(23,18,'2026-01-14 12:15:00',2400.00,'Crédito','Efectivo','Confirmada','Pagada','2026-02-13',NULL),(24,19,'2026-01-20 09:40:00',760.00,'Contado','Transferencia','Confirmada','Pagada',NULL,NULL),(25,20,'2026-01-25 16:10:00',1500.00,'Contado','Tarjeta','Confirmada','Pagada',NULL,NULL),(26,21,'2026-01-29 13:20:00',1500.00,'Crédito','Otro','Confirmada','Pagada','2026-02-28','Venta a crédito con abono parcial.'),(27,22,'2026-02-03 10:25:00',1200.00,'Contado','Transferencia','Confirmada','Pagada',NULL,NULL),(28,23,'2026-02-08 11:10:00',1500.00,'Contado','Tarjeta','Confirmada','Pagada',NULL,NULL),(29,24,'2026-02-13 15:30:00',2520.00,'Crédito',NULL,'Confirmada','Pendiente','2026-03-15','Venta a crédito pendiente de pago.'),(30,25,'2026-02-18 09:15:00',300.00,'Contado','Transferencia','Confirmada','Pagada',NULL,NULL),(31,26,'2026-02-23 12:50:00',1580.00,'Contado','Tarjeta','Confirmada','Pagada',NULL,NULL),(32,27,'2026-02-27 17:05:00',1200.00,'Contado','Otro','Confirmada','Pagada',NULL,NULL),(33,28,'2026-03-04 10:40:00',1800.00,'Crédito','Transferencia','Confirmada','Pagada','2026-04-03',NULL),(34,29,'2026-03-08 11:20:00',1500.00,'Contado','Tarjeta','Confirmada','Pagada',NULL,NULL),(35,30,'2026-03-12 14:35:00',2400.00,'Crédito','Efectivo','Confirmada','Parcial','2026-04-11','Venta a crédito con abono parcial.'),(36,31,'2026-03-17 09:30:00',540.00,'Contado','Transferencia','Confirmada','Pagada',NULL,NULL),(37,32,'2026-03-22 10:55:00',1500.00,'Contado','Tarjeta','Confirmada','Pagada',NULL,NULL),(38,33,'2026-03-26 13:15:00',1360.00,'Contado','Otro','Confirmada','Pagada',NULL,NULL),(39,34,'2026-03-30 16:45:00',3000.00,'Crédito',NULL,'Confirmada','Pagada','2026-04-29','Venta a crédito pendiente de pago.'),(40,35,'2026-04-03 09:10:00',600.00,'Contado','Tarjeta','Confirmada','Pagada',NULL,NULL),(41,5,'2026-04-07 10:30:00',1200.00,'Contado','Efectivo','Confirmada','Pagada',NULL,NULL),(42,6,'2026-04-10 12:00:00',1500.00,'Contado',NULL,'Cancelada','Pendiente',NULL,'Venta cancelada antes de surtir el pedido.'),(43,11,'2026-04-14 11:45:00',2700.00,'Crédito','Tarjeta','Confirmada','Pagada','2026-05-14',NULL),(44,13,'2026-04-18 13:20:00',1620.00,'Contado','Otro','Confirmada','Pagada',NULL,NULL),(45,16,'2026-04-22 15:10:00',1200.00,'Crédito','Transferencia','Confirmada','Pagada','2026-05-22','Venta a crédito con abono parcial.'),(46,18,'2026-04-26 10:05:00',680.00,'Contado','Tarjeta','Confirmada','Pagada',NULL,NULL),(47,20,'2026-04-29 17:20:00',1500.00,'Contado','Efectivo','Confirmada','Pagada',NULL,NULL),(48,22,'2026-05-03 09:50:00',2400.00,'Contado','Transferencia','Confirmada','Pagada',NULL,NULL),(49,24,'2026-05-07 11:35:00',1320.00,'Contado','Tarjeta','Confirmada','Pagada',NULL,NULL),(50,26,'2026-05-11 14:10:00',1500.00,'Crédito',NULL,'Confirmada','Pagada','2026-06-10','Venta a crédito pendiente de pago.'),(51,28,'2026-05-15 10:25:00',460.00,'Contado','Transferencia','Confirmada','Pagada',NULL,NULL),(52,30,'2026-05-19 12:45:00',1200.00,'Contado','Tarjeta','Confirmada','Pagada',NULL,NULL),(53,32,'2026-05-23 16:00:00',1800.00,'Contado','Efectivo','Confirmada','Pagada',NULL,NULL),(54,34,'2026-05-27 13:30:00',2400.00,'Crédito','Transferencia','Confirmada','Pagada','2026-06-26',NULL),(55,35,'2026-06-21 10:15:00',600.00,'Contado','Tarjeta','Confirmada','Pagada',NULL,NULL),(56,11,'2026-06-22 11:40:00',1500.00,'Crédito','Otro','Confirmada','Parcial','2026-07-22','Venta a crédito con abono parcial.'),(57,13,'2026-06-23 09:35:00',1400.00,'Contado','Transferencia','Confirmada','Pagada',NULL,NULL),(58,17,'2026-06-24 15:20:00',1200.00,'Contado',NULL,'Cancelada','Pendiente',NULL,'Venta cancelada antes de surtir el pedido.'),(59,19,'2026-06-25 12:10:00',1500.00,'Crédito',NULL,'Confirmada','Pagada','2026-07-25','Venta a crédito pendiente de pago.'),(60,21,'2026-06-28 10:50:00',1200.00,'Contado',NULL,'Borrador','Pendiente',NULL,'Cotización pendiente de confirmación.'),(61,34,'2026-06-30 07:31:16',4500.00,'Contado','Efectivo','Confirmada','Pagada',NULL,NULL),(62,13,'2026-06-30 08:02:31',4800.00,'Contado','Tarjeta','Confirmada','Pagada',NULL,NULL),(63,28,'2026-06-30 08:17:50',900.00,'Contado','Tarjeta','Confirmada','Pagada',NULL,NULL),(64,25,'2026-06-30 19:45:02',480.00,'Contado','Efectivo','Confirmada','Pagada',NULL,NULL),(65,10,'2026-06-30 20:33:29',120.00,'Contado','Efectivo','Confirmada','Pagada',NULL,NULL);
/*!40000 ALTER TABLE `ventas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Temporary view structure for view `vw_resumen_caja`
--

DROP TABLE IF EXISTS `vw_resumen_caja`;
/*!50001 DROP VIEW IF EXISTS `vw_resumen_caja`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vw_resumen_caja` AS SELECT 
 1 AS `ingresos`,
 1 AS `egresos`,
 1 AS `saldo`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `vw_stock_bajo`
--

DROP TABLE IF EXISTS `vw_stock_bajo`;
/*!50001 DROP VIEW IF EXISTS `vw_stock_bajo`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vw_stock_bajo` AS SELECT 
 1 AS `id_producto`,
 1 AS `sku`,
 1 AS `nombre`,
 1 AS `categoria`,
 1 AS `stock_actual`,
 1 AS `stock_minimo`,
 1 AS `faltante`*/;
SET character_set_client = @saved_cs_client;

--
-- Temporary view structure for view `vw_ventas_saldos`
--

DROP TABLE IF EXISTS `vw_ventas_saldos`;
/*!50001 DROP VIEW IF EXISTS `vw_ventas_saldos`*/;
SET @saved_cs_client     = @@character_set_client;
/*!50503 SET character_set_client = utf8mb4 */;
/*!50001 CREATE VIEW `vw_ventas_saldos` AS SELECT 
 1 AS `id_venta`,
 1 AS `id_cliente`,
 1 AS `fecha_venta`,
 1 AS `total`,
 1 AS `total_pagado`,
 1 AS `saldo_pendiente`,
 1 AS `estado_pago`*/;
SET character_set_client = @saved_cs_client;

--
-- Final view structure for view `vw_resumen_caja`
--

/*!50001 DROP VIEW IF EXISTS `vw_resumen_caja`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_general_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vw_resumen_caja` AS select coalesce(sum(case when `movimientos_caja`.`tipo` = 'Ingreso' and `movimientos_caja`.`estado` = 'Confirmado' then `movimientos_caja`.`monto` else 0 end),0) AS `ingresos`,coalesce(sum(case when `movimientos_caja`.`tipo` = 'Egreso' and `movimientos_caja`.`estado` = 'Confirmado' then `movimientos_caja`.`monto` else 0 end),0) AS `egresos`,coalesce(sum(case when `movimientos_caja`.`tipo` = 'Ingreso' and `movimientos_caja`.`estado` = 'Confirmado' then `movimientos_caja`.`monto` when `movimientos_caja`.`tipo` = 'Egreso' and `movimientos_caja`.`estado` = 'Confirmado' then -`movimientos_caja`.`monto` else 0 end),0) AS `saldo` from `movimientos_caja` */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `vw_stock_bajo`
--

/*!50001 DROP VIEW IF EXISTS `vw_stock_bajo`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_general_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vw_stock_bajo` AS select `p`.`id_producto` AS `id_producto`,`p`.`sku` AS `sku`,`p`.`nombre` AS `nombre`,`p`.`categoria` AS `categoria`,`i`.`stock_actual` AS `stock_actual`,`p`.`stock_minimo` AS `stock_minimo`,`p`.`stock_minimo` - `i`.`stock_actual` AS `faltante` from (`productos` `p` join `inventario` `i` on(`i`.`id_producto` = `p`.`id_producto`)) where `p`.`estado` = 'Activo' and `i`.`stock_actual` <= `p`.`stock_minimo` */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `vw_ventas_saldos`
--

/*!50001 DROP VIEW IF EXISTS `vw_ventas_saldos`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_general_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`localhost` SQL SECURITY DEFINER */
/*!50001 VIEW `vw_ventas_saldos` AS select `v`.`id_venta` AS `id_venta`,`v`.`id_cliente` AS `id_cliente`,`v`.`fecha_venta` AS `fecha_venta`,`v`.`total` AS `total`,coalesce(sum(case when `p`.`estado` = 'Confirmado' then `p`.`monto` else 0 end),0) AS `total_pagado`,`v`.`total` - coalesce(sum(case when `p`.`estado` = 'Confirmado' then `p`.`monto` else 0 end),0) AS `saldo_pendiente`,`v`.`estado_pago` AS `estado_pago` from (`ventas` `v` left join `pagos` `p` on(`p`.`id_venta` = `v`.`id_venta`)) group by `v`.`id_venta`,`v`.`id_cliente`,`v`.`fecha_venta`,`v`.`total`,`v`.`estado_pago` */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-07-01 12:06:27
