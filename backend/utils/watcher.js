import chokidar from 'chokidar';
import { sequelize } from '../config/bd.js';

export const iniciarVigilante = () => {
    // Vigila las carpetas donde está tu código
    const watcher = chokidar.watch(['./controladores', './rutas', './modelos', './index.js'], {
        ignored: /(^|[\/\\])\../, // Ignora archivos ocultos
        persistent: true
    });

    watcher.on('change', async (ruta) => {
        const fecha = new Date().toLocaleString();
        console.log(`🚨 ALERTA: El archivo ${ruta} fue modificado a las ${fecha}`);
        
        try {
            // Guardamos el cambio en la base de datos
            await sequelize.query(
                'INSERT INTO auditoria_codigo (archivo, evento) VALUES (?, ?)',
                { replacements: [ruta, 'Modificación de código'] }
            );
        } catch (error) {
            console.error('Error guardando en auditoría:', error.message);
        }
    });
};