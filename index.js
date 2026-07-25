const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const app = express();
app.use(express.json())

const cookieParser = require('cookie-parser')
app.use(cookieParser())




const errorHandler = require('./middlewares/errorHandler');
//routes
const authRoutes = require('./routes/authRoutes')
const userRoutes = require('./routes/userRoutes')
const adminRoutes = require('./routes/adminRoutes')
const ticketRoutes = require('./routes/ticketRoutes')







const connectDB = require('./config/db');
connectDB();

//routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/tickets', ticketRoutes)



app.use(errorHandler);

app.use('/api/health', (req, res) => {
    res.status(200).json({
        message: 'API is working'
    })
})

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log('Server is running on PORT' + PORT);
});