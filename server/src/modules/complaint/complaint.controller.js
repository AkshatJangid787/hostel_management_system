const Complaint = require('./complaint.model');
const StudentProfile = require('../student/student.model');


const createComplaint = async (req, res) => {
    try {
        const { title, description } = req.body;

        const profile = await StudentProfile.findOne({ user: req.user._id });
        if (!profile) {
            return res.status(404).json({ message: "Student profile not found. Please create profile first." });
        }

        const complaint = await Complaint.create({
            student: profile._id,
            title,
            description
        });

        const io = req.app.get('io');
        if (io) {
            io.emit('complaintUpdate', complaint);
        }

        res.status(201).json({ success: true, message: "Complaint registered", data: complaint });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};


const getMyComplaints = async (req, res) => {
    try {
        const profile = await StudentProfile.findOne({ user: req.user._id });
        
        const complaints = await Complaint.find({ student: profile._id }).sort({ createdAt: -1 }); // Nayi upar aayegi
        
        res.status(200).json({ success: true, count: complaints.length, data: complaints });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};


const getAllComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find()
            .populate({
                path: 'student',
                populate: [
                    { path: 'room', select: 'roomNumber block' },
                    { path: 'user', select: 'email' }
                ]
            })
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, count: complaints.length, data: complaints });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};


const updateComplaintStatus = async (req, res) => {
    try {
        const { status } = req.body;
        
        const complaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!complaint) return res.status(404).json({ message: "Complaint not found" });

        const io = req.app.get('io');
        if (io) {
            io.emit('complaintUpdate', complaint);
        }

        res.status(200).json({ success: true, message: "Status updated", data: complaint });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

module.exports = { createComplaint, getMyComplaints, getAllComplaints, updateComplaintStatus };