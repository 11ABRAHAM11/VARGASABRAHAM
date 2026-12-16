import express from 'express';
import { obtPrendas, insertaPrenda, actualizaPrenda, eliminaPrenda } from '../controladores/prendaControlador.js';
import { verificarToken } from '../middlewares/authMiddleware.js';

const rutas = express.Router();

/**
 * @swagger
 * /api/prendas:
 *   get:
 *     summary: Obtener todas las prendas activas del usuario autenticado
 *     tags: [Prendas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de prendas devuelta con éxito
 *       401:
 *         description: Token no proporcionado o inválido
 */
rutas.get('/', verificarToken, obtPrendas);

/**
 * @swagger
 * /api/prendas:
 *   post:
 *     summary: Registrar una nueva prenda para el usuario autenticado
 *     tags: [Prendas]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: Polera Negra
 *               tipo:
 *                 type: string
 *                 example: Polera
 *               color:
 *                 type: string
 *                 example: Negro
 *               temporada:
 *                 type: string
 *                 example: Invierno
 *               abrigo:
 *                 type: integer
 *                 example: 3
 *     responses:
 *       201:
 *         description: Prenda creada
 */
rutas.post('/', verificarToken, insertaPrenda);

/**
 * @swagger
 * /api/prendas/{id}:
 *   put:
 *     summary: Actualizar una prenda existente del usuario autenticado
 *     tags: [Prendas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               tipo:
 *                 type: string
 *               color:
 *                 type: string
 *               temporada:
 *                 type: string
 *               abrigo:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Prenda actualizada
 *       403:
 *         description: No tienes permiso sobre esta prenda
 */
rutas.put('/:id', verificarToken, actualizaPrenda);

/**
 * @swagger
 * /api/prendas/{id}:
 *   delete:
 *     summary: Eliminar lógicamente una prenda del usuario autenticado
 *     tags: [Prendas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Prenda eliminada
 *       403:
 *         description: No tienes permiso sobre esta prenda
 */
rutas.delete('/:id', verificarToken, eliminaPrenda);

export default rutas;