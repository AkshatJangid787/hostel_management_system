const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./modules/auth/auth.model');

dotenv.config();

const createFirstAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to Database');

        const adminExists = await User.findOne({ email: 'admin@hostel.com' });
        
        if (adminExists) {
            console.log('Admin already exists in the database.');
            process.exit();
        }

        const admin = new User({
            email: 'admin@hostel.com',
            password: 'admin123',
            role: 'ADMIN'
        });

        await admin.save();
        console.log('First Admin Created Successfully!');
        console.log('Email: admin@hostel.com');
        console.log('Password: admin123');
        
        process.exit();

    } catch (error) {
        console.error('Error creating admin:', error);
        process.exit(1);
    }
};

createFirstAdmin();