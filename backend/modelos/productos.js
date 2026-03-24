const { DataTypes } = require('sequelize');
const sequelize = require('../db/conexion');

const Productos = sequelize.define('Productos', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nombre: {
        type: DataTypes.STRING
    },
    descripcion: {
        type: DataTypes.TEXT
    },
    precio: {
        type: DataTypes.DECIMAL(10, 2)
    },
    estado: {
        type: DataTypes.STRING
    },
    categoria: {
        type: DataTypes.STRING
    },
    foto: {
        type: DataTypes.TEXT
    }
}, {
    tableName: 'productos',
    timestamps: false
});

module.exports = Productos;