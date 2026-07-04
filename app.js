require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const mongoose = require('mongoose');
const errorHandler = require('./src/middleware/errorHandler');
const profileRoutes = require('./src/routes/profileRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Security ─────────────────────────────────────────────────
app.use(helmet());
app.use(cors());

// ── Middleware ────────────────────────────────────────────────
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── API Info ─────────────────────────────────────────────────
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'FinCore Profile REST API',
        version: 'v1',
        developer: 'Ayotunde Akinwumi — Planmsys Ltd',
        endpoints: {
            getAll:  'GET    /api/v1/profiles',
            getOne:  'GET    /api/v1/profiles/:id',
            create:  'POST   /api/v1/profiles',
            update:  'PUT    /api/v1/profiles/:id',
            delete:  'DELETE /api/v1/profiles/:id',
            search:  'GET    /api/v1/profiles/search?name=',
        },
    });
});

// ── Routes ────────────────────────────────────────────────────
app.use('/api/v1/profiles', profileRoutes);

// ── 404 Handler ───────────────────────────────────────────────
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: `Route not found: ${req.method} ${req.originalUrl}`,
    });
});

// ── Global Error Handler ──────────────────────────────────────
app.use(errorHandler);

// ── MongoDB + Start Server ────────────────────────────────────
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://akinzsoft:Password1@mandera-cluster.tqzpyhv.mongodb.net/profiles?appName=mandera-cluster&retryWrites=true&w=majority';

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('✅ Connected to MongoDB — profiles database');
        app.listen(PORT, () => {
            console.log(`
╔══════════════════════════════════════════════╗
║   FinCore Profile API — Running              ║
║                                              ║
║   Base URL : http://localhost:${PORT}            ║
║   Profiles : http://localhost:${PORT}/api/v1/profiles║
║                                              ║
║   Developer: Ayotunde Akinwumi               ║
║   Company  : Planmsys Ltd                   ║
╚══════════════════════════════════════════════╝
            `);
        });
    })
    .catch((err) => {
        console.error('❌ MongoDB connection error:', err.message);
        process.exit(1);
    });