# Dokumentasi Lengkap Backend Motoriz CRM

## 🚀 Quick Start

```bash
# Clone dan setup
git clone https://github.com/Motoriz-Team/Motoriz-Backend.git
cd Motoriz-Backend
npm install

# Setup database
mysql -u root -p -e "CREATE DATABASE motoriz_crm;"

# Setup environment
cp .env.example .env
# Edit .env sesuai konfigurasi

# Setup Prisma dan seed data
npx prisma generate
npx prisma db push
npm run seed:all

# Jalankan server
npm run dev
```

## 📋 Daftar Isi

1. [Gambaran Umum](#gambaran-umum)
2. [Arsitektur Backend](#arsitektur-backend)
3. [Teknologi yang Digunakan](#teknologi-yang-digunakan)
4. [Struktur Proyek](#struktur-proyek)
5. [Environment Configuration](#environment-configuration)
6. [Database Schema](#database-schema)
7. [API Endpoints](#api-endpoints)
8. [Authentication & Middleware](#authentication--middleware)
9. [Instalasi dan Setup](#instalasi-dan-setup)
10. [Seeders](#seeders)
11. [Cara Menjalankan](#cara-menjalankan)
12. [Pengembangan](#pengembangan)
13. [Testing](#testing)
14. [Deployment](#deployment)
15. [Troubleshooting](#troubleshooting)

## 🎯 Gambaran Umum

### Tentang Backend Motoriz CRM
Backend Motoriz CRM adalah API server yang menyediakan layanan untuk website PT. Motoriz. Backend ini dibangun menggunakan Node.js dengan Express.js framework dan menggunakan MySQL sebagai database utama dengan Prisma sebagai ORM.

### 🎯 Tujuan Backend
- 🌐 **REST API**: Menyediakan REST API untuk frontend aplikasi
- 📊 **Data Management**: Mengelola data produk, layanan, pelatihan, berita, dan outlet
- 🔐 **Authentication**: Menangani autentikasi dan autorisasi admin
- ⚡ **CRUD Operations**: Menyediakan endpoint untuk operasi CRUD
- 🗄️ **Database Integration**: Integrasi dengan database MySQL

### ✨ Fitur Utama
- ✅ **Authentication System**: JWT-based authentication untuk admin
- ✅ **Product Management**: CRUD operations untuk produk (motor, suku cadang, apparel, aksesoris)
- ✅ **Service Management**: Pengelolaan layanan perusahaan
- ✅ **Training Management**: Sistem pelatihan dan kursus
- ✅ **News Management**: Content management untuk berita
- ✅ **Outlet Management**: Informasi lokasi bengkel dan outlet
- ✅ **Database Seeding**: Automated data population
- ✅ **Input Validation**: Validasi data input
- ✅ **Error Handling**: Comprehensive error handling
- ✅ **CORS Support**: Cross-origin resource sharing

## 🏗️ Arsitektur Backend

### Architecture Pattern
Backend ini menggunakan **RESTful API** architecture dengan pola **MVC** (Model-View-Controller):

```
┌─────────────────────┐
│     Frontend        │
│   (React/Vite)      │
│   Port: 5173        │
└─────────────────────┘
           │
      HTTP/HTTPS
     (REST API)
           │
┌─────────────────────┐
│   Express.js API    │
│   Server Backend    │
│   Port: 3001        │
└─────────────────────┘
           │
    Prisma ORM Layer
           │
┌─────────────────────┐
│   MySQL Database    │
│   Port: 3306        │
│   DB: motoriz_crm   │
└─────────────────────┘
```

### 📚 Layering Architecture
```
┌─────────────────────┐
│   Routes Layer      │  ← HTTP endpoints & request handling
├─────────────────────┤
│   Middleware Layer  │  ← Authentication, validation, CORS
├─────────────────────┤
│   Business Logic    │  ← Core application logic
├─────────────────────┤
│   Data Access Layer │  ← Prisma ORM & database operations
├─────────────────────┤
│   Database Layer    │  ← MySQL Database
└─────────────────────┘
```

## 🛠️ Teknologi yang Digunakan

### Core Technologies
| Teknologi | Versi | Deskripsi | Status |
|-----------|-------|-----------|---------|
| **Node.js** | 18.0+ | JavaScript runtime environment | ✅ |
| **Express.js** | 4.18.2 | Web framework untuk Node.js | ✅ |
| **TypeScript** | 5.8.3 | Superset JavaScript dengan static typing | ✅ |
| **Prisma** | 5.20.0 | Modern database ORM | ✅ |
| **MySQL** | 8.0+ | Relational database management system | ✅ |

### 📦 Dependencies
| Package | Versi | Deskripsi | Penggunaan |
|---------|-------|-----------|------------|
| **express** | 4.18.2 | Web framework | Server HTTP |
| **cors** | 2.8.5 | Cross-Origin Resource Sharing | CORS handling |
| **dotenv** | 16.4.5 | Environment variables loader | Config management |
| **bcryptjs** | 2.4.3 | Password hashing | Auth security |
| **jsonwebtoken** | 9.0.2 | JWT token generation/verification | Authentication |
| **@prisma/client** | 5.20.0 | Prisma database client | Database ORM |

### 🔧 Development Dependencies
| Package | Versi | Deskripsi | Penggunaan |
|---------|-------|-----------|------------|
| **typescript** | 5.6.3 | TypeScript compiler | Type checking |
| **ts-node** | 10.9.2 | TypeScript execution engine | Development |
| **nodemon** | 3.1.7 | Auto-restart development server | Development |
| **@types/express** | 4.17.21 | TypeScript types for Express | Type definitions |
| **@types/cors** | 2.8.17 | TypeScript types for CORS | Type definitions |
| **@types/bcryptjs** | 2.4.6 | TypeScript types for bcryptjs | Type definitions |
| **@types/jsonwebtoken** | 9.0.7 | TypeScript types for JWT | Type definitions |

## 📁 Struktur Proyek

```
motoriz-backend/
├── 📄 .env                           # Environment variables (secret)
├── 📄 .gitignore                     # Git ignore rules
├── 📄 package.json                   # Package configuration & scripts
├── 📄 README.md                      # Project documentation
├── 📄 tsconfig.json                  # TypeScript configuration
├── 📁 prisma/                        # Database related files
│   ├── 📄 schema.prisma             # Database schema definition
│   └── 📁 migrations/               # Database migrations
│       ├── 📄 migration_lock.toml   # Migration lock file
│       ├── 📁 20251005184526_/      # Initial migration
│       │   └── 📄 migration.sql
│       └── 📁 20251006134105_add_user_tabel/
│           └── 📄 migration.sql
└── 📁 src/                          # Source code
    ├── 📄 app.ts                    # 🚀 Main application entry point
    ├── 📁 routes/                   # 🛣️ API route definitions
    │   ├── 📄 auth.ts              # 🔐 Authentication endpoints
    │   ├── 📄 layanan.ts           # 🛠️ Service endpoints
    │   ├── 📄 news.ts              # 📰 News endpoints
    │   ├── 📄 outlets.ts           # 🏪 Outlet endpoints
    │   ├── 📄 products.ts          # 🛍️ Product endpoints
    │   └── 📄 trainings.ts         # 🎓 Training endpoints
    └── 📁 seeders/                 # 🌱 Database seeders
        ├── 📄 berita-seed.ts       # 📰 News data seeder
        ├── 📄 layanan-seed.ts      # 🛠️ Service data seeder
        ├── 📄 outlet-seed.ts       # 🏪 Outlet data seeder
        ├── 📄 pelatihan-seed.ts    # 🎓 Training data seeder
        └── 📄 produk-seed.ts       # 🛍️ Product data seeder
```

### 📁 File Descriptions

#### Core Files
- **`app.ts`**: Main application file yang mengkonfigurasi Express server, middleware, dan routes
- **`package.json`**: Configuration file untuk dependencies dan scripts
- **`tsconfig.json`**: TypeScript compiler configuration

#### Database Files
- **`prisma/schema.prisma`**: Database schema definition dengan Prisma
- **`prisma/migrations/`**: Database migration files untuk version control

#### Route Files
- **`routes/auth.ts`**: Endpoint untuk authentication (login, register, profile)
- **`routes/products.ts`**: CRUD endpoints untuk products
- **`routes/news.ts`**: CRUD endpoints untuk news/berita
- **`routes/layanan.ts`**: CRUD endpoints untuk services
- **`routes/trainings.ts`**: CRUD endpoints untuk trainings
- **`routes/outlets.ts`**: CRUD endpoints untuk outlets

#### Seeder Files
- **`seeders/*.ts`**: Scripts untuk populate database dengan sample data

## ⚙️ Environment Configuration

### 📄 File .env
```env
# 🗄️ Database Configuration
DATABASE_URL="mysql://root:@localhost:3306/motoriz_crm"

# 🌐 Server Configuration
PORT=3001
NODE_ENV=development

# 🔐 JWT Configuration
JWT_SECRET=motoriz_crm_jwt_secret_key

# 🌍 CORS Configuration
FRONTEND_URL=http://localhost:5173
```

### 🔧 Environment Variables Explanation
| Variable | Deskripsi | Default Value | Required |
|----------|-----------|---------------|----------|
| `DATABASE_URL` | MySQL connection string | `mysql://root:@localhost:3306/motoriz_crm` | ✅ |
| `PORT` | Server port | `3001` | ❌ |
| `NODE_ENV` | Environment mode | `development` | ❌ |
| `JWT_SECRET` | Secret key untuk JWT tokens | `motoriz_crm_jwt_secret_key` | ✅ |
| `FRONTEND_URL` | Frontend URL untuk CORS | `http://localhost:5173` | ✅ |

### 🔒 Environment Security
```bash
# ⚠️ JANGAN commit file .env ke repository
# Gunakan .env.example untuk template

# .env.example
DATABASE_URL="mysql://username:password@localhost:3306/database_name"
PORT=3001
NODE_ENV=development
JWT_SECRET=your_jwt_secret_here
FRONTEND_URL=http://localhost:5173
```

## 🗄️ Database Schema

### 📊 Database Models (Prisma Schema)

#### 1. 📰 News Model
```prisma
model News {
  id        String      @id @default(cuid())
  title     String      @db.VarChar(255)
  excerpt   String?     @db.Text
  content   String?     @db.Text
  image     String?     @db.VarChar(500)
  author    String?     @db.VarChar(100)
  readCount Int         @default(0)
  createdAt DateTime    @default(now())
  updatedAt DateTime    @updatedAt
  tags      NewsTag[]   # One-to-Many relation

  @@map("news")
}

model NewsTag {
  id     String @id @default(cuid())
  name   String @db.VarChar(50)
  newsId String
  news   News   @relation(fields: [newsId], references: [id], onDelete: Cascade)

  @@map("news_tags")
}
```

#### 2. 🛠️ Services Model
```prisma
model LayananService {
  id              String @id @default(cuid())
  title           String @db.VarChar(255)
  description     String @db.Text
  whatsappMessage String @db.Text
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  services        LayananServiceItem[]  # One-to-Many relation

  @@map("layanan_services")
}

model LayananServiceItem {
  id        String         @id @default(cuid())
  name      String         @db.VarChar(255)
  serviceId String
  service   LayananService @relation(fields: [serviceId], references: [id], onDelete: Cascade)

  @@map("layanan_service_items")
}
```

#### 3. 🛍️ Products Model
```prisma
model Product {
  id            String            @id @default(cuid())
  title         String            @db.VarChar(255)
  price         String            @db.VarChar(100)
  description   String            @db.Text
  category      ProductCategory   # Enum
  image         String            @db.VarChar(500)
  isBestSeller  Boolean           @default(false)
  createdAt     DateTime          @default(now())
  updatedAt     DateTime          @updatedAt
  specifications ProductSpecification[]  # One-to-Many relation

  @@map("products")
}

model ProductSpecification {
  id        String                @id @default(cuid())
  label     String                @db.VarChar(255)
  value     String                @db.VarChar(500)
  category  SpecificationCategory # Enum
  productId String
  product   Product               @relation(fields: [productId], references: [id], onDelete: Cascade)

  @@map("product_specifications")
}

# 📋 Enums for Products
enum ProductCategory {
  motor
  suku_cadang
  apparel
  aksesoris
}

enum SpecificationCategory {
  mesin
  dimensi
  kapasitas
}
```

#### 4. 🎓 Trainings Model
```prisma
model Training {
  id           String   @id @default(cuid())
  title        String   @db.VarChar(255)
  subtitle     String?  @db.VarChar(500)
  price        String   @db.VarChar(100)
  duration     String   @db.VarChar(100)
  seats        String   @db.VarChar(100)
  targetMarket String?  @db.Text
  purpose      String?  @db.Text
  heroImage    String?  @db.VarChar(500)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  @@map("trainings")
}
```

#### 5. 🏪 Outlets Model
```prisma
model Outlet {
  id          String   @id @default(cuid())
  name        String   @db.VarChar(255)
  address     String   @db.Text
  phone       String   @db.VarChar(50)
  latitude    Float    # GPS coordinates
  longitude   Float    # GPS coordinates
  coordinates String   @db.VarChar(255)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@map("outlets")
}
```

#### 6. 👤 Admin Model
```prisma
model Admin {
  id        String   @id @default(cuid())
  email     String   @unique @db.VarChar(255)
  password  String   @db.VarChar(255)  # Hashed with bcrypt
  fullName  String   @db.VarChar(255)
  phone     String   @db.VarChar(50)
  avatar    String?  @db.VarChar(500)
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("admins")
}
```

#### 7. 👥 User Model
```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique @db.VarChar(255)
  password  String   @db.VarChar(255)  # Hashed with bcrypt
  fullName  String   @db.VarChar(255)
  phone     String?  @db.VarChar(50)
  avatar    String?  @db.VarChar(500)
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("users")
}
```

### 🔗 Database Relations
```
News (1) ←→ (Many) NewsTag
LayananService (1) ←→ (Many) LayananServiceItem
Product (1) ←→ (Many) ProductSpecification
```

## 🛣️ API Endpoints

### 📋 Endpoint Summary
| Module | Endpoints | Auth Required | Description |
|--------|-----------|---------------|-------------|
| **Auth** | 3 | Partial | Authentication & user management |
| **News** | 5 | Partial | News/berita management |
| **Products** | 6 | Partial | Product catalog management |
| **Services** | 5 | Partial | Service management |
| **Trainings** | 5 | Partial | Training program management |
| **Outlets** | 5 | Partial | Outlet location management |

### 1. 🔐 Authentication Endpoints (`/api/auth`)
| Method | Endpoint | Deskripsi | Auth Required | Body |
|--------|----------|-----------|---------------|------|
| `POST` | `/api/auth/login` | Login admin | ❌ | `email, password` |
| `POST` | `/api/auth/register` | Register admin baru | ❌ | `email, password, fullName, phone` |
| `GET` | `/api/auth/profile` | Get admin profile | ✅ | - |

#### Request/Response Examples:
```typescript
// POST /api/auth/login
{
  "email": "admin@motoriz.com",
  "password": "password123"
}

// Response
{
  "token": "jwt_token_here",
  "admin": {
    "id": "admin_id",
    "email": "admin@motoriz.com",
    "fullName": "Admin Motoriz"
  }
}
```

### 2. 📰 News Endpoints (`/api/news`)
| Method | Endpoint | Deskripsi | Auth Required | Parameters |
|--------|----------|-----------|---------------|------------|
| `GET` | `/api/news` | Get all news | ❌ | `?page=1&limit=10` |
| `GET` | `/api/news/:id` | Get news by ID | ❌ | - |
| `POST` | `/api/news` | Create new news | ✅ | Body data |
| `PUT` | `/api/news/:id` | Update news | ✅ | Body data |
| `DELETE` | `/api/news/:id` | Delete news | ✅ | - |

### 3. 🛍️ Products Endpoints (`/api/products`)
| Method | Endpoint | Deskripsi | Auth Required | Parameters |
|--------|----------|-----------|---------------|------------|
| `GET` | `/api/products` | Get all products | ❌ | `?category=motor&page=1` |
| `GET` | `/api/products/:id` | Get product by ID | ❌ | - |
| `GET` | `/api/products/category/:category` | Get products by category | ❌ | - |
| `POST` | `/api/products` | Create new product | ✅ | Body data |
| `PUT` | `/api/products/:id` | Update product | ✅ | Body data |
| `DELETE` | `/api/products/:id` | Delete product | ✅ | - |

#### Product Categories:
- `motor` - Motor listrik
- `suku_cadang` - Spare parts
- `apparel` - Pakaian & aksesoris
- `aksesoris` - Aksesoris motor

### 4. 🛠️ Services Endpoints (`/api/layanan`)
| Method | Endpoint | Deskripsi | Auth Required | Parameters |
|--------|----------|-----------|---------------|------------|
| `GET` | `/api/layanan` | Get all services | ❌ | - |
| `GET` | `/api/layanan/:id` | Get service by ID | ❌ | - |
| `POST` | `/api/layanan` | Create new service | ✅ | Body data |
| `PUT` | `/api/layanan/:id` | Update service | ✅ | Body data |
| `DELETE` | `/api/layanan/:id` | Delete service | ✅ | - |

### 5. 🎓 Trainings Endpoints (`/api/trainings`)
| Method | Endpoint | Deskripsi | Auth Required | Parameters |
|--------|----------|-----------|---------------|------------|
| `GET` | `/api/trainings` | Get all trainings | ❌ | - |
| `GET` | `/api/trainings/:id` | Get training by ID | ❌ | - |
| `POST` | `/api/trainings` | Create new training | ✅ | Body data |
| `PUT` | `/api/trainings/:id` | Update training | ✅ | Body data |
| `DELETE` | `/api/trainings/:id` | Delete training | ✅ | - |

### 6. 🏪 Outlets Endpoints (`/api/outlets`)
| Method | Endpoint | Deskripsi | Auth Required | Parameters |
|--------|----------|-----------|---------------|------------|
| `GET` | `/api/outlets` | Get all outlets | ❌ | - |
| `GET` | `/api/outlets/:id` | Get outlet by ID | ❌ | - |
| `POST` | `/api/outlets` | Create new outlet | ✅ | Body data |
| `PUT` | `/api/outlets/:id` | Update outlet | ✅ | Body data |
| `DELETE` | `/api/outlets/:id` | Delete outlet | ✅ | - |

## 🔐 Authentication & Middleware

### JWT Authentication
```typescript
// Header Authorization
Authorization: Bearer <jwt_token>

// Token payload
{
  "adminId": "admin_id",
  "email": "admin@motoriz.com",
  "iat": 1234567890,
  "exp": 1234567890
}
```

### Authentication Middleware
```typescript
// src/middleware/auth.ts
const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET!, (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = decoded;
    next();
  });
};
```

### CORS Configuration
```typescript
// src/app.ts
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

## 🚀 Instalasi dan Setup

### Prerequisites
Pastikan sistem Anda memiliki:
- ✅ **Node.js** versi 18.0.0 atau lebih tinggi
- ✅ **npm** atau **yarn** package manager  
- ✅ **MySQL Server** versi 8.0 atau lebih tinggi
- ✅ **Git** untuk version control

### 🔧 Langkah Instalasi

#### 1. Clone Repository & Navigate
```bash
# Clone repository
git clone <repository-url>
cd motoriz-backend

# Cek struktur folder
ls -la
```

#### 2. Install Dependencies
```bash
# Install semua dependencies
npm install

# Atau menggunakan yarn
yarn install

# Verifikasi instalasi
npm list --depth=0
```

#### 3. Setup Database
```bash
# Masuk ke MySQL console
mysql -u root -p

# Buat database baru
CREATE DATABASE motoriz_crm;
USE motoriz_crm;
SHOW TABLES;

# Keluar dari MySQL console
exit
```

#### 4. Setup Environment Variables
```bash
# Copy file .env dari template (jika ada)
cp .env.example .env

# Atau buat file .env baru
touch .env

# Edit file .env sesuai konfigurasi
nano .env
```

**Isi file .env:**
```env
DATABASE_URL="mysql://root:yourpassword@localhost:3306/motoriz_crm"
PORT=3001
NODE_ENV=development
JWT_SECRET=motoriz_crm_jwt_secret_key_change_this_in_production
FRONTEND_URL=http://localhost:5173
```

#### 5. Setup Prisma
```bash
# Generate Prisma Client
npx prisma generate

# Push schema ke database (untuk development)
npx prisma db push

# Atau jalankan migrations (untuk production)
npx prisma migrate dev

# Verifikasi database schema
npx prisma studio
```

#### 6. Seed Database
```bash
# Jalankan semua seeders sekaligus
npm run seed:all

# Atau jalankan seeder satu per satu
npm run seed:berita      # News data
npm run seed:layanan     # Services data  
npm run seed:outlets     # Outlets data
npm run seed:pelatihan   # Training data
npm run seed:produk      # Product data

# Verifikasi data ter-seed
npx prisma studio
```

#### 7. Start Development Server
```bash
# Start dengan nodemon (auto-reload)
npm run dev

# Output yang diharapkan:
# Server is running on port 3001
# Connected to database successfully
```

### ✅ Verifikasi Setup
Setelah instalasi, lakukan verifikasi:

#### 1. Database Connection Test
```bash
# Test koneksi database
npx prisma db pull
```

#### 2. API Endpoints Test
```bash
# Test basic endpoint
curl http://localhost:3001/api/news

# Response yang diharapkan: Array of news objects
```

#### 3. Database Data Check
```bash
# Buka Prisma Studio
npx prisma studio

# Cek apakah tables sudah terisi data dari seeders
```

#### 4. Server Health Check
```bash
# Cek apakah server running
curl http://localhost:3001/health

# Atau buka browser: http://localhost:3001
```

## 🌱 Seeders

Seeders adalah script untuk mengisi database dengan data awal yang diperlukan untuk development dan testing.

### 📋 Available Seeders

| Seeder | File | Deskripsi | Data Count |
|--------|------|-----------|------------|
| 📰 **News** | `berita-seed.ts` | Contoh artikel & berita | ~10 items |
| 🛠️ **Services** | `layanan-seed.ts` | Layanan perusahaan | ~5 services |
| 🛍️ **Products** | `produk-seed.ts` | Katalog produk lengkap | ~20 products |
| 🎓 **Trainings** | `pelatihan-seed.ts` | Program pelatihan | ~8 programs |
| 🏪 **Outlets** | `outlet-seed.ts` | Lokasi outlet & bengkel | ~5 outlets |

### 1. 📰 News Seeder (`berita-seed.ts`)
```typescript
// Sample data structure
const newsData = {
  title: "Peluncuran Motor Listrik Terbaru ES-300 Series",
  excerpt: "PT. Motoriz memperkenalkan inovasi terbaru dalam teknologi motor listrik...",
  content: `
    <p>Jakarta, 15 Oktober 2024 - PT. Motoriz dengan bangga memperkenalkan...</p>
    <h2>Fitur Unggulan ES-300</h2>
    <ul>
      <li>Battery capacity 72V 40Ah</li>
      <li>Range hingga 80km</li>
      <li>Fast charging 3-4 jam</li>
    </ul>
  `,
  image: "/images/news/es-300-launch.jpg",
  author: "Tim Redaksi Motoriz",
  readCount: 245,
  tags: [
    { name: "Produk Baru" },
    { name: "Motor Listrik" }, 
    { name: "Teknologi" },
    { name: "Inovasi" }
  ]
};
```

### 2. 🛠️ Service Seeder (`layanan-seed.ts`)
```typescript
// Sample data structure
const serviceData = {
  title: "Service Motor Listrik Premium",
  description: `
    Layanan perawatan dan perbaikan motor listrik dengan teknisi bersertifikat.
    Menggunakan spare part original dan tools khusus motor listrik.
  `,
  whatsappMessage: "Halo, saya tertarik dengan layanan Service Motor Listrik Premium. Mohon info lebih lanjut.",
  services: [
    { name: "General Checkup & Maintenance" },
    { name: "Battery Health Check & Replacement" },
    { name: "Motor & Controller Diagnostic" },
    { name: "Electrical System Repair" },
    { name: "Software Update & Calibration" }
  ]
};
```

### 3. 🛍️ Product Seeder (`produk-seed.ts`)
```typescript
// Sample data structure
const productData = {
  title: "Volta EX - Electric Sport Motorcycle",
  price: "Rp 28.500.000",
  description: `
    Motor listrik premium dengan desain sporty dan performa tinggi.
    Dilengkapi dengan teknologi terdepan dan fitur keamanan canggih.
  `,
  category: "motor", // enum: motor, suku_cadang, apparel, aksesoris
  image: "/images/products/motor/volta-ex-black.png",
  isBestSeller: true,
  specifications: [
    {
      label: "Daya Maksimal Motor",
      value: "3000W (4.02 HP)",
      category: "mesin"
    },
    {
      label: "Torsi Maksimal", 
      value: "180 Nm",
      category: "mesin"
    },
    {
      label: "Kecepatan Maksimal",
      value: "80 km/jam",
      category: "mesin"
    },
    {
      label: "Jarak Tempuh",
      value: "80-100 km (ECO mode)",
      category: "kapasitas"
    },
    {
      label: "Waktu Charging",
      value: "3-4 jam (Fast Charge)",
      category: "kapasitas"
    },
    {
      label: "Panjang x Lebar x Tinggi",
      value: "1850 x 680 x 1050 mm",
      category: "dimensi"
    },
    {
      label: "Wheelbase",
      value: "1280 mm", 
      category: "dimensi"
    },
    {
      label: "Berat Kosong",
      value: "85 kg",
      category: "dimensi"
    }
  ]
};
```

### 4. 🎓 Training Seeder (`pelatihan-seed.ts`)
```typescript
// Sample data structure  
const trainingData = {
  title: "Teknisi Motor Listrik Profesional",
  subtitle: "Program sertifikasi teknisi motor listrik dengan standar internasional",
  price: "Rp 2.500.000",
  duration: "3 Hari (24 Jam)",
  seats: "12 peserta per batch",
  targetMarket: "Teknisi bengkel, fresh graduate, mekanik berpengalaman",
  purpose: `
    Setelah mengikuti pelatihan ini, peserta akan mampu:
    • Melakukan diagnostic motor listrik secara profesional
    • Memahami sistem kelistrikan dan elektronik motor listrik
    • Melakukan maintenance preventif dan repair
    • Menggunakan tools dan equipment khusus motor listrik
  `,
  heroImage: "/images/training/teknisi-motor-listrik.jpg"
};
```

### 5. 🏪 Outlet Seeder (`outlet-seed.ts`)
```typescript
// Sample data structure
const outletData = {
  name: "Motoriz Showroom & Distribution Center",
  address: `
    Jl. Meruya Selatan No.10, RT.04/RW.4, 
    Meruya Sel., Kec. Kembangan, 
    Kota Jakarta Barat, DKI Jakarta 11650
  `,
  phone: "0851-7978-2960",
  latitude: -6.2018940406747705,
  longitude: 106.73962571372014, 
  coordinates: "-6.2018940406747705, 106.73962571372014"
};
```

### 🔄 Menjalankan Seeders

#### Script Commands di package.json
```json
{
  "scripts": {
    "seed:all": "ts-node src/seeders/berita-seed.ts && ts-node src/seeders/layanan-seed.ts && ts-node src/seeders/outlet-seed.ts && ts-node src/seeders/pelatihan-seed.ts && ts-node src/seeders/produk-seed.ts && ts-node src/seeders/example-seed.ts",
    "seed:berita": "ts-node src/seeders/berita-seed.ts",
    "seed:layanan": "ts-node src/seeders/layanan-seed.ts", 
    "seed:outlets": "ts-node src/seeders/outlet-seed.ts",
    "seed:pelatihan": "ts-node src/seeders/pelatihan-seed.ts",
    "seed:produk": "ts-node src/seeders/produk-seed.ts",
    "seed:example": "ts-node src/seeders/example-seed.ts"
  }
}
```

#### Manual Execution Commands
```bash
# 🚀 Jalankan semua seeders sekaligus (recommended)
npm run seed:all

# 📰 Seed news data saja
npm run seed:berita

# 🛠️ Seed services data saja  
npm run seed:layanan

# 🏪 Seed outlets data saja
npm run seed:outlets

# 🎓 Seed training data saja
npm run seed:pelatihan

# 🛍️ Seed product data saja
npm run seed:produk

# 🌱 Seed example data saja
npm run seed:example
```

#### Reset & Re-seed
```bash
# Reset database dan jalankan ulang seeders
npx prisma db push --force-reset
npm run seed:all

# Atau reset dengan migrations
npx prisma migrate reset
npm run seed:all
```

#### Verifikasi Seeding
```bash
# Cek data di database via Prisma Studio
npx prisma studio

# Atau via API endpoints
curl http://localhost:3001/api/news
curl http://localhost:3001/api/products
curl http://localhost:3001/api/layanan
curl http://localhost:3001/api/trainings  
curl http://localhost:3001/api/outlets
```

## 🏃‍♂️ Cara Menjalankan

### 🔧 Development Mode (Recommended)
```bash
# Start dengan auto-reload menggunakan nodemon
npm run dev

# Output yang diharapkan:
# [nodemon] starting `ts-node src/app.ts`
# Server is running on port 3001
# ✅ Connected to database successfully
# 🚀 All routes registered successfully
```

**Features dalam Development Mode:**
- ✅ **Auto-reload**: Server restart otomatis saat ada perubahan file
- ✅ **TypeScript compilation**: Real-time TypeScript compilation  
- ✅ **Error logging**: Detailed error messages dan stack traces
- ✅ **CORS enabled**: Untuk frontend development
- ✅ **Hot reloading**: Instant feedback saat development

### 🚀 Production Mode
```bash
# 1. Build TypeScript ke JavaScript
npm run build

# 2. Start production server
npm start

# Output yang diharapkan:
# Server is running on port 3001
# Environment: production
# ✅ Connected to database successfully
```

**Features dalam Production Mode:**
- ✅ **Optimized**: Compiled JavaScript untuk performa maksimal
- ✅ **Error handling**: Graceful error handling tanpa expose stack traces
- ✅ **Security**: Enhanced security configurations
- ✅ **Logging**: Structured logging untuk monitoring

### 🌐 Environment-specific Commands
```bash
# Development environment
NODE_ENV=development npm run dev

# Production environment  
NODE_ENV=production npm start

# Testing environment
NODE_ENV=test npm run dev
```

### 📊 Monitoring & Debugging

#### Debug Mode
```bash
# Start dengan debug logging enabled
DEBUG=* npm run dev

# Debug hanya Prisma queries
DEBUG=prisma:query npm run dev

# Debug Express requests
DEBUG=express:* npm run dev
```

#### Health Check Endpoints
```bash
# Basic health check
curl http://localhost:3001/

# Database connection check
curl http://localhost:3001/health

# API status check
curl http://localhost:3001/api/status
```

#### Log Monitoring
```bash
# Monitor logs secara real-time (jika ada log files)
tail -f logs/app.log
tail -f logs/error.log

# Atau gunakan PM2 untuk production
pm2 start npm --name "motoriz-backend" -- start
pm2 logs motoriz-backend
```

### 🔧 Custom Scripts

#### Available npm scripts
```bash
# Core scripts
npm run dev          # Start development server
npm run start        # Start production server  
npm run build        # Build TypeScript to JavaScript

# Database scripts
npm run prisma:generate   # Generate Prisma Client
npm run prisma:migrate   # Run database migrations
npm run prisma:studio    # Open Prisma Studio GUI
npm run prisma:reset     # Reset database & run migrations

# Seeder scripts  
npm run seed:all         # Run all seeders
npm run seed:berita      # Seed news data
npm run seed:layanan     # Seed services data
npm run seed:outlets     # Seed outlets data  
npm run seed:pelatihan   # Seed training data
npm run seed:produk      # Seed product data

# Testing scripts (if configured)
npm test                 # Run tests
npm run test:watch      # Run tests in watch mode
npm run test:coverage   # Run tests with coverage report
```

### 🐳 Docker Support (Optional)
```dockerfile
# Dockerfile example
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3001

CMD ["npm", "start"]
```

```bash
# Build Docker image
docker build -t motoriz-backend .

# Run container
docker run -p 3001:3001 --env-file .env motoriz-backend
```

### 🌐 Server Access Points

| Environment | URL | Port | Description |
|-------------|-----|------|-------------|
| **Local Development** | `http://localhost:3001` | 3001 | Development server |
| **API Endpoints** | `http://localhost:3001/api/*` | 3001 | REST API endpoints |
| **Prisma Studio** | `http://localhost:5555` | 5555 | Database management GUI |
| **Health Check** | `http://localhost:3001/health` | 3001 | Server health status |

## 🛠️ Pengembangan

### 📝 Menambah Endpoint Baru

#### 1. Buat Route File Baru
```typescript
// src/routes/example.ts
import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken } from '../middleware/auth'; // If auth required

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/example - Public endpoint
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    
    const skip = (Number(page) - 1) * Number(limit);
    const take = Number(limit);

    const whereClause = search ? {
      OR: [
        { title: { contains: String(search) } },
        { description: { contains: String(search) } }
      ]
    } : {};

    const [examples, total] = await Promise.all([
      prisma.example.findMany({
        where: whereClause,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        include: { relatedData: true } // If has relations
      }),
      prisma.example.count({ where: whereClause })
    ]);

    res.json({
      data: examples,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    console.error('Error fetching examples:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to fetch examples'
    });
  }
});

// GET /api/example/:id - Public endpoint
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const example = await prisma.example.findUnique({
      where: { id },
      include: { relatedData: true }
    });

    if (!example) {
      return res.status(404).json({ 
        error: 'Not found',
        message: 'Example not found'
      });
    }

    res.json(example);
  } catch (error) {
    console.error('Error fetching example:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to fetch example'
    });
  }
});

// POST /api/example - Protected endpoint
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { title, description, category } = req.body;

    // Validation
    if (!title || !description) {
      return res.status(400).json({
        error: 'Validation error',
        message: 'Title and description are required'
      });
    }

    const newExample = await prisma.example.create({
      data: {
        title,
        description,
        category,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      include: { relatedData: true }
    });

    res.status(201).json({
      message: 'Example created successfully',
      data: newExample
    });
  } catch (error) {
    console.error('Error creating example:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to create example'
    });
  }
});

// PUT /api/example/:id - Protected endpoint
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category } = req.body;

    const existingExample = await prisma.example.findUnique({
      where: { id }
    });

    if (!existingExample) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Example not found'
      });
    }

    const updatedExample = await prisma.example.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(description && { description }),
        ...(category && { category }),
        updatedAt: new Date()
      },
      include: { relatedData: true }
    });

    res.json({
      message: 'Example updated successfully',
      data: updatedExample
    });
  } catch (error) {
    console.error('Error updating example:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to update example'
    });
  }
});

// DELETE /api/example/:id - Protected endpoint
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const existingExample = await prisma.example.findUnique({
      where: { id }
    });

    if (!existingExample) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Example not found'
      });
    }

    await prisma.example.delete({
      where: { id }
    });

    res.json({
      message: 'Example deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting example:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to delete example'
    });
  }
});

export default router;
```

#### 2. Register Route di app.ts
```typescript
// src/app.ts
import exampleRoutes from './routes/example';

// ...existing code...

// Register routes
app.use('/api/auth', authRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/products', productRoutes);
app.use('/api/layanan', layananRoutes);
app.use('/api/trainings', trainingRoutes);
app.use('/api/outlets', outletRoutes);
app.use('/api/example', exampleRoutes); // 👈 Add new route here

// ...existing code...
```

### 🗄️ Menambah Model Database Baru

#### 1. Update Prisma Schema
```prisma
// prisma/schema.prisma

// Add new model
model Example {
  id          String   @id @default(cuid())
  title       String   @db.VarChar(255)
  description String?  @db.Text
  category    String   @db.VarChar(100)
  isActive    Boolean  @default(true)
  metadata    Json?    // For flexible JSON data
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  // Relations (if needed)
  relatedData ExampleRelated[]

  // Indexes for better query performance
  @@index([category])
  @@index([isActive])
  @@map("examples")
}

model ExampleRelated {
  id        String  @id @default(cuid())
  name      String  @db.VarChar(255)
  value     String? @db.VarChar(500)
  exampleId String
  example   Example @relation(fields: [exampleId], references: [id], onDelete: Cascade)

  @@map("example_related")
}

// Add enum if needed
enum ExampleStatus {
  DRAFT
  PUBLISHED
  ARCHIVED
}
```

#### 2. Generate & Migrate Database
```bash
# Generate Prisma client with new model
npx prisma generate

# Create and apply migration
npx prisma migrate dev --name add_example_model

# Alternative: Push to database (development only)
npx prisma db push

# Verify changes
npx prisma studio
```

#### 3. Create TypeScript Interfaces
```typescript
// src/types/example.ts
export interface Example {
  id: string;
  title: string;
  description?: string;
  category: string;
  isActive: boolean;
  metadata?: any;
  createdAt: Date;
  updatedAt: Date;
  relatedData?: ExampleRelated[];
}

export interface ExampleRelated {
  id: string;
  name: string;
  value?: string;
  exampleId: string;
}

export interface CreateExampleRequest {
  title: string;
  description?: string;
  category: string;
  isActive?: boolean;
  metadata?: any;
  relatedData?: CreateExampleRelatedRequest[];
}

export interface CreateExampleRelatedRequest {
  name: string;
  value?: string;
}

export interface UpdateExampleRequest extends Partial<CreateExampleRequest> {}
```

#### 4. Buat Seeder untuk Model Baru
```typescript
// src/seeders/example-seed.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const exampleData = [
  {
    title: "Example Item 1",
    description: "This is the first example item for demonstration purposes.",
    category: "category-1",
    isActive: true,
    metadata: {
      tags: ["demo", "example"],
      priority: "high",
      features: ["feature-1", "feature-2"]
    },
    relatedData: [
      { name: "Property 1", value: "Value 1" },
      { name: "Property 2", value: "Value 2" }
    ]
  },
  {
    title: "Example Item 2", 
    description: "This is the second example item with different properties.",
    category: "category-2",
    isActive: true,
    metadata: {
      tags: ["sample", "test"],
      priority: "medium",
      features: ["feature-3", "feature-4"]
    },
    relatedData: [
      { name: "Configuration", value: "Config Value" },
      { name: "Setting", value: "Setting Value" }
    ]
  }
];

async function seedExamples() {
  ('🌱 Starting example seeding...');

  try {
    // Clear existing data (optional)
    await prisma.exampleRelated.deleteMany();
    await prisma.example.deleteMany();

    // Seed new data
    for (const example of exampleData) {
      const { relatedData, ...mainData } = example;

      const createdExample = await prisma.example.create({
        data: {
          ...mainData,
          relatedData: {
            create: relatedData
          }
        },
        include: {
          relatedData: true
        }
      });

      (`✅ Created example: ${createdExample.title}`);
    }

    (`🎉 Successfully seeded ${exampleData.length} examples`);
  } catch (error) {
    console.error('❌ Error seeding examples:', error);
    throw error;
  }
}

// Execute seeder
seedExamples()
  .then(() => {
    ('✅ Example seeding completed successfully');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Example seeding failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

#### 5. Update Package.json Scripts
```json
// package.json
{
  "scripts": {
    "seed:all": "ts-node src/seeders/berita-seed.ts && ts-node src/seeders/layanan-seed.ts && ts-node src/seeders/outlet-seed.ts && ts-node src/seeders/pelatihan-seed.ts && ts-node src/seeders/produk-seed.ts && ts-node src/seeders/example-seed.ts",
    "seed:berita": "ts-node src/seeders/berita-seed.ts",
    "seed:layanan": "ts-node src/seeders/layanan-seed.ts", 
    "seed:outlets": "ts-node src/seeders/outlet-seed.ts",
    "seed:pelatihan": "ts-node src/seeders/pelatihan-seed.ts",
    "seed:produk": "ts-node src/seeders/produk-seed.ts",
    "seed:example": "ts-node src/seeders/example-seed.ts"
  }
}
```

### 🔧 Code Style Guidelines

#### TypeScript Best Practices
```typescript
// ✅ Good - Use interfaces for type safety
interface CreateUserRequest {
  name: string;
  email: string;
  phone?: string;
  metadata?: {
    source: string;
    campaign?: string;
  };
}

const createUser = async (data: CreateUserRequest): Promise<User> => {
  // Implementation with proper return type
};

// ✅ Good - Use enums for constants
enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended'
}

// ✅ Good - Use async/await instead of callbacks
const fetchUser = async (id: string): Promise<User | null> => {
  try {
    return await prisma.user.findUnique({ where: { id } });
  } catch (error) {
    console.error('Error fetching user:', error);
    throw new Error('Failed to fetch user');
  }
};

// ❌ Avoid - Don't use 'any' type
const createUser = async (data: any) => {
  // Avoid this - no type safety
};

// ❌ Avoid - Don't ignore errors
const fetchUser = async (id: string) => {
  const user = await prisma.user.findUnique({ where: { id } });
  // What if this throws an error?
  return user;
};
```

#### Error Handling Best Practices
```typescript
// ✅ Consistent error handling pattern
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate input
    if (!id || typeof id !== 'string') {
      return res.status(400).json({ 
        error: 'Bad Request',
        message: 'Invalid ID parameter'
      });
    }

    const item = await prisma.model.findUnique({
      where: { id },
      include: { relatedData: true }
    });

    if (!item) {
      return res.status(404).json({ 
        error: 'Not Found',
        message: 'Item not found'
      });
    }

    res.json({
      success: true,
      data: item
    });
  } catch (error) {
    console.error('Error fetching item:', error);
    
    // Don't expose internal errors in production
    const message = process.env.NODE_ENV === 'development' 
      ? error.message 
      : 'Internal server error';
      
    res.status(500).json({ 
      error: 'Internal Server Error',
      message
    });
  }
});
```

## 🧪 Testing

### 🔧 Setup Testing Environment

#### 1. Install Testing Dependencies
```bash
# Install Jest and related packages
npm install --save-dev jest @types/jest ts-jest
npm install --save-dev supertest @types/supertest
npm install --save-dev @jest/globals

# Optional: Install additional testing utilities
npm install --save-dev jest-extended
```

#### 2. Jest Configuration
```javascript
// jest.config.js
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: [
    '**/__tests__/**/*.ts',
    '**/?(*.)+(spec|test).ts'
  ],
  transform: {
    '^.+\\.ts$': 'ts-jest'
  },
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/seeders/**',
    '!src/__tests__/**'
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  setupFilesAfterEnv: ['<rootDir>/src/__tests__/setup.ts'],
  testTimeout: 10000
};
```

#### 3. Test Setup File
```typescript
// src/__tests__/setup.ts
import { PrismaClient } from '@prisma/client';

// Global test setup
const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL_TEST || 'mysql://root:@localhost:3306/motoriz_crm_test'
    }
  }
});

// Clean database before each test
beforeEach(async () => {
  // Clean all tables in reverse order due to foreign key constraints
  await prisma.newsTag.deleteMany();
  await prisma.news.deleteMany();
  await prisma.layananServiceItem.deleteMany();
  await prisma.layananService.deleteMany();
  await prisma.productSpecification.deleteMany();
  await prisma.product.deleteMany();
  await prisma.training.deleteMany();
  await prisma.outlet.deleteMany();
  await prisma.admin.deleteMany();
  await prisma.user.deleteMany();
});

// Cleanup after all tests
afterAll(async () => {
  await prisma.$disconnect();
});

// Make prisma available globally in tests
global.prisma = prisma;
```

### 📝 Test Examples

#### 1. API Endpoint Tests
```typescript
// src/__tests__/routes/news.test.ts
import request from 'supertest';
import app from '../../app';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

describe('News API', () => {
  beforeAll(async () => {
    // Seed data before running tests
    await prisma.news.deleteMany();
    await prisma.news.createMany({
      data: [
        {
          title: 'Test News 1',
          excerpt: 'Excerpt for test news 1',
          content: 'Content for test news 1',
          image: 'http://example.com/image1.jpg',
          author: 'Author 1',
          readCount: 0,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          title: 'Test News 2',
          excerpt: 'Excerpt for test news 2',
          content: 'Content for test news 2',
          image: 'http://example.com/image2.jpg',
          author: 'Author 2',
          readCount: 0,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ]
    });
  });

  afterAll(async () => {
    // Cleanup database after tests
    await prisma.news.deleteMany();
    await prisma.$disconnect();
  });

  it('should fetch all news', async () => {
    const response = await request(app)
      .get('/api/news')
      .expect(200);

    expect(response.body).toHaveProperty('length');
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('should fetch news by ID', async () => {
    const news = await prisma.news.findFirst();
    const response = await request(app)
      .get(`/api/news/${news.id}`)
      .expect(200);

    expect(response.body).toHaveProperty('id');
    expect(response.body.title).toBe(news.title);
  });

  it('should create new news', async () => {
    const response = await request(app)
      .post('/api/news')
      .send({
        title: 'New Test News',
        excerpt: 'Excerpt for new test news',
        content: 'Content for new test news',
        image: 'http://example.com/new-image.jpg',
        author: 'New Author',
        readCount: 0
      })
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.title).toBe('New Test News');
  });

  it('should update news', async () => {
    const news = await prisma.news.findFirst();
    const response = await request(app)
      .put(`/api/news/${news.id}`)
      .send({
        title: 'Updated Test News'
      })
      .expect(200);

    expect(response.body.title).toBe('Updated Test News');
  });

  it('should delete news', async () => {
    const news = await prisma.news.findFirst();
    const response = await request(app)
      .delete(`/api/news/${news.id}`)
      .expect(200);

    expect(response.body.message).toBe('News deleted successfully');
  });
});
```

#### 2. Authentication Tests
```typescript
// src/__tests__/auth.test.ts
import request from 'supertest';
import app from '../app';

describe('Authentication', () => {
  it('should register a new admin', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'admin@test.com',
        password: 'password123',
        fullName: 'Admin Test',
        phone: '08123456789'
      })
      .expect(201);

    expect(response.body).toHaveProperty('token');
    expect(response.body.admin.email).toBe('admin@test.com');
  });

  it('should login an admin', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@test.com',
        password: 'password123'
      })
      .expect(200);

    expect(response.body).toHaveProperty('token');
    expect(response.body.admin.email).toBe('admin@test.com');
  });

  it('should get admin profile', async () => {
    // First, login to get the token
    const loginResponse = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@test.com',
        password: 'password123'
      });

    const token = loginResponse.body.token;

    // Then, access the profile endpoint
    const response = await request(app)
      .get('/api/auth/profile')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(response.body).toHaveProperty('email');
    expect(response.body.email).toBe('admin@test.com');
  });
});
```

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Troubleshooting

### Common Issues

#### 1. Database Connection Error
```bash
Error: P1001: Can't reach database server at localhost:3306
```

**Solution:**
```bash
# Check MySQL status
sudo systemctl status mysql

# Start MySQL if not running
sudo systemctl start mysql

# Verify connection
mysql -u root -p -e "SHOW DATABASES;"
```

#### 2. Prisma Generate Error
```bash
Error: Schema parsing error
```

**Solution:**
```bash
# Validate schema
npx prisma validate

# Format schema
npx prisma format

# Regenerate client
npx prisma generate
```

#### 3. Port Already in Use
```bash
Error: listen EADDRINUSE: address already in use :::3001
```

**Solution:**
```bash
# Find process using port 3001
lsof -i :3001

# Kill the process
kill -9 <PID>

# Or use different port in .env
PORT=3002
```

#### 4. Seeder Errors
```bash
Error: Unique constraint failed on the constraint: PRIMARY
```

**Solution:**
```bash
# Clear existing data
npx prisma db push --force-reset

# Re-run seeders
npm run seed:all
```

### Debug Mode

#### Enable Debug Logging
```typescript
// src/app.ts
if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    (`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
  });
}
```

#### Prisma Debug
```bash
# Enable Prisma query logging
DEBUG=prisma:query npm run dev
```

### Performance Issues

#### Database Optimization
```typescript
// Add database indexes for frequently queried fields
// In prisma/schema.prisma
model Product {
  id       String @id @default(cuid())
  category String @db.VarChar(50)
  
  @@index([category])
  @@map("products")
}
```

#### Query Optimization
```typescript
// ✅ Include related data in single query
const productWithSpecs = await prisma.product.findUnique({
  where: { id },
  include: { specifications: true }
});

// ❌ Avoid N+1 queries
const products = await prisma.product.findMany();
for (const product of products) {
  const specs = await prisma.productSpecification.findMany({
    where: { productId: product.id }
  });
}
```

### Monitoring & Logging

#### Request Logging
```typescript
// src/middleware/logger.ts
import express from 'express';

export const requestLogger = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    (`${req.method} ${req.url} - ${res.statusCode} - ${duration}ms`);
  });
  
  next();
};
```

#### Error Logging
```typescript
// src/middleware/errorHandler.ts
export const errorHandler = (error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error occurred:', {
    message: error.message,
    stack: error.stack,
    url: req.url,
    method: req.method,
    timestamp: new Date().toISOString()
  });

  res.status(500).json({
    error: 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { details: error.message })
  });
};
```

## Scripts Package.json

### Available Scripts
```json
{
  "scripts": {
    "dev": "nodemon src/app.ts",
    "start": "node dist/app.js",
    "build": "tsc",
    "seed:all": "ts-node src/seeders/berita-seed.ts && ts-node src/seeders/layanan-seed.ts && ts-node src/seeders/outlet-seed.ts && ts-node src/seeders/pelatihan-seed.ts && ts-node src/seeders/produk-seed.ts",
    "seed:berita": "ts-node src/seeders/berita-seed.ts",
    "seed:layanan": "ts-node src/seeders/layanan-seed.ts",
    "seed:outlets": "ts-node src/seeders/outlet-seed.ts",
    "seed:pelatihan": "ts-node src/seeders/pelatihan-seed.ts",
    "seed:produk": "ts-node src/seeders/produk-seed.ts",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev",
    "prisma:studio": "prisma studio",
    "prisma:reset": "prisma migrate reset",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  }
}
```

### Script Usage
```bash
# Development
npm run dev                    # Start development server
npm run build                  # Build for production
npm start                      # Start production server

# Database
npm run prisma:generate        # Generate Prisma client
npm run prisma:migrate        # Run migrations
npm run prisma:studio         # Open Prisma Studio
npm run prisma:reset          # Reset database

# Seeding
npm run seed:all              # Run all seeders
npm run seed:berita           # Seed news data
npm run seed:layanan          # Seed services data
npm run seed:outlets          # Seed outlets data
npm run seed:pelatihan        # Seed training data
npm run seed:produk           # Seed product data

# Testing
npm test                      # Run tests
npm run test:watch           # Run tests in watch mode
npm run test:coverage        # Run tests with coverage report
```

---

## Team Collaboration Guidelines

### Git Workflow
```bash
# 1. Create feature branch
git checkout -b feature/new-endpoint

# 2. Make changes and commit
git add .
git commit -m "feat: add new endpoint for examples"

# 3. Push and create PR
git push origin feature/new-endpoint
```