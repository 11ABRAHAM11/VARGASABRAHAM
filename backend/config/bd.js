import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

export const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT || 3306,
        dialect: 'mysql',
        logging: false
    }
);

export const conectaBD = async () => {
    try {
        await sequelize.authenticate();
        console.log(' Conectado a MySQL (XAMPP) correctamente.');
        await sequelize.sync({ alter: false }); 
        console.log(' Modelos y tablas sincronizados.');
    } catch (error) {
        console.error(' Error de conexión:', error);
    }
};