const express = require('express');
const router = express.Router();
const db = require('../models/database');

router.get('/services', (req, res) => {
    try {
        const rows = db.prepare("SELECT * FROM services").all();
        res.json({ message: "success", data: rows });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/services/:slug', (req, res) => {
    try {
        const row = db.prepare("SELECT * FROM services WHERE slug = ?").get(req.params.slug);
        if (!row) {
            return res.status(404).json({ error: "Услуга не найдена" });
        }
        res.json({ message: "success", data: row });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/bookings', (req, res) => {
    try {
        const { name, contact, service, date } = req.body;

        if (!name || !contact || !service || !date) {
            return res.status(400).json({ error: 'Заполните все поля' });
        }

        db.prepare(`
            INSERT INTO bookings (name, contact, service, date) 
            VALUES (?, ?, ?, ?)
        `).run(name, contact, service, date);

        res.status(201).json({ message: 'Заявка успешно сохранена' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;