const express = require('express');
const morgan = require('morgan');
const connectDB = require('./config/db');

const app = express();
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminroutes');
const expenseRoutes = require("./routes/expenseroutes");

// DB connect
connectDB();

// middlewares
app.use(express.json());
app.use(morgan('dev'));
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use("/api/expense", expenseRoutes);

app.get('/', (req, res) => {
  res.send('API Running...');
});

module.exports = app;