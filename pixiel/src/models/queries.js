const db = require('./database');

const getAllServices = () => {
    return db.prepare("SELECT * FROM services").all();
};

const getServiceBySlug = (slug) => {
    return db.prepare("SELECT * FROM services WHERE slug = ?").get(slug);
};

const saveContactMessage = (name, phone, message) => {
    return db.prepare("INSERT INTO contact_messages (name, phone, message) VALUES (?, ?, ?)").run(name, phone, message);
};

const saveBooking = (name, contact, service, date) => {
    return db.prepare("INSERT INTO bookings (name, contact, service, date) VALUES (?, ?, ?, ?)").run(name, contact, service, date);
};

const getAllBookings = () => {
    return db.prepare("SELECT * FROM bookings ORDER BY created_at DESC").all();
};

module.exports = {
    getAllServices,
    getServiceBySlug,
    saveContactMessage,
    saveBooking,
    getAllBookings
};