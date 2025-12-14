const jwt = require('jsonwebtoken');
const moment = require('moment');
const md5 = require('md5');
const Users = require('../models/Users');
const { SECRET_KEY } = require('../database/config');
const { loginSchema, registerSchema } = require('../schema/authSchema');

const tokenSign = (user) => {
    const payload = {
        _id: user.id,
        createdAt: moment().unix(),
        expiredAt: moment().add(1, 'week').unix()
    };
    return jwt.sign(payload, SECRET_KEY);
};

const AuthController = {
    login: async (req, res) => {
        try {
            const { email, password } = req.body;

            await loginSchema.validate({ username: email, password });

            const user = await Users.findOne({ where: { email } });
            if (!user) {
                return res.status(404).json({ message: 'Incorrect user or password' });
            }
            if (user.password !== md5(password + SECRET_KEY)) {
                return res.status(401).json({ message: 'Incorrect user or password' });
            }
            const token = tokenSign(user);
            res.status(200).json({
                fullname: user.fullname,
                email: user.email,
                birthdate: user.birthdate,
                token
            });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    register: async (req, res) => {
        try {
            const { email,
                password,

                fullname,

                birthdate,
            } = req.body;

            await registerSchema.validate({
                email,
                password,
                fullname,
                birthdate,

            });

            const existingUser = await Users.findOne({ where: { email } });
            if (existingUser) {
                return res.status(400).json({ message: 'User already exists' });
            }
            const newUser = await Users.create({
                email,
                password: md5(password + SECRET_KEY),
                fullname: fullname,
                birthdate,


            });
            const token = tokenSign(newUser);
            res.status(201).json({ token });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
};

module.exports = AuthController;
