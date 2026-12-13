import { DataTypes } from 'sequelize';
import { sequelize } from '../config/bd.js';

export const Prenda = sequelize.define('prendas', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    usuario_id: { type: DataTypes.INTEGER, defaultValue: 1 },
    nombre: { type: DataTypes.STRING(100), allowNull: false },
    tipo: { type: DataTypes.STRING(50), allowNull: false },
    color: { type: DataTypes.STRING(50) },
    temporada: { type: DataTypes.STRING(50) },
    abrigo: { type: DataTypes.INTEGER },
    imagen: { type: DataTypes.TEXT('long') },
    estado: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
    timestamps: true,
    tableName: 'prendas'
});