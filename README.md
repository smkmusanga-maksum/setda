# SETDA - Website CRUD Multi-User

Website CRUD (Create, Read, Update, Delete) dengan dukungan multi-user authentication. Dibangun dengan Node.js, Express, SQLite, dan JavaScript vanilla.

## 🚀 Fitur

- ✅ **Authentication**: Register dan Login dengan password encryption
- ✅ **Multi-User**: Setiap user memiliki data item terpisah
- ✅ **CRUD Operations**:
  - Tambah item baru
  - Lihat daftar item
  - Edit item
  - Hapus item
- ✅ **Filter & Status**: Filter berdasarkan status (Aktif/Selesai)
- ✅ **Dashboard**: Statistik dan overview item
- ✅ **Responsive Design**: Berfungsi di desktop dan mobile

## 📋 Persyaratan

- Node.js (v14 atau lebih tinggi)
- npm atau yarn

## 🛠️ Instalasi

1. Clone repository:
```bash
git clone https://github.com/smkmusanga-maksum/setda.git
cd setda
```

2. Install dependencies:
```bash
npm install
```

3. Mulai server:
```bash
npm start
```

4. Buka browser dan kunjungi:
```
http://localhost:3000
```

## 📁 Struktur Proyek

```
setda/
├── server.js           # Express server & API endpoints
├── package.json        # Dependencies
├── README.md           # Dokumentasi
└── public/
    ├── index.html      # Interface aplikasi
    ├── style.css       # Styling
    └── app.js          # Logika frontend
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Daftar user baru
- `POST /api/auth/login` - Login

### Items (Memerlukan JWT Token)
- `GET /api/items` - Dapatkan semua item user
- `GET /api/items/:id` - Dapatkan item spesifik
- `POST /api/items` - Buat item baru
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Hapus item

## 💾 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### Items Table
```sql
CREATE TABLE items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'active',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
)
```

## 🔐 Security

- Password di-encrypt menggunakan bcrypt
- JWT untuk authentication
- CORS enabled
- Input validation

## 🎨 Teknologi

- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Authentication**: JWT, bcrypt
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Custom CSS dengan responsive design

## 📝 Cara Penggunaan

### 1. Register
- Klik tombol "Register"
- Isi username, email, dan password
- Klik tombol "Register"

### 2. Login
- Klik tombol "Login"
- Masukkan username dan password
- Klik tombol "Login"

### 3. Tambah Item
- Masukkan judul item
- (Opsional) Masukkan deskripsi
- Klik "Tambah Item"

### 4. Edit Item
- Klik tombol "Edit" pada item
- Ubah data yang diperlukan
- Klik "Simpan"

### 5. Hapus Item
- Klik tombol "Hapus" pada item
- Konfirmasi penghapusan

### 6. Filter Items
- Gunakan tombol filter untuk melihat:
  - **Semua**: Tampilkan semua item
  - **Aktif**: Hanya item dengan status aktif
  - **Selesai**: Hanya item dengan status selesai

## 🚀 Pengembangan

Untuk development dengan auto-reload:
```bash
npm run dev
```

## 📦 Dependencies

- `express`: Web framework
- `sqlite3`: Database
- `bcrypt`: Password hashing
- `jsonwebtoken`: JWT authentication
- `cors`: Cross-Origin Resource Sharing
- `dotenv`: Environment variables

## 📄 Lisensi

MIT License

## 👨‍💻 Author

smkmusanga-maksum

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan buat pull request atau buka issue untuk bug reports.

## 📞 Support

Jika ada pertanyaan atau masalah, silakan buat issue di repository ini.
