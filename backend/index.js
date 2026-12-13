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

// 1. ¡CRUCIAL PARA RENDER! Confiar en el proxy para que las cookies viajen seguras
app.set('trust proxy', 1);

// 2. Configurar CORS para aceptar peticiones con cookies desde Vercel
app.use(cors({
    origin: 'https://vargasabraham.vercel.app',
    credentials: true
}));

app.use(express.json({ limit: '50mb' }));

// 3. Configurar la sesión para producción (sameSite: 'none' y secure: true)
app.use(session({
    secret: 'secreto_captcha',
    resave: false,
    saveUninitialized: true,
    cookie: {
        secure: true,      // Requerido en HTTPS (Render usa HTTPS)
        sameSite: 'none',  // Permite enviar la cookie entre dominios distintos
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
    console.log(` Servidor en http://localhost:${PUERTO}`);
    console.log(` Documentación Swagger en http://localhost:${PUERTO}/api-docs`);
});