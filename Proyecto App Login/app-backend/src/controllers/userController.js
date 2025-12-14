const Users = require('../models/Users');

const UserController = {
    getAllUsers: async (req, res) => {
        try {
            const users = await Users.findAll();
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    getUserById: async (req, res) => {
        try {
            const id = req.params.id;
            const user = await Users.findByPk(id);
            if (!user) {
                res.status(404).json({ message: "User not found" });
            } else {
                res.status(200).json(user);
            }
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    createUser: async (req, res) => {
        try {
            const newUser = await Users.create(req.body);
            res.status(201).json(newUser);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    },

    updateUser: async (req, res) => {
        try {
            const id = req.params.id;
            const [rowsUpdated, [updatedUser]] = await Users.update(req.body, {
                where: { id },
                returning: true
            });
            if (rowsUpdated === 0) {
                res.status(404).json({ message: "User not found" });
            } else {
                res.status(200).json(updatedUser);
            }
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    },

    deleteUser: async (req, res) => {
        try {
            const id = req.params.id;
            const rowsDeleted = await Users.destroy({ where: { id } });
            if (rowsDeleted === 0) {
                res.status(404).json({ message: "User not found" });
            } else {
                res.status(200).json({ message: "User deleted successfully" });
            }
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
};

module.exports = UserController;
