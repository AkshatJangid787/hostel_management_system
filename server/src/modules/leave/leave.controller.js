const LeaveRequest = require('./leave.model');
const StudentProfile = require('../student/student.model');


const applyLeave = async (req, res) => {
    try {
        const { reason, departureDate, returnDate } = req.body;

        const profile = await StudentProfile.findOne({ user: req.user._id });
        if (!profile) return res.status(404).json({ message: "Profile not found" });

        const leave = await LeaveRequest.create({
            student: profile._id,
            reason,
            departureDate,
            returnDate
        });

        const io = req.app.get('io');
        if (io) {
            io.emit('leaveUpdate', leave);
        }

        res.status(201).json({ success: true, message: "Leave request submitted", data: leave });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};


const getMyLeaves = async (req, res) => {
    try {
        const profile = await StudentProfile.findOne({ user: req.user._id });
        const leaves = await LeaveRequest.find({ student: profile._id }).sort({ createdAt: -1 });
        
        res.status(200).json({ success: true, count: leaves.length, data: leaves });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};


const getAllLeaves = async (req, res) => {
    try {
        const leaves = await LeaveRequest.find()
            .populate({
                path: 'student',
                populate: [
                    { path: 'room', select: 'roomNumber block' },
                    { path: 'user', select: 'email' }
                ]
            })
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, count: leaves.length, data: leaves });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};


const updateLeaveStatus = async (req, res) => {
    try {
        const { status } = req.body;
        
        const leave = await LeaveRequest.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!leave) return res.status(404).json({ message: "Leave request not found" });

        const io = req.app.get('io');
        if (io) {
            io.emit('leaveUpdate', leave);
        }

        res.status(200).json({ success: true, message: `Leave ${status.toLowerCase()} successfully`, data: leave });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

module.exports = { applyLeave, getMyLeaves, getAllLeaves, updateLeaveStatus };