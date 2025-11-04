# Presensi Backend API

Sistem backend untuk aplikasi presensi berbasis NestJS dengan database SQLite dan autentikasi JWT. Proyek ini dibuat sebagai latihan membuat RESTful API dengan fitur login, registrasi, dan pengelolaan data kehadiran.

## Fitur

- Manajemen user (registrasi, penyimpanan data user)
- Autentikasi menggunakan JWT (login dan proteksi route)
- Manajemen data presensi (tambah, lihat riwayat, rekap bulanan)
- Database menggunakan TypeORM dan SQLite
- Password terenkripsi dengan bcrypt

## Teknologi

- NestJS
- TypeORM
- SQLite
- Passport & JWT
- Bcrypt
- DayJS

## Struktur Folder

```
src/
 ├── app.module.ts
 ├── main.ts
 ├── users/
 ├── auth/
 └── attendance/
```

## Instalasi

1. Clone repository ini  
   `git clone https://github.com/<username>/presensi-backend.git`

2. Masuk ke folder proyek  
   `cd presensi-backend`

3. Install semua dependensi  
   `npm install`

4. Jalankan server  
   `npm run start:dev`

Server akan berjalan di `http://localhost:3000/api`

## Endpoint

### 1. Registrasi user
```
POST /api/users
Body:
{
  "username": "jose",
  "password": "secret123",
  "fullName": "Jose Rizal"
}
```

### 2. Login
```
POST /api/auth/login
Body:
{
  "username": "jose",
  "password": "secret123"
}
Response:
{
  "access_token": "..."
}
```

### 3. Tambah presensi
```
POST /api/attendance
Headers:
Authorization: Bearer <token>
Content-Type: application/json

Body:
{
  "userId": 1,
  "type": "present"
}
```

### 4. Lihat riwayat presensi
```
GET /api/attendance/history/:userId
Headers:
Authorization: Bearer <token>
```

### 5. Rekap bulanan
```
GET /api/attendance/summary/:userId?month=11&year=2025
Headers:
Authorization: Bearer <token>
```

## Catatan

- File database SQLite akan otomatis dibuat di folder `data/`
- Gunakan Postman untuk mengetes endpoint
- Token JWT berlaku selama 1 jam
