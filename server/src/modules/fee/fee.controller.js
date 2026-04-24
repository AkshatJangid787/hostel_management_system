const FeeRecord = require('./fee.model');
const StudentProfile = require('../student/student.model');


const createFeeRecord = async (req, res) => {
    try {
        const { studentId, feeType, totalAmount, dueDate } = req.body;

        const fee = await FeeRecord.create({
            student: studentId,
            feeType,
            totalAmount,
            dueDate
        });

        res.status(201).json({ success: true, message: "Fee record created", data: fee });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};


const recordPayment = async (req, res) => {
    try {
        const { amountToPay } = req.body;
        const fee = await FeeRecord.findById(req.params.id);

        if (!fee) return res.status(404).json({ message: "Fee record not found" });

        fee.paidAmount += amountToPay;

        if (fee.paidAmount >= fee.totalAmount) {
            fee.status = 'PAID';
            fee.paidAmount = fee.totalAmount;
        } else if (fee.paidAmount > 0) {
            fee.status = 'PARTIAL';
        }

        await fee.save();

        res.status(200).json({ success: true, message: "Payment recorded successfully", data: fee });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};


const getMyFees = async (req, res) => {
    try {
        const profile = await StudentProfile.findOne({ user: req.user._id });
        if (!profile) return res.status(404).json({ message: "Profile not found" });

        const fees = await FeeRecord.find({ student: profile._id }).sort({ dueDate: 1 });
        
        res.status(200).json({ success: true, count: fees.length, data: fees });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

const getAllFees = async (req, res) => {
    try {
        const fees = await FeeRecord.find()
            .populate({
                path: 'student',
                populate: { path: 'user', select: 'email' }
            })
            .sort({ createdAt: -1 });
        
        res.status(200).json({ success: true, count: fees.length, data: fees });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

const deleteFee = async (req, res) => {
    try {
        const fee = await FeeRecord.findById(req.params.id);
        if (!fee) return res.status(404).json({ message: "Fee record not found" });

        await fee.deleteOne();
        res.status(200).json({ success: true, message: "Fee record deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

module.exports = { createFeeRecord, recordPayment, getMyFees, getAllFees, deleteFee };