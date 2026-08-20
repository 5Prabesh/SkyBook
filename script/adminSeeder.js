const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/UserModel');


const seedAdmin = async() => {
    try {

        await mongoose.connect(process.env.MONGO_URL)
        console.log('Mongodb connected')

        const existingAdmin = await User.findOne({
            role:'Admin'
        })

        if(existingAdmin){
            console.log('Admin already exists');
            process.exit()
        }

        const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

        await User.create({
            name: 'Super Admin', 
            email: process.env.ADMIN_EMAIL, 
            password: hashedPassword, 
            role: 'Admin'
        })

        console.log('Admin Created Successfully');
        process.exit(0)

    } catch (error) {
        console.log(error);
        process.exit(1)
    }
}

seedAdmin();

