require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const connectDB = require('./db');
const taskRouter = require('./routers/task.router');

const app = express();

app.use(cors());

app.use(express.json());

app.use(morgan('dev'));

app.use('/api/tasks', taskRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
    console.log(`Server is running on port: ${PORT}`);
    await connectDB();
});