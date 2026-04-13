const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
    roomNumber: { 
        type: String, 
        required: true, 
        unique: true 
    },
    block: { 
        type: String, 
        required: true 
    },
    capacity: { 
        type: Number, 
        required: true 
    },
    isAvailable: { 
        type: Boolean, 
        default: true 
    },

    occupants: [{ 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'StudentProfile' 
    }]
}, { timestamps: true });

module.exports = mongoose.model('Room', roomSchema);