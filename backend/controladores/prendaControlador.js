import { Prenda } from '../modelos/prendaModelo.js';

export const obtPrendas = async (req, res) => {
    try {
        const prendas = await Prenda.findAll({
            where: { estado: true, usuario_id: req.usuario.id }
        });
        res.status(200).json(prendas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const insertaPrenda = async (req, res) => {
    try {
        const nueva = await Prenda.create({
            ...req.body,
            usuario_id: req.usuario.id
        });
        res.status(201).json(nueva);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const actualizaPrenda = async (req, res) => {
    try {
        const prenda = await Prenda.findByPk(req.params.id);
        if (!prenda) return res.status(404).json({ error: 'Prenda no encontrada' });

        // Verificar que la prenda sea del usuario logueado
        if (prenda.usuario_id !== req.usuario.id) {
            return res.status(403).json({ error: 'No tienes permiso sobre esta prenda' });
        }

        await prenda.update({ ...req.body, usuario_id: req.usuario.id });
        res.status(200).json(prenda);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const eliminaPrenda = async (req, res) => {
    try {
        const prenda = await Prenda.findByPk(req.params.id);
        if (!prenda) return res.status(404).json({ error: 'Prenda no encontrada' });

        // Verificar que la prenda sea del usuario logueado
        if (prenda.usuario_id !== req.usuario.id) {
            return res.status(403).json({ error: 'No tienes permiso sobre esta prenda' });
        }

        // Eliminación lógica
        await prenda.update({ estado: false });
        res.status(200).json({ mensaje: 'Prenda eliminada lógicamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};