// middlewares/authMiddleware.js
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export const verificarToken = (req, res, next) => {
    // Buscamos el token en los headers de la petición
    const token = req.header('Authorization');
    
    if (!token) {
        return res.status(401).json({ error: 'Acceso denegado. Token no proporcionado.' });
    }

    try {
        // Quitamos la palabra "Bearer " si viene incluida
        const tokenLimpio = token.replace('Bearer ', '');
        
        // Verificamos que el token sea válido y no haya expirado
        const verificado = jwt.verify(tokenLimpio, process.env.JWT_SECRET);
        
        // Guardamos los datos del usuario en la petición para usarlos en el controlador (como el ID)
        req.usuario = verificado; 
        
        // Damos paso al controlador
        next(); 
    } catch (error) {
        res.status(401).json({ error: 'Token inválido o expirado' });
    }
};