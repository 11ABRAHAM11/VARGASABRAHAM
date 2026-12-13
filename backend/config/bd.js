import { Sequelize } from 'sequelize';

// Configuración de SQLite
export const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite', // Se creará un archivo con este nombre automáticamente
    logging: false
});

export const conectaBD = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Conectado a SQLite correctamente.');
        
        // alter: true hace que cree las tablas solitas si no existen
        await sequelize.sync({ alter: true }); 
        console.log('✅ Modelos y tablas sincronizados.');
    } catch (error) {
        console.error('❌ Error de conexión:', error);
    }
};