const mongoose = require('mongoose');

const leaveSchema = new mongoose.Schema({
    student: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'StudentProfile', 
        required: true 
    },
    reason: { 
        type: String, 
        required: true 
    },
    departureDate: { 
        type: Date, 
        required: true 
    },
    returnDate: { 
        type: Date, 
        required: true 
    },
    status: { 
        type: String, 
        enum: ['PENDING', 'APPROVED', 'REJECTED'], 
        default: 'PENDING' 
    }
}, { timestamps: true });

module.exports = mongoose.model('LeaveRequest', leaveSchema);