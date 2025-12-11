import express from 'express';
import passport from 'passport';

import authorRoutes from './routes/authorRoutes.js';
import postRoutes from './routes/postRoutes.js';
import authRoutes from './routes/authRoutes.js';

import './config/passport.js'; // importante

const app = express();

app.use(express.json());
app.use(passport.initialize());

// Rutas públicas
app.use('/api/auth', authRoutes);

// Rutas protegidas
app.use('/api/authors', authorRoutes);
app.use('/api/posts', postRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
