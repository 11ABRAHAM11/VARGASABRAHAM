import express from 'express';
import { obtPrendas, insertaPrenda, actualizaPrenda, eliminaPrenda } from '../controladores/prendaControlador.js';

const rutas = express.Router();

/**
 * @swagger
 * /api/prendas:
 *   get:
 *     summary: Obtener todas las prendas activas
 *     tags: [Prendas]
 *     responses:
 *       200:
 *         description: Lista de prendas devuelta con éxito
 */
rutas.get('/', obtPrendas);

/**
 * @swagger
 * /api/prendas:
 *   post:
 *     summary: Registrar una nueva prenda
 *     tags: [Prendas]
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
rutas.post('/', insertaPrenda);

/**
 * @swagger
 * /api/prendas/{id}:
 *   put:
 *     summary: Actualizar una prenda existente
 *     tags: [Prendas]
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
 */
rutas.put('/:id', actualizaPrenda);

/**
 * @swagger
 * /api/prendas/{id}:
 *   delete:
 *     summary: Eliminar lógicamente una prenda
 *     tags: [Prendas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Prenda eliminada
 */
rutas.delete('/:id', eliminaPrenda);

export default rutas;