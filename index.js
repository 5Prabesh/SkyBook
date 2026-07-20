const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const app = express();
app.use(express.json())

const cookieParser = require('cookie-parser')
app.use(cookieParser())




const errorHandler = require('./middlewares/errorHandler');
//routes
const userRoutes = require('./routes/UserRoutes')







const connectDB = require('./config/db');
connectDB();

//routes
app.use('/api/user/auth', userRoutes);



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