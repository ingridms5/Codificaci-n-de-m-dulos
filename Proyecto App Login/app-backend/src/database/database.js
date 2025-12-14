const Sequelize = require('sequelize');

const { BD_PORT, DATABASE, BD_USER, BD_HOST, BD_PASSWORD, BD_DIALECT } = require('./config');


const db = new Sequelize(DATABASE, BD_USER, BD_PASSWORD, {
  host: BD_HOST,
  dialect: BD_DIALECT,
  port: BD_PORT,
  define: {
    freezeTableName: true,
  }
});

module.exports = db;
