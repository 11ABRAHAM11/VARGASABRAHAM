// index.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import session from 'express-session'; 
import swaggerUi from 'swagger-ui-express'; 
import { swaggerSpec } from './config/swagger.js'; 
import { conectaBD } from './config/bd.js';
import prendaRutas from './rutas/prendaRutas.js';
import authRutas from './rutas/authRutas.js'; 
import { iniciarVigilante } from './utils/watcher.js';

dotenv.config();
const app = express();

// Detecta automáticamente si estamos en local (XAMPP) o en la nube (Render)
const esProduccion = process.env.NODE_ENV === 'production';

// 1. Confiar en proxy (necesario en Render para HTTPS)
app.set('trust proxy', 1);

// 2. CORS dinámico: en local acepta localhost:5173, en producción acepta Vercel
app.use(cors({
    origin: esProduccion 
        ? 'https://vargasabraham.vercel.app' 
        : ['http://localhost:5173', 'http://localhost:3000'],
    credentials: true
}));

app.use(express.json({ limit: '50mb' }));

// 3. Sesión para el CAPTCHA (adaptada al entorno)
app.use(session({
    secret: 'secreto_captcha',
    resave: false,
    saveUninitialized: true,
    cookie: {
        secure: esProduccion,                       // true en Render (HTTPS), false en local (HTTP)
        sameSite: esProduccion ? 'none' : 'lax',    // 'none' entre dominios, 'lax' en local
        maxAge: 3600000
    }
}));

conectaBD();
iniciarVigilante();

// Rutas
app.use('/api/prendas', prendaRutas);
app.use('/api/auth', authRutas); 

// Documentación Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/', (req, res) => {
    res.json({ mensaje: '¡El backend está funcionando!' });
});

const PUERTO = process.env.PUERTO || 3000;
app.listen(PUERTO, () => {
    console.log(`🚀 Servidor en http://localhost:${PUERTO}`);
    console.log(`📄 Documentación Swagger en http://localhost:${PUERTO}/api-docs`);
});