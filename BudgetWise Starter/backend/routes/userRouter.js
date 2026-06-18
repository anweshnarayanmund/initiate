const express = require('express');
const isAuth = require('../middleware/isAuth');
const userControl = require('../controllers/usersCtrl');

const userrouter = express.Router();

userrouter.post('/register', usersController.register);
userrouter.post('/login', usersController.login);

userrouter.get('/profile', isAuth, usersController.Profile);

userrouter.put('/change-password', isAuth, usersController.changeUserPassword);
userrouter.put('/update-profile', isAuth, usersController.updateUserProfile);

module.exports = userrouter;