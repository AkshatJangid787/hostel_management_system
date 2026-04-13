const mongoose = require('mongoose');

const feeSchema = new mongoose.Schema({
    student: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'StudentProfile', 
        required: true 
    },
    feeType: { 
        type: String, 
        required: true
    },
    totalAmount: { 
        type: Number, 
        required: true 
    },
    paidAmount: { 
        type: Number, 
        default: 0 
    },
    dueDate: { 
        type: Date, 
        required: true 
    },
    status: { 
        type: String, 
        enum: ['UNPAID', 'PARTIAL', 'PAID'], 
        default: 'UNPAID' 
    }
}, { timestamps: true });

module.exports = mongoose.model('FeeRecord', feeSchema);