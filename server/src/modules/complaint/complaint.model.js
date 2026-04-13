const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
    student: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'StudentProfile', 
        required: true 
    },
    title: { 
        type: String, 
        required: true 
    },
    description: { 
        type: String, 
        required: true 
    },
    status: { 
        type: String, 
        enum: ['PENDING', 'IN_PROGRESS', 'RESOLVED'], 
        default: 'PENDING' 
    }
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);