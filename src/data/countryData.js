// Comprehensive country data for fuel delivery app
import { extendedCountryData } from './extendedCountryData';

export const countryData = {
  // Indonesia
  ID: {
    name: 'Indonesia',
    currency: 'IDR',
    currencySymbol: 'Rp',
    language: 'id',
    fuelTypes: ['Premium', 'Pertalite', 'Pertamax', 'Pertamax Turbo', 'Dexlite', 'Dex'],
    vehicleBrands: ['Toyota', 'Honda', 'Suzuki', 'Daihatsu', 'Mitsubishi', 'Nissan', 'Hyundai', 'KIA', 'Mazda', 'Isuzu'],
    vehicleModels: {
      'Toyota': ['Avanza', 'Innova', 'Fortuner', 'Camry', 'Corolla', 'Yaris', 'Rush', 'Alphard'],
      'Honda': ['Jazz', 'City', 'Civic', 'CR-V', 'HR-V', 'BR-V', 'Mobilio', 'Brio'],
      'Suzuki': ['Ertiga', 'XL7', 'Swift', 'Baleno', 'Jimny', 'Carry', 'APV'],
      'Daihatsu': ['Terios', 'Xenia', 'Sigra', 'Ayla', 'Gran Max'],
      'Mitsubishi': ['Xpander', 'Pajero', 'Triton', 'Outlander', 'Mirage'],
      'Nissan': ['Livina', 'X-Trail', 'Navara', 'Teana', 'March'],
      'Hyundai': ['Creta', 'Tucson', 'Santa Fe', 'Elantra', 'i10'],
      'KIA': ['Seltos', 'Sportage', 'Sorento', 'Picanto', 'Rio'],
      'Mazda': ['CX-5', 'CX-3', 'Mazda2', 'Mazda3', 'BT-50'],
      'Isuzu': ['D-Max', 'MU-X', 'Panther', 'Traga']
    },
    snacks: ['Keripik Singkong', 'Keripik Kentang', 'Biskuit', 'Cokelat', 'Permen', 'Minuman Ringan', 'Air Mineral', 'Kopi', 'Teh', 'Susu'],
    fuelStations: ['Pertamina', 'Shell', 'BP', 'Total', 'Vivo', 'Petronas', 'ExxonMobil'],
    commonNames: ['Budi', 'Sari', 'Ahmad', 'Dewi', 'Rudi', 'Siti', 'Agus', 'Rina']
  },

  // Malaysia
  MY: {
    name: 'Malaysia',
    currency: 'MYR',
    currencySymbol: 'RM',
    language: 'ms',
    fuelTypes: ['RON 95', 'RON 97', 'Diesel', 'Euro 5 Diesel'],
    vehicleBrands: ['Perodua', 'Proton', 'Toyota', 'Honda', 'Nissan', 'Mitsubishi', 'Hyundai', 'KIA'],
    vehicleModels: {
      'Perodua': ['Myvi', 'Axia', 'Bezza', 'Alza', 'Aruz'],
      'Proton': ['Saga', 'Persona', 'Iriz', 'Exora', 'X70'],
      'Toyota': ['Vios', 'Camry', 'Hilux', 'Fortuner', 'Alphard'],
      'Honda': ['City', 'Civic', 'CR-V', 'HR-V', 'Jazz'],
      'Nissan': ['Almera', 'X-Trail', 'Navara', 'Teana'],
      'Mitsubishi': ['Triton', 'Outlander', 'ASX', 'Mirage'],
      'Hyundai': ['Elantra', 'Tucson', 'Santa Fe', 'i10'],
      'KIA': ['Rio', 'Cerato', 'Sportage', 'Sorento']
    },
    snacks: ['Keropok', 'Kuih', 'Biskut', 'Coklat', 'Gula-gula', 'Minuman', 'Air', 'Kopi', 'Teh', 'Susu'],
    fuelStations: ['Petronas', 'Shell', 'Caltex', 'BHP', 'Petron'],
    commonNames: ['Ahmad', 'Siti', 'Muhammad', 'Fatimah', 'Ali', 'Aishah', 'Hassan', 'Zainab']
  },

  // Thailand
  TH: {
    name: 'Thailand',
    currency: 'THB',
    currencySymbol: '฿',
    language: 'th',
    fuelTypes: ['Gasohol 91', 'Gasohol 95', 'Gasohol E20', 'Diesel', 'B20'],
    vehicleBrands: ['Toyota', 'Honda', 'Isuzu', 'Mitsubishi', 'Nissan', 'Mazda', 'Suzuki', 'Hyundai'],
    vehicleModels: {
      'Toyota': ['Vios', 'Yaris', 'Camry', 'Fortuner', 'Hilux'],
      'Honda': ['City', 'Civic', 'CR-V', 'HR-V', 'Jazz'],
      'Isuzu': ['D-Max', 'MU-X', 'Hi-Lander'],
      'Mitsubishi': ['Triton', 'Pajero Sport', 'Attrage'],
      'Nissan': ['Almera', 'X-Trail', 'Navara', 'Teana'],
      'Mazda': ['Mazda2', 'Mazda3', 'CX-3', 'CX-5'],
      'Suzuki': ['Swift', 'Ciaz', 'Ertiga'],
      'Hyundai': ['Accent', 'Elantra', 'Tucson']
    },
    snacks: ['ขนมขบเคี้ยว', 'บิสกิต', 'ช็อกโกแลต', 'ลูกอม', 'เครื่องดื่ม', 'น้ำ', 'กาแฟ', 'ชา', 'นม'],
    fuelStations: ['PTT', 'Shell', 'Caltex', 'Bangchak', 'PT'],
    commonNames: ['สมชาย', 'สมหญิง', 'วิชัย', 'วิไล', 'ประเสริฐ', 'ประไพ']
  },

  // Singapore
  SG: {
    name: 'Singapore',
    currency: 'SGD',
    currencySymbol: 'S$',
    language: 'en',
    fuelTypes: ['RON 92', 'RON 95', 'RON 98', 'Diesel'],
    vehicleBrands: ['Toyota', 'Honda', 'BMW', 'Mercedes-Benz', 'Audi', 'Volkswagen', 'Hyundai', 'KIA'],
    vehicleModels: {
      'Toyota': ['Camry', 'Prius', 'Alphard', 'Vellfire'],
      'Honda': ['Civic', 'CR-V', 'Accord', 'Jazz'],
      'BMW': ['3 Series', '5 Series', 'X3', 'X5'],
      'Mercedes-Benz': ['C-Class', 'E-Class', 'GLC', 'GLE'],
      'Audi': ['A3', 'A4', 'A6', 'Q3', 'Q5'],
      'Volkswagen': ['Golf', 'Passat', 'Tiguan', 'Touran'],
      'Hyundai': ['Elantra', 'Tucson', 'Santa Fe'],
      'KIA': ['Cerato', 'Sportage', 'Sorento']
    },
    snacks: ['Crackers', 'Biscuits', 'Chocolate', 'Candy', 'Drinks', 'Water', 'Coffee', 'Tea', 'Milk'],
    fuelStations: ['Shell', 'Esso', 'Caltex', 'SPC', 'Sinopec'],
    commonNames: ['John', 'Mary', 'David', 'Sarah', 'Michael', 'Lisa', 'James', 'Jennifer']
  },

  // Philippines
  PH: {
    name: 'Philippines',
    currency: 'PHP',
    currencySymbol: '₱',
    language: 'en',
    fuelTypes: ['Unleaded', 'Premium', 'Diesel', 'Bio-diesel'],
    vehicleBrands: ['Toyota', 'Honda', 'Mitsubishi', 'Nissan', 'Hyundai', 'KIA', 'Suzuki', 'Isuzu'],
    vehicleModels: {
      'Toyota': ['Vios', 'Camry', 'Fortuner', 'Hilux', 'Innova'],
      'Honda': ['City', 'Civic', 'CR-V', 'HR-V', 'Jazz'],
      'Mitsubishi': ['Mirage', 'Lancer', 'Montero Sport', 'Strada'],
      'Nissan': ['Almera', 'Sentra', 'Navara', 'Terra'],
      'Hyundai': ['Accent', 'Elantra', 'Tucson', 'Santa Fe'],
      'KIA': ['Rio', 'Cerato', 'Sportage', 'Sorento'],
      'Suzuki': ['Swift', 'Ciaz', 'Ertiga', 'Vitara'],
      'Isuzu': ['D-Max', 'MU-X', 'Crosswind']
    },
    snacks: ['Crackers', 'Biscuits', 'Chocolate', 'Candy', 'Soft Drinks', 'Water', 'Coffee', 'Tea', 'Milk'],
    fuelStations: ['Shell', 'Petron', 'Caltex', 'Total', 'Unioil'],
    commonNames: ['Juan', 'Maria', 'Jose', 'Ana', 'Pedro', 'Carmen', 'Antonio', 'Rosa']
  },

  // Vietnam
  VN: {
    name: 'Vietnam',
    currency: 'VND',
    currencySymbol: '₫',
    language: 'vi',
    fuelTypes: ['Xăng A92', 'Xăng A95', 'Dầu Diesel', 'E5'],
    vehicleBrands: ['Toyota', 'Honda', 'Hyundai', 'KIA', 'Mazda', 'Mitsubishi', 'Nissan', 'Suzuki'],
    vehicleModels: {
      'Toyota': ['Vios', 'Camry', 'Fortuner', 'Hilux', 'Innova'],
      'Honda': ['City', 'Civic', 'CR-V', 'HR-V', 'Jazz'],
      'Hyundai': ['Accent', 'Elantra', 'Tucson', 'Santa Fe'],
      'KIA': ['Rio', 'Cerato', 'Sportage', 'Sorento'],
      'Mazda': ['Mazda2', 'Mazda3', 'CX-3', 'CX-5'],
      'Mitsubishi': ['Mirage', 'Outlander', 'Triton'],
      'Nissan': ['Almera', 'X-Trail', 'Navara'],
      'Suzuki': ['Swift', 'Ciaz', 'Ertiga']
    },
    snacks: ['Bánh kẹo', 'Bánh quy', 'Sô cô la', 'Kẹo', 'Nước uống', 'Nước', 'Cà phê', 'Trà', 'Sữa'],
    fuelStations: ['Petrolimex', 'Shell', 'Total', 'Caltex', 'PV Oil'],
    commonNames: ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Phan', 'Vũ', 'Võ']
  },

  // India
  IN: {
    name: 'India',
    currency: 'INR',
    currencySymbol: '₹',
    language: 'hi',
    fuelTypes: ['Petrol', 'Diesel', 'CNG', 'LPG'],
    vehicleBrands: ['Maruti Suzuki', 'Hyundai', 'Tata', 'Mahindra', 'Honda', 'Toyota', 'KIA', 'MG'],
    vehicleModels: {
      'Maruti Suzuki': ['Swift', 'Baleno', 'Dzire', 'Ertiga', 'Vitara Brezza'],
      'Hyundai': ['i20', 'Verna', 'Creta', 'Venue', 'Elantra'],
      'Tata': ['Nexon', 'Harrier', 'Safari', 'Tiago', 'Tigor'],
      'Mahindra': ['XUV300', 'XUV500', 'Scorpio', 'Bolero', 'Thar'],
      'Honda': ['City', 'Amaze', 'WR-V', 'CR-V'],
      'Toyota': ['Innova', 'Fortuner', 'Camry', 'Glanza'],
      'KIA': ['Seltos', 'Sonet', 'Carnival'],
      'MG': ['Hector', 'Gloster', 'Astor']
    },
    snacks: ['Namkeen', 'Biscuits', 'Chocolate', 'Candy', 'Soft Drinks', 'Water', 'Tea', 'Coffee', 'Milk'],
    fuelStations: ['Indian Oil', 'HP', 'BPCL', 'Shell', 'Reliance'],
    commonNames: ['Raj', 'Priya', 'Amit', 'Sunita', 'Vikram', 'Kavita', 'Rahul', 'Pooja']
  },

  // China
  CN: {
    name: 'China',
    currency: 'CNY',
    currencySymbol: '¥',
    language: 'zh',
    fuelTypes: ['汽油92', '汽油95', '汽油98', '柴油'],
    vehicleBrands: ['BYD', 'Geely', 'Great Wall', 'Chery', 'JAC', 'Toyota', 'Honda', 'Volkswagen'],
    vehicleModels: {
      'BYD': ['Qin', 'Tang', 'Song', 'Yuan', 'Han'],
      'Geely': ['Emgrand', 'Boyue', 'Xingyue', 'Binrui'],
      'Great Wall': ['Haval H6', 'Haval H9', 'Wey VV7', 'Ora R1'],
      'Chery': ['Tiggo', 'Arrizo', 'Exeed', 'QQ'],
      'JAC': ['S3', 'S4', 'S7', 'iEV'],
      'Toyota': ['Camry', 'Corolla', 'RAV4', 'Highlander'],
      'Honda': ['Civic', 'Accord', 'CR-V', 'XR-V'],
      'Volkswagen': ['Lavida', 'Sagitar', 'Tiguan', 'Passat']
    },
    snacks: ['零食', '饼干', '巧克力', '糖果', '饮料', '水', '咖啡', '茶', '牛奶'],
    fuelStations: ['中石化', '中石油', '壳牌', '道达尔', 'BP'],
    commonNames: ['王', '李', '张', '刘', '陈', '杨', '赵', '黄']
  },

  // Japan
  JP: {
    name: 'Japan',
    currency: 'JPY',
    currencySymbol: '¥',
    language: 'ja',
    fuelTypes: ['レギュラー', 'ハイオク', '軽油', 'ハイブリッド'],
    vehicleBrands: ['Toyota', 'Honda', 'Nissan', 'Mazda', 'Subaru', 'Mitsubishi', 'Suzuki', 'Daihatsu'],
    vehicleModels: {
      'Toyota': ['Prius', 'Camry', 'RAV4', 'Highlander', 'Corolla'],
      'Honda': ['Civic', 'Accord', 'CR-V', 'Fit', 'Insight'],
      'Nissan': ['Leaf', 'Altima', 'Rogue', 'Sentra', 'Versa'],
      'Mazda': ['Mazda3', 'Mazda6', 'CX-5', 'CX-9', 'MX-5'],
      'Subaru': ['Impreza', 'Legacy', 'Outback', 'Forester', 'WRX'],
      'Mitsubishi': ['Outlander', 'Eclipse Cross', 'Mirage', 'Lancer'],
      'Suzuki': ['Swift', 'Baleno', 'Vitara', 'Jimny'],
      'Daihatsu': ['Mira', 'Terios', 'Move', 'Tanto']
    },
    snacks: ['お菓子', 'ビスケット', 'チョコレート', 'キャンディ', '飲み物', '水', 'コーヒー', 'お茶', '牛乳'],
    fuelStations: ['ENEOS', '出光', 'コスモ', 'シェル', 'エッソ'],
    commonNames: ['田中', '佐藤', '鈴木', '高橋', '渡辺', '伊藤', '山本', '中村']
  },

  // South Korea
  KR: {
    name: 'South Korea',
    currency: 'KRW',
    currencySymbol: '₩',
    language: 'ko',
    fuelTypes: ['휘발유', '고급휘발유', '경유', 'LPG'],
    vehicleBrands: ['Hyundai', 'KIA', 'Genesis', 'SsangYong', 'Renault Samsung'],
    vehicleModels: {
      'Hyundai': ['Elantra', 'Sonata', 'Tucson', 'Santa Fe', 'Palisade'],
      'KIA': ['K3', 'K5', 'Sportage', 'Sorento', 'Telluride'],
      'Genesis': ['G70', 'G80', 'G90', 'GV70', 'GV80'],
      'SsangYong': ['Tivoli', 'Korando', 'Rexton', 'Musso'],
      'Renault Samsung': ['QM3', 'QM5', 'SM3', 'SM5']
    },
    snacks: ['과자', '비스킷', '초콜릿', '사탕', '음료', '물', '커피', '차', '우유'],
    fuelStations: ['SK에너지', 'GS칼텍스', 'S-Oil', '현대오일뱅크'],
    commonNames: ['김', '이', '박', '최', '정', '강', '조', '윤']
  },

  // Australia
  AU: {
    name: 'Australia',
    currency: 'AUD',
    currencySymbol: 'A$',
    language: 'en',
    fuelTypes: ['Unleaded 91', 'Unleaded 95', 'Unleaded 98', 'Diesel', 'E10'],
    vehicleBrands: ['Toyota', 'Holden', 'Ford', 'Mazda', 'Hyundai', 'KIA', 'Nissan', 'Honda'],
    vehicleModels: {
      'Toyota': ['Camry', 'Corolla', 'RAV4', 'Kluger', 'Hilux'],
      'Holden': ['Commodore', 'Astra', 'Trax', 'Equinox'],
      'Ford': ['Ranger', 'Everest', 'Focus', 'Fiesta'],
      'Mazda': ['Mazda3', 'Mazda6', 'CX-5', 'CX-9', 'BT-50'],
      'Hyundai': ['i30', 'Elantra', 'Tucson', 'Santa Fe'],
      'KIA': ['Cerato', 'Sportage', 'Sorento', 'Stinger'],
      'Nissan': ['Navara', 'X-Trail', 'Qashqai', 'Leaf'],
      'Honda': ['Civic', 'Accord', 'CR-V', 'HR-V']
    },
    snacks: ['Crackers', 'Biscuits', 'Chocolate', 'Lollies', 'Soft Drinks', 'Water', 'Coffee', 'Tea', 'Milk'],
    fuelStations: ['Shell', 'BP', 'Caltex', '7-Eleven', 'United'],
    commonNames: ['James', 'Sarah', 'Michael', 'Emma', 'David', 'Jessica', 'Christopher', 'Ashley']
  },

  // United States
  US: {
    name: 'United States',
    currency: 'USD',
    currencySymbol: '$',
    language: 'en',
    fuelTypes: ['Regular', 'Mid-Grade', 'Premium', 'Diesel', 'E85'],
    vehicleBrands: ['Ford', 'Chevrolet', 'Toyota', 'Honda', 'Nissan', 'Hyundai', 'KIA', 'Mazda'],
    vehicleModels: {
      'Ford': ['F-150', 'Explorer', 'Escape', 'Mustang', 'Focus'],
      'Chevrolet': ['Silverado', 'Equinox', 'Malibu', 'Camaro', 'Cruze'],
      'Toyota': ['Camry', 'Corolla', 'RAV4', 'Highlander', 'Tacoma'],
      'Honda': ['Civic', 'Accord', 'CR-V', 'Pilot', 'Fit'],
      'Nissan': ['Altima', 'Sentra', 'Rogue', 'Pathfinder', 'Frontier'],
      'Hyundai': ['Elantra', 'Sonata', 'Tucson', 'Santa Fe'],
      'KIA': ['Forte', 'Optima', 'Sportage', 'Sorento'],
      'Mazda': ['Mazda3', 'Mazda6', 'CX-5', 'CX-9']
    },
    snacks: ['Crackers', 'Chips', 'Chocolate', 'Candy', 'Soft Drinks', 'Water', 'Coffee', 'Tea', 'Milk'],
    fuelStations: ['Shell', 'Exxon', 'Mobil', 'BP', 'Chevron', '7-Eleven'],
    commonNames: ['John', 'Mary', 'James', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda']
  },

  // United Kingdom
  GB: {
    name: 'United Kingdom',
    currency: 'GBP',
    currencySymbol: '£',
    language: 'en',
    fuelTypes: ['Unleaded', 'Super Unleaded', 'Diesel', 'E10'],
    vehicleBrands: ['Ford', 'Vauxhall', 'Volkswagen', 'BMW', 'Mercedes-Benz', 'Audi', 'Nissan', 'Toyota'],
    vehicleModels: {
      'Ford': ['Focus', 'Fiesta', 'Kuga', 'Mondeo', 'Mustang'],
      'Vauxhall': ['Corsa', 'Astra', 'Insignia', 'Crossland'],
      'Volkswagen': ['Golf', 'Polo', 'Tiguan', 'Passat'],
      'BMW': ['3 Series', '5 Series', 'X3', 'X5'],
      'Mercedes-Benz': ['C-Class', 'E-Class', 'GLC', 'GLE'],
      'Audi': ['A3', 'A4', 'A6', 'Q3', 'Q5'],
      'Nissan': ['Qashqai', 'Juke', 'Leaf', 'Navara'],
      'Toyota': ['Yaris', 'Corolla', 'RAV4', 'Prius']
    },
    snacks: ['Crisps', 'Biscuits', 'Chocolate', 'Sweets', 'Soft Drinks', 'Water', 'Coffee', 'Tea', 'Milk'],
    fuelStations: ['Shell', 'BP', 'Esso', 'Tesco', 'Sainsbury\'s'],
    commonNames: ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda']
  },

  // Germany
  DE: {
    name: 'Germany',
    currency: 'EUR',
    currencySymbol: '€',
    language: 'de',
    fuelTypes: ['Super', 'Super Plus', 'Diesel', 'E10'],
    vehicleBrands: ['Volkswagen', 'BMW', 'Mercedes-Benz', 'Audi', 'Opel', 'Ford', 'Hyundai', 'KIA'],
    vehicleModels: {
      'Volkswagen': ['Golf', 'Polo', 'Tiguan', 'Passat', 'Touareg'],
      'BMW': ['3 Series', '5 Series', 'X3', 'X5', 'i3'],
      'Mercedes-Benz': ['C-Class', 'E-Class', 'GLC', 'GLE', 'A-Class'],
      'Audi': ['A3', 'A4', 'A6', 'Q3', 'Q5'],
      'Opel': ['Corsa', 'Astra', 'Insignia', 'Crossland'],
      'Ford': ['Focus', 'Fiesta', 'Kuga', 'Mondeo'],
      'Hyundai': ['i30', 'Elantra', 'Tucson', 'Santa Fe'],
      'KIA': ['Ceed', 'Sportage', 'Sorento', 'Stinger']
    },
    snacks: ['Chips', 'Kekse', 'Schokolade', 'Süßigkeiten', 'Getränke', 'Wasser', 'Kaffee', 'Tee', 'Milch'],
    fuelStations: ['Shell', 'Aral', 'Total', 'Esso', 'Jet'],
    commonNames: ['Hans', 'Anna', 'Peter', 'Maria', 'Klaus', 'Elisabeth', 'Wolfgang', 'Ursula']
  },

  // France
  FR: {
    name: 'France',
    currency: 'EUR',
    currencySymbol: '€',
    language: 'fr',
    fuelTypes: ['Essence', 'Super', 'Diesel', 'E10'],
    vehicleBrands: ['Renault', 'Peugeot', 'Citroën', 'Volkswagen', 'BMW', 'Mercedes-Benz', 'Audi', 'Ford'],
    vehicleModels: {
      'Renault': ['Clio', 'Megane', 'Kadjar', 'Koleos', 'Zoe'],
      'Peugeot': ['208', '308', '3008', '5008', 'e-208'],
      'Citroën': ['C3', 'C4', 'C5 Aircross', 'Berlingo'],
      'Volkswagen': ['Golf', 'Polo', 'Tiguan', 'Passat'],
      'BMW': ['3 Series', '5 Series', 'X3', 'X5'],
      'Mercedes-Benz': ['C-Class', 'E-Class', 'GLC', 'GLE'],
      'Audi': ['A3', 'A4', 'A6', 'Q3', 'Q5'],
      'Ford': ['Focus', 'Fiesta', 'Kuga', 'Mondeo']
    },
    snacks: ['Chips', 'Biscuits', 'Chocolat', 'Bonbons', 'Boissons', 'Eau', 'Café', 'Thé', 'Lait'],
    fuelStations: ['Total', 'Shell', 'Esso', 'BP', 'Leclerc'],
    commonNames: ['Pierre', 'Marie', 'Jean', 'Nathalie', 'Philippe', 'Isabelle', 'Alain', 'Sylvie']
  },

  // Brazil
  BR: {
    name: 'Brazil',
    currency: 'BRL',
    currencySymbol: 'R$',
    language: 'pt',
    fuelTypes: ['Gasolina Comum', 'Gasolina Aditivada', 'Etanol', 'Diesel'],
    vehicleBrands: ['Volkswagen', 'Fiat', 'Chevrolet', 'Ford', 'Toyota', 'Honda', 'Hyundai', 'Nissan'],
    vehicleModels: {
      'Volkswagen': ['Golf', 'Polo', 'Tiguan', 'Passat', 'Amarok'],
      'Fiat': ['Uno', 'Palio', 'Strada', 'Toro', 'Argo'],
      'Chevrolet': ['Onix', 'Prisma', 'Cruze', 'S10', 'Tracker'],
      'Ford': ['Ka', 'Fiesta', 'Focus', 'Ranger', 'EcoSport'],
      'Toyota': ['Corolla', 'Etios', 'Hilux', 'SW4'],
      'Honda': ['Civic', 'Fit', 'HR-V', 'CR-V'],
      'Hyundai': ['HB20', 'HB20S', 'Creta', 'Tucson'],
      'Nissan': ['March', 'Versa', 'Kicks', 'Frontier']
    },
    snacks: ['Salgadinhos', 'Biscoitos', 'Chocolate', 'Doces', 'Refrigerantes', 'Água', 'Café', 'Chá', 'Leite'],
    fuelStations: ['Petrobras', 'Shell', 'Ipiranga', 'BR', 'Vibra'],
    commonNames: ['João', 'Maria', 'José', 'Ana', 'Antônio', 'Francisca', 'Francisco', 'Adriana']
  },

  // Mexico
  MX: {
    name: 'Mexico',
    currency: 'MXN',
    currencySymbol: '$',
    language: 'es',
    fuelTypes: ['Magna', 'Premium', 'Diesel', 'Gas LP'],
    vehicleBrands: ['Nissan', 'General Motors', 'Volkswagen', 'Toyota', 'Honda', 'Hyundai', 'KIA', 'Mazda'],
    vehicleModels: {
      'Nissan': ['Versa', 'Sentra', 'Altima', 'Kicks', 'NP300'],
      'General Motors': ['Aveo', 'Cruze', 'Equinox', 'Silverado'],
      'Volkswagen': ['Jetta', 'Golf', 'Tiguan', 'Passat'],
      'Toyota': ['Yaris', 'Corolla', 'RAV4', 'Hilux'],
      'Honda': ['Fit', 'Civic', 'CR-V', 'HR-V'],
      'Hyundai': ['Accent', 'Elantra', 'Tucson', 'Santa Fe'],
      'KIA': ['Rio', 'Forte', 'Sportage', 'Sorento'],
      'Mazda': ['Mazda2', 'Mazda3', 'CX-3', 'CX-5']
    },
    snacks: ['Botanas', 'Galletas', 'Chocolate', 'Dulces', 'Refrescos', 'Agua', 'Café', 'Té', 'Leche'],
    fuelStations: ['Pemex', 'Shell', 'BP', 'Total', 'Gulf'],
    commonNames: ['José', 'María', 'Juan', 'Guadalupe', 'Antonio', 'Juana', 'Francisco', 'Ana']
  },

  // Canada
  CA: {
    name: 'Canada',
    currency: 'CAD',
    currencySymbol: 'C$',
    language: 'en',
    fuelTypes: ['Regular', 'Mid-Grade', 'Premium', 'Diesel'],
    vehicleBrands: ['Ford', 'Chevrolet', 'Toyota', 'Honda', 'Nissan', 'Hyundai', 'KIA', 'Mazda'],
    vehicleModels: {
      'Ford': ['F-150', 'Explorer', 'Escape', 'Mustang', 'Focus'],
      'Chevrolet': ['Silverado', 'Equinox', 'Malibu', 'Camaro'],
      'Toyota': ['Camry', 'Corolla', 'RAV4', 'Highlander'],
      'Honda': ['Civic', 'Accord', 'CR-V', 'Pilot'],
      'Nissan': ['Altima', 'Sentra', 'Rogue', 'Pathfinder'],
      'Hyundai': ['Elantra', 'Sonata', 'Tucson', 'Santa Fe'],
      'KIA': ['Forte', 'Optima', 'Sportage', 'Sorento'],
      'Mazda': ['Mazda3', 'Mazda6', 'CX-5', 'CX-9']
    },
    snacks: ['Crackers', 'Chips', 'Chocolate', 'Candy', 'Soft Drinks', 'Water', 'Coffee', 'Tea', 'Milk'],
    fuelStations: ['Shell', 'Esso', 'Petro-Canada', 'Chevron', '7-Eleven'],
    commonNames: ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda']
  },

  // Extended countries
  ...extendedCountryData
};

// Default fallback data
export const defaultCountryData = countryData.ID;