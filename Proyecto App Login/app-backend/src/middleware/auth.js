const jwt = require('jsonwebtoken');
const { verifyToken } = require('./createToken');
const moment = require('moment');
const Users = require('../models/Users');

const checkAuth = async (req, res, next) => {
    try {
        if (!req.headers.authorization || !req.headers.authorization.startsWith('Bearer')) {
            return res.status(401).json({ error: 'Missing or invalid Authorization header' });
        }
        
        const token = req.headers.authorization.split(' ')[1];

        const tokenData = await verifyToken(token);
        if (tokenData.expiredAt < moment().unix()) {
            return res.status(401).json({ error: 'The token has expired' });
        }

        const user = await Users.findByPk(tokenData._id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error(error);
        return res.status(401).json({ error: 'Invalid token' });
    }
};

module.exports = checkAuth;
