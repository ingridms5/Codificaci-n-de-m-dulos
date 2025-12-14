const { Router } = require('express');
const router = Router();
const checkAuth = require('./../middleware/auth')
const authRoutes = require('./authRoutes');
const usersRoutes = require('./usersRoutes');





router.use('/auth', authRoutes);
router.use('/users', checkAuth, usersRoutes);





module.exports = router;