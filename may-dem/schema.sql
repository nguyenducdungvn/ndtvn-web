-- Bộ đếm lượt xem ndtvn.com. Không lưu IP, không cookie.
CREATE TABLE IF NOT EXISTS ndtvn_luot_trang (duong_dan TEXT PRIMARY KEY, so INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS ndtvn_luot_ngay (ngay TEXT PRIMARY KEY, so INTEGER NOT NULL DEFAULT 0, khach INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS ndtvn_dang_xem (phien TEXT PRIMARY KEY, luc INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS ndtvn_khach_ngay (ngay TEXT NOT NULL, phien TEXT NOT NULL, PRIMARY KEY (ngay, phien));
