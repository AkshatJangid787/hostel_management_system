const mongoose = require('mongoose');

const studentProfileSchema = new mongoose.Schema({
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true, 
        unique: true 
    },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    enrollmentNo: { type: String, required: true, unique: true },
    contactNumber: { type: String, required: true },
    parentContact: { type: String, required: true },
    
    profilePhoto: { 
        type: String,
    },

    room: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Room' 
    }
}, { timestamps: true });

module.exports = mongoose.model('StudentProfile', studentProfileSchema);