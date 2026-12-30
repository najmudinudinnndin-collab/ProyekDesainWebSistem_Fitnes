-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 16, 2026 at 02:51 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `sistem_fitnes`
--

-- --------------------------------------------------------

--
-- Table structure for table `alat_fitnes`
--

CREATE TABLE `alat_fitnes` (
  `id_alat` varchar(10) NOT NULL,
  `nama_alat` varchar(10) DEFAULT NULL,
  `kondisi` varchar(10) DEFAULT NULL,
  `jumlah` varchar(10) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `alat_fitnes`
--

INSERT INTO `alat_fitnes` (`id_alat`, `nama_alat`, `kondisi`, `jumlah`) VALUES
('AL01', 'treadmill', 'baik', '5'),
('AL02', 'dumbbell', 'baik', '20'),
('AL03', 'barbel', 'baik', '6'),
('AL04', 'bench', 'baik', '4'),
('AL05', 'matras', 'baik', '15'),
('AL06', 'sepeda', 'rusak', '1');

-- --------------------------------------------------------

--
-- Table structure for table `anggota`
--

CREATE TABLE `anggota` (
  `id_anggota` varchar(10) NOT NULL,
  `nama` varchar(30) DEFAULT NULL,
  `jenis_kelamin` enum('L','P') DEFAULT NULL,
  `alamat` varchar(20) DEFAULT NULL,
  `no_telepon` varchar(15) DEFAULT NULL,
  `tanggal_daftar` varchar(10) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `anggota`
--

INSERT INTO `anggota` (`id_anggota`, `nama`, `jenis_kelamin`, `alamat`, `no_telepon`, `tanggal_daftar`) VALUES
('M01', 'Farel', 'L', 'Demak', '01234', '01/10/2026'),
('M02', 'Udin', 'L', 'Demak', '05432', '02/10/2026'),
('M03', 'Siti Aminah', 'P', 'Semarang', '081234567803', '05/10/2026'),
('M04', 'Budi Santoso', 'L', 'Demak', '081234567804', '12/10/2026'),
('M05', 'Dewi Lestari', 'P', 'Kudus', '081234567805', '20/10/2026'),
('M06', 'Rizky Pratama', 'L', 'Semarang', '081234567806', '03/11/2026'),
('M07', 'Nur Halimah', 'P', 'Demak', '081234567807', '15/11/2026'),
('M08', 'Agus Setiawan', 'L', 'Jepara', '081234567808', '28/11/2026'),
('M09', 'Putri Ayu', 'P', 'Semarang', '081234567809', '02/12/2026'),
('M10', 'Fajar Nugroho', 'L', 'Demak', '081234567810', '10/12/2026');

-- --------------------------------------------------------

--
-- Table structure for table `jadwal_latihan`
--

CREATE TABLE `jadwal_latihan` (
  `id_jadwal` varchar(10) NOT NULL,
  `tanggal` varchar(10) DEFAULT NULL,
  `jam_mulai` varchar(10) DEFAULT NULL,
  `jam_selesai` varchar(10) DEFAULT NULL,
  `jenis_latihan` varchar(20) DEFAULT NULL,
  `id_anggota` varchar(10) DEFAULT NULL,
  `id_pelatih` varchar(10) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `jadwal_latihan`
--

INSERT INTO `jadwal_latihan` (`id_jadwal`, `tanggal`, `jam_mulai`, `jam_selesai`, `jenis_latihan`, `id_anggota`, `id_pelatih`) VALUES
('J01', '02/10/2026', '09.00', '10.30', 'kardio', 'M01', 'PL01'),
('J02', '01/10/2026', '08.00', '09.30', 'angkat beban', 'M02', 'PL02'),
('J03', '21/12/2026', '16.00', '17.30', 'kardio', 'M04', 'PL01'),
('J04', '22/12/2026', '09.00', '10.30', 'angkat beban', 'M07', 'PL02'),
('J05', '26/12/2026', '08.00', '09.30', 'kardio', 'M08', 'PL01'),
('J06', '27/12/2026', '10.00', '11.30', 'angkat beban', 'M09', 'PL02'),
('J07', '28/12/2026', '16.00', '17.30', 'kardio', 'M10', 'PL01'),
('J08', '29/12/2026', '09.00', '10.30', 'angkat beban', 'M04', 'PL02');

-- --------------------------------------------------------

--
-- Table structure for table `paket`
--

CREATE TABLE `paket` (
  `id_paket` varchar(10) NOT NULL,
  `nama_paket` varchar(15) DEFAULT NULL,
  `durasi_bulan` varchar(10) DEFAULT NULL,
  `harga` varchar(10) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `paket`
--

INSERT INTO `paket` (`id_paket`, `nama_paket`, `durasi_bulan`, `harga`) VALUES
('Pk01', 'Bulanan', '1', '150.000'),
('Pk02', 'Tahunan', '12', '1.500.000');

-- --------------------------------------------------------

--
-- Table structure for table `pelatih`
--

CREATE TABLE `pelatih` (
  `id_pelatih` varchar(10) NOT NULL,
  `nama_pelatih` varchar(20) DEFAULT NULL,
  `no_telepon` varchar(15) DEFAULT NULL,
  `spesialisasi` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `pelatih`
--

INSERT INTO `pelatih` (`id_pelatih`, `nama_pelatih`, `no_telepon`, `spesialisasi`) VALUES
('PL01', 'Andi', '08213', 'kardio'),
('PL02', 'Maikel', '08223', 'angkat beban');

-- --------------------------------------------------------

--
-- Table structure for table `pembayaran`
--

CREATE TABLE `pembayaran` (
  `id_pembayaran` varchar(10) NOT NULL,
  `tanggal_bayar` varchar(10) DEFAULT NULL,
  `jumlah_bayar` varchar(10) DEFAULT NULL,
  `metode_bayar` varchar(10) DEFAULT NULL,
  `status_bayar` varchar(10) DEFAULT NULL,
  `id_pendaftaran` varchar(10) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `pembayaran`
--

INSERT INTO `pembayaran` (`id_pembayaran`, `tanggal_bayar`, `jumlah_bayar`, `metode_bayar`, `status_bayar`, `id_pendaftaran`) VALUES
('BY01', '02/10/2026', '150.000', 'transfer', 'lunas', 'RE-01'),
('BY02', '01/10/2026', '1.500.000', 'tunai', 'lunas', 'RE-03'),
('BY03', '01/10/2026', '150.000', 'tunai', 'lunas', 'RE-02'),
('BY04', '05/10/2026', '150.000', 'tunai', 'lunas', 'RE-04'),
('BY05', '12/10/2026', '1.500.000', 'transfer', 'lunas', 'RE-05'),
('BY06', '20/10/2026', '150.000', 'qris', 'lunas', 'RE-06'),
('BY07', '03/11/2026', '150.000', 'tunai', 'lunas', 'RE-07'),
('BY08', '15/11/2026', '1.500.000', 'transfer', 'lunas', 'RE-08'),
('BY09', '28/11/2026', '150.000', 'qris', 'lunas', 'RE-09'),
('BY10', NULL, '150.000', NULL, 'belum', 'RE-10'),
('BY11', '10/12/2026', '150.000', 'transfer', 'lunas', 'RE-11');

-- --------------------------------------------------------

--
-- Table structure for table `pendaftaran`
--

CREATE TABLE `pendaftaran` (
  `id_pendaftaran` varchar(10) NOT NULL,
  `tanggal_mulai` varchar(10) DEFAULT NULL,
  `tanggal_selesai` varchar(10) DEFAULT NULL,
  `status` varchar(10) DEFAULT NULL,
  `id_anggota` varchar(10) NOT NULL,
  `id_paket` varchar(10) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `pendaftaran`
--

INSERT INTO `pendaftaran` (`id_pendaftaran`, `tanggal_mulai`, `tanggal_selesai`, `status`, `id_anggota`, `id_paket`) VALUES
('RE-01', '02/10/2026', '02/11/2026', 'aktif', 'M01', 'Pk01'),
('RE-02', '01/10/2026', '01/11/2026', 'aktif', 'M02', 'Pk01'),
('RE-03', '03/10/2026', '03/10/2027', 'aktif', 'M02', 'Pk02'),
('RE-04', '05/10/2026', '05/11/2026', 'selesai', 'M03', 'Pk01'),
('RE-05', '12/10/2026', '12/10/2027', 'aktif', 'M04', 'Pk02'),
('RE-06', '20/10/2026', '20/11/2026', 'selesai', 'M05', 'Pk01'),
('RE-07', '03/11/2026', '03/12/2026', 'selesai', 'M06', 'Pk01'),
('RE-08', '15/11/2026', '15/11/2027', 'aktif', 'M07', 'Pk02'),
('RE-09', '28/11/2026', '28/12/2026', 'aktif', 'M08', 'Pk01'),
('RE-10', '02/12/2026', '02/01/2027', 'aktif', 'M09', 'Pk01'),
('RE-11', '10/12/2026', '10/01/2027', 'aktif', 'M10', 'Pk01');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `alat_fitnes`
--
ALTER TABLE `alat_fitnes`
  ADD PRIMARY KEY (`id_alat`);

--
-- Indexes for table `anggota`
--
ALTER TABLE `anggota`
  ADD PRIMARY KEY (`id_anggota`);

--
-- Indexes for table `jadwal_latihan`
--
ALTER TABLE `jadwal_latihan`
  ADD PRIMARY KEY (`id_jadwal`),
  ADD KEY `id_anggota` (`id_anggota`),
  ADD KEY `id_pelatih` (`id_pelatih`);

--
-- Indexes for table `paket`
--
ALTER TABLE `paket`
  ADD PRIMARY KEY (`id_paket`);

--
-- Indexes for table `pelatih`
--
ALTER TABLE `pelatih`
  ADD PRIMARY KEY (`id_pelatih`);

--
-- Indexes for table `pembayaran`
--
ALTER TABLE `pembayaran`
  ADD PRIMARY KEY (`id_pembayaran`),
  ADD KEY `id_pendaftaran` (`id_pendaftaran`);

--
-- Indexes for table `pendaftaran`
--
ALTER TABLE `pendaftaran`
  ADD PRIMARY KEY (`id_pendaftaran`),
  ADD KEY `id_anggota` (`id_anggota`),
  ADD KEY `id_paket` (`id_paket`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `jadwal_latihan`
--
ALTER TABLE `jadwal_latihan`
  ADD CONSTRAINT `jadwal_latihan_ibfk_1` FOREIGN KEY (`id_anggota`) REFERENCES `anggota` (`id_anggota`),
  ADD CONSTRAINT `jadwal_latihan_ibfk_2` FOREIGN KEY (`id_pelatih`) REFERENCES `pelatih` (`id_pelatih`);

--
-- Constraints for table `pembayaran`
--
ALTER TABLE `pembayaran`
  ADD CONSTRAINT `pembayaran_ibfk_1` FOREIGN KEY (`id_pendaftaran`) REFERENCES `pendaftaran` (`id_pendaftaran`);

--
-- Constraints for table `pendaftaran`
--
ALTER TABLE `pendaftaran`
  ADD CONSTRAINT `pendaftaran_ibfk_1` FOREIGN KEY (`id_anggota`) REFERENCES `anggota` (`id_anggota`),
  ADD CONSTRAINT `pendaftaran_ibfk_2` FOREIGN KEY (`id_paket`) REFERENCES `paket` (`id_paket`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
