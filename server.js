const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('.')); // Serve file statis seperti index.html

// Konfigurasi Nodemailer (ganti dengan kredensial email Anda)
const transporter = nodemailer.createTransporter({
    service: 'gmail', // Atau layanan email lain
    auth: {
        user: 'your-email@gmail.com', // Ganti dengan email pengirim Anda
        pass: 'your-app-password' // Ganti dengan App Password Gmail (bukan password biasa)
    }
});

// Endpoint untuk submit order
app.post('/submit-order', (req, res) => {
    const { name, phone, address, service, weight, notes } = req.body;
    const total = calculateTotal(service, weight); // Fungsi hitung total

    // Konten email
    const mailOptions = {
        from: 'your-email@gmail.com',
        to: 'rizalakunsup6@gmail.com', // Email tujuan notifikasi
        subject: 'Orderan Laundry Baru - Green Laundry',
        html: `
            <h2>Orderan Laundry Baru</h2>
            <p><strong>Nama:</strong> ${name}</p>
            <p><strong>Telepon:</strong> ${phone}</p>
            <p><strong>Alamat:</strong> ${address}</p>
            <p><strong>Layanan:</