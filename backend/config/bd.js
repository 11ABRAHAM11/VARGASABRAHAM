import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

export const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT || 4000, // Puerto de TiDB
        dialect: 'mysql',
        logging: false,
        dialectOptions: {
            ssl: {
                rejectUnauthorized: true // Obligatorio para TiDB Cloud
            }
        }
    }
);

export const conectaBD = async () => {
    try {
        await sequelize.authenticate();
        console.log(' Conectado a TiDB Cloud correctamente.');
        await sequelize.sync({ alter: false }); 
        console.log(' Modelos sincronizados.');
    } catch (error) {
        console.error(' Error de conexión:', error);
    }
};