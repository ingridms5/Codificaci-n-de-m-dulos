const { DataTypes } = require('sequelize');
const sequelize = require('../database/database');
 
const Users = sequelize.define('users', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    fullname: {
        type: DataTypes.STRING(50),
        allowNull: false
    },

    birthdate: {
        type: DataTypes.INTEGER
    },
   
    email: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
   
    password: {
        type: DataTypes.STRING(255)
    },
    
}, {
    timestamps: true
});

 
module.exports = Users;
