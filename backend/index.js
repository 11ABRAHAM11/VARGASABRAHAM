// index.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import session from 'express-session'; 
import swaggerUi from 'swagger-ui-express'; // <-- NUEVO
import { swaggerSpec } from './config/swagger.js'; // <-- NUEVO
import { conectaBD } from './config/bd.js';
import prendaRutas from './rutas/prendaRutas.js';
import authRutas from './rutas/authRutas.js'; 
import { iniciarVigilante } from './utils/watcher.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Configuración de sesión para el CAPTCHA
app.use(session({
    secret: 'secreto_captcha',
    resave: false,
    saveUninitialized: true
}));

conectaBD();
iniciarVigilante();

// Rutas
app.use('/api/prendas', prendaRutas);
app.use('/api/auth', authRutas); 

// 👇 RUTA PARA VER LA DOCUMENTACIÓN SWAGGER
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/', (req, res) => {
    res.json({ mensaje: '¡El backend está funcionando!' });
});

const PUERTO = process.env.PUERTO || 3000;
app.listen(PUERTO, () => {
    console.log(`🚀 Servidor en http://localhost:${PUERTO}`);
    console.log(`📄 Documentación Swagger en http://localhost:${PUERTO}/api-docs`); // <-- NUEVO
});