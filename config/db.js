const mongoose = require('mongoose');

const connectDB = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('DB connection successful');
    } catch (error) {
        console.error('Error connecting database'+error);
        process.exit(1)
    }
}

module.exports = connectDB