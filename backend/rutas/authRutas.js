import express from 'express';
import { 
    obtenerCaptcha, registrarUsuario, loginUsuario, 
    olvidePassword, resetPassword, logoutUsuario 
} from '../controladores/authControlador.js';
import { verificarToken } from '../middlewares/authMiddleware.js';

const rutas = express.Router();

/**
 * @swagger
 * /api/auth/registro:
 *   post:
 *     summary: Registrar un nuevo usuario
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: Abraham
 *               email:
 *                 type: string
 *                 example: abraham@test.com
 *               password:
 *                 type: string
 *                 example: Admin123!
 *     responses:
 *       201:
 *         description: Usuario creado exitosamente
 */
rutas.post('/registro', registrarUsuario);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Iniciar sesión en el sistema
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: abraham@test.com
 *               password:
 *                 type: string
 *                 example: Admin123!
 *               captchaTexto:
 *                 type: string
 *                 example: "AB12"
 *     responses:
 *       200:
 *         description: Login exitoso (devuelve token)
 */
rutas.post('/login', loginUsuario);

rutas.get('/captcha', obtenerCaptcha);
rutas.post('/olvide-password', olvidePassword);
rutas.post('/reset-password', resetPassword);

/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: Cerrar sesión y registrar salida
 *     tags: [Autenticación]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sesión cerrada
 */
rutas.post('/logout', verificarToken, logoutUsuario);

export default rutas; // <--- ESTA LÍNEA ES VITAL