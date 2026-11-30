const express = require('express');
const path = require('path');
const cors = require('cors');

const initDatabase = require('./models/initDatabase');
const apiRouter = require('./routes/api');
const db = require('./models/database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

initDatabase();

app.use('/api', apiRouter);

const publicDir = path.join(__dirname, '..', 'public');
app.use(express.static(publicDir));

app.get('/', (req, res) => {
    try {
        const services = db.prepare("SELECT * FROM services").all();
        res.render('index', { services: services });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.get('/service/:slug', (req, res) => {
    try {
        const service = db.prepare("SELECT * FROM services WHERE slug = ?").get(req.params.slug);
        if (!service) {
            return res.status(404).send('Услуга не найдена');
        }
        service.featuresArray = service.features ? service.features.split('\n') : [];
        res.render('service', { service: service });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`);
});