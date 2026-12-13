import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite',
    logging: false
});

export const conectaBD = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Conectado a SQLite correctamente.');
        await sequelize.sync({ alter: true }); 
        console.log('✅ Modelos y tablas sincronizados.');
    } catch (error) {
        console.error('❌ Error de conexión:', error);
    }
};