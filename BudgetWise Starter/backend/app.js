const express = require('express');
const errorhandler = require('./middleware/errorHandler');
const userRouter = require('./routes/userRouter');
const transactionRouter = require('./routes/transactionRouter');

const app = express();

app.use('/api/v1/users', userRouter);
app.use('/api/v1/transactions', transactionRouter);
app.use(errorhandler);

const port = 3000;

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});