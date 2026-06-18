const express = require('express');
const userController = require('../controllers/transactionCtrl');
const isAuth = require('../middleware/isAuth');


const transactionRouter = express.Router();

transactionRouter.post('/lists', isAuth, transacaCtioncontroller.getfilteredTransactions);
transactionRouter.post('/create,isAuth,transactionController.create);')

