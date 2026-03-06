const express = require('express');
const { nanoid } = require('nanoid');

const app = express();
const port = 3000;

const cors = require("cors");
app.use(cors({
origin: "http://localhost:3001",
methods: ["GET", "POST", "PATCH", "DELETE"],
allowedHeaders: ["Content-Type", "Authorization"],
}));

let products = [
    { id: nanoid(5), name: 'Брелок с котиком', category: 'Украшения', description: 'Красивый брелок', price: '1999', count: '84' },
    { id: nanoid(5), name: 'Брелок с собачкой', category: 'Украшения', description: 'Симпатичный брелок', price: '2999', count: '21' },
    { id: nanoid(5), name: 'Брелок с лисой', category: 'Украшения', description: 'Элегантный брелок', price: '3999', count: '97' },
    { id: nanoid(5), name: 'Брелок с птицей', category: 'Украшения', description: 'Приятный брелок', price: '4999', count: '50' },
    { id: nanoid(5), name: 'Брелок с рыбкой', category: 'Украшения', description: 'Яркий брелок', price: '5999', count: '30' },
    { id: nanoid(5), name: 'Брелок с лошадкой', category: 'Украшения', description: 'Динамичный брелок', price: '6999', count: '15' },
    { id: nanoid(5), name: 'Брелок с ежиком', category: 'Украшения', description: 'Милый брелок', price: '7999', count: '40' },
    { id: nanoid(5), name: 'Брелок с зайцем', category: 'Украшения', description: 'Симпатичный брелок', price: '8999', count: '25' },
    { id: nanoid(5), name: 'Брелок с медвежонком', category: 'Украшения', description: 'Уютный брелок', price: '9999', count: '3' },
    { id: nanoid(5), name: 'Брелок с волком (ауф)', category: 'Украшения', description: 'Мощный брелок', price: '10999', count: '45' },
];

// Middleware для парсинга JSON
app.use(express.json());

// Middleware для логирования запросов
app.use((req, res, next) => {
    res.on('finish', () => {
        console.log(
            `[${new Date().toISOString()}] [${req.method}] ${res.statusCode} ${req.path}`
        );
        if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
            console.log('Body:', req.body);
        }
    });
    next();
});

// Функция-помощник для получения продукта из списка
function findProductOr404(id, res) {
    const product = products.find((p) => p.id == id);
    if (!product) {
        res.status(404).json({ error: 'Product not found' });
        return null;
    }
    return product;
}

// POST /api/products
app.post('/api/products', (req, res) => {
    const { name, category, description, price, count } = req.body;
    const newProduct = {
        id: nanoid(5),
        name: name.trim(),
        category: category.trim(),
        description: description.trim(),
        price: Number(price),
        count: Number(count)
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

// GET /api/products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// GET /api/products/:id
app.get('/api/products/:id', (req, res) => {
    const id = req.params.id;
    const product = findProductOr404(id, res);
    if (!product) return;
    res.json(product);
});

// PATCH /api/products/:id
app.patch('/api/products/:id', (req, res) => {
    const id = req.params.id;
    const product = findProductOr404(id, res);
    if (!product) return;

    const { name, category, description, price, count } = req.body;

    if (
        name === undefined &&
        category === undefined &&
        description === undefined &&
        price === undefined &&
        count === undefined
    ) {
        console.log('Bad request body:', req.body, id);

        return res.status(400).json({
            error: 'Nothing to update'
        });
    }

    if (name !== undefined) product.name = name.trim();
    if (category !== undefined) product.category = category.trim();
    if (description !== undefined) product.description = description.trim();
    if (price !== undefined) product.price = Number(price);
    if (count !== undefined) product.count = Number(count);

    res.json(product);
});

// DELETE /api/products/:id
app.delete('/api/products/:id', (req, res) => {
    const id = req.params.id;
    const exists = products.some((u) => u.id === id);
    if (!exists) return res.status(404).json({ error: 'Product not found' });
    products = products.filter((u) => u.id !== id);
    res.status(204).send();
});

// 404 для всех остальных маршрутов
app.use((req, res) => {
    res.status(404).json({ error: 'Not found' });
});

// Глобальный обработчик ошибок
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// Запуск сервера
app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});