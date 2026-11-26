CREATE TABLE IF NOT EXISTS cars (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  price REAL NOT NULL,
  specs TEXT NOT NULL,
  color TEXT NOT NULL,
  tint TEXT NOT NULL,
  tag TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sell_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  make TEXT NOT NULL,
  year TEXT NOT NULL,
  km TEXT NOT NULL,
  phone TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO cars (id, name, brand, price, specs, color, tint, tag) VALUES
  (1, 'Maruti Suzuki Swift VXi', 'Maruti Suzuki', 5.25, '2019 · 38,000 km · Petrol · Manual · 1st owner', '#D93A1F', '#FDE3DD', 'Hatchback'),
  (2, 'Hyundai Creta SX', 'Hyundai', 9.4, '2018 · 62,000 km · Diesel · Automatic · 1st owner', '#2E5AAC', '#DCE6F7', 'SUV'),
  (3, 'Honda City ZX', 'Honda', 6.9, '2017 · 54,000 km · Petrol · Manual · 2nd owner', '#6B7280', '#E4E7EC', 'Sedan'),
  (4, 'Tata Nexon XZ+', 'Tata', 8.1, '2020 · 29,000 km · Petrol · Manual · 1st owner', '#1F8A70', '#D8F0E8', 'Compact SUV'),
  (5, 'Mahindra XUV500 W8', 'Mahindra', 7.2, '2016 · 81,000 km · Diesel · Manual · 2nd owner', '#0E1726', '#DDE1E8', 'SUV'),
  (6, 'Toyota Innova Crysta', 'Toyota', 16.5, '2018 · 72,000 km · Diesel · Manual · 1st owner', '#B9852A', '#F6E9CC', 'MPV');
