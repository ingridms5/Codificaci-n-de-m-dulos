require("dotenv").config();

exports.API_PORT = process.env.API_PORT || 4000;
exports.SECRET_KEY = process.env.SECRET_KEY || 'SECRET_KEY';
exports.DATABASE = process.env.DATABASE || 'DATABASE';
exports.BD_USER = process.env.BD_USER || 'root';
exports.BD_PASSWORD = process.env.BD_PASSWORD || '';
exports.BD_HOST = process.env.BD_HOST || 'localhost';
exports.BD_DIALECT = process.env.BD_DIALECT || 'mysql';
exports.BD_PORT = process.env.BD_PORT || 'BD_PORT';
