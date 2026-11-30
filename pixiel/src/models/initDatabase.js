const db = require('./database');

function initDatabase() {
    try {
        db.exec(`
            CREATE TABLE IF NOT EXISTS services (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slug TEXT UNIQUE NOT NULL,
                title TEXT NOT NULL,
                category TEXT NOT NULL,
                price TEXT NOT NULL,
                image_url TEXT NOT NULL,
                description TEXT,
                content TEXT,
                features TEXT
            )
        `);

        db.exec(`
            CREATE TABLE IF NOT EXISTS bookings (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                contact TEXT NOT NULL,
                service TEXT NOT NULL,
                date TEXT NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        const count = db.prepare("SELECT COUNT(*) as count FROM services").get();
        
        if (count.count === 0) {
            const insert = db.prepare(`
                INSERT INTO services (slug, title, category, price, image_url, description, content, features) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `);
            
            const services = [
                ['designer-haircut', 'Авторская стрижка', 'strizhki', 'от 2 500 ₽', '/img/services/designerHaircut.png', 'Индивидуальный подход к вашей форме.', 'Стрижка в «Пикселе» — это не «подстригите покороче». Это разговор о том, как ты хочешь выглядеть, и точная работа с формой, текстурой и длиной под твой запрос.', 'Консультация: обсуждаем длину, форму, текстуру, укладку\nМытьё головы\nСтрижка (форма, слои, чёлка, текстура — по запросу)\nУкладка и финальная сборка образа\nРекомендации по уходу и стайлингу дома'],
                ['unconventional-haircut', 'Неформатная стрижка', 'strizhki', 'от 3 500 ₽', '/img/services/unconventionalHaircut.png', 'Смелые формы и текстуры.', 'Стрижка для тех, кто не боится экспериментировать. Рваные концы, асимметрия, необычные формы.', 'Консультация\nМытьё головы\nСтрижка\nУкладка\nРекомендации'],
                ['neon-coloring', 'Яркий цвет', 'okrashivanie', 'от 4 500 ₽', '/img/services/neonColoring.png', 'Кислотные и яркие оттенки.', 'Окрашивание в яркие, неоновые цвета. Требует предварительного осветления.', 'Консультация\nОсветление\nТонирование\nУход'],
                ['hidden-coloring', 'Скрытый цвет', 'okrashivanie', 'от 5 000 ₽', '/img/services/hiddenColoring.png', 'Акцентные пряди в глубине волос.', 'Техника окрашивания, при которой яркие пряди скрыты под верхним слоем волос.', 'Консультация\nОсветление прядей\nТонирование\nУкладка'],
                ['pastel-coloring', 'Пастель', 'okrashivanie', 'от 3 500 ₽', '/img/services/pastelColoring.png', 'Нежные пастельные оттенки.', 'Мягкое окрашивание в пастельные тона. Идеально для блонда.', 'Консультация\nТонирование\nУход'],
                ['haircut-coloring', 'Стрижка + окрашивание', 'combo', 'от 6 500 ₽', '/img/services/haircutColoring.png', 'Полное преображение.', 'Комплексная услуга: стрижка и окрашивание за один визит.', 'Консультация\nМытьё\nСтрижка\nОкрашивание\nУкладка'],
                ['haircut-hidden-coloring', 'Стрижка + скрытый цвет', 'combo', 'от 7 000 ₽', '/img/services/haircutHiddenColoring.png', 'Стрижка и акцентный цвет.', 'Сочетание новой формы и скрытых ярких прядей.', 'Консультация\nСтрижка\nСкрытое окрашивание\nУкладка'],
                ['hair-restoration', 'Восстановление волос', 'care', 'от 3 000 ₽', '/img/services/hairRestoration.png', 'Глубокое питание и repair.', 'Интенсивные процедуры для поврежденных волос.', 'Диагностика\nМытьё\nВосстанавливающая маска\nУход'],
                ['scalp-care', 'Уход за кожей головы', 'care', 'от 2 000 ₽', '/img/services/scalpCare.png', 'Пилинг и увлажнение.', 'Профессиональный уход за кожей головы.', 'Диагностика\nПилинг\nМассаж\nМаска'],
                ['colored-strand', 'Цветная прядь', 'experiments', 'от 2 500 ₽', '/img/services/coloredStramd.png', 'Один яркий акцент.', 'Окрашивание одной или нескольких прядей.', 'Консультация\nОсветление\nТонирование'],
                ['temporary-texture', 'Временная текстура', 'experiments', 'от 2 000 ₽', '/img/services/temporaryTexture.png', 'Укладка на выход.', 'Создание текстуры с помощью стайлинга.', 'Укладка\nСтайлинг'],
                ['hairstyle-selection', 'Разбор образа', 'consultation', 'бесплатно при записи / от 500 ₽', '/img/services/hairstyleSelection.png', 'Подбор стиля.', 'Консультация по подбору прически и цвета.', 'Анализ внешности\nПодбор стрижки\nПодбор цвета'],
                ['hair-check', 'Проверка волос', 'consultation', 'от 1 000 ₽', '/img/services/hairCheck.png', 'Диагностика состояния.', 'Оценка состояния волос и кожи головы.', 'Диагностика\nРекомендации по уходу']
            ];

            for (const s of services) {
                insert.run(s[0], s[1], s[2], s[3], s[4], s[5], s[6], s[7]);
            }
        }
    } catch (err) {
        console.error('Ошибка БД:', err.message);
    }
}

module.exports = initDatabase;