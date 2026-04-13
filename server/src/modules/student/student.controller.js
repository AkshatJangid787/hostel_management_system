const StudentProfile = require('./student.model');

const createProfile = async (req, res) => {
    try {
        const userId = req.user._id; 
        const { firstName, lastName, enrollmentNo, contactNumber, parentContact } = req.body;

        let profile = await StudentProfile.findOne({ user: userId });
        if (profile) {
            return res.status(400).json({ message: "Profile already exists." });
        }

        let photoUrl = "https://img.freepik.com/free-vector/user-circles-set_78370-4704.jpg";

        if (req.file && req.file.path) {
            photoUrl = req.file.path;
        }

        profile = await StudentProfile.create({
            user: userId,
            firstName,
            lastName,
            enrollmentNo,
            contactNumber,
            parentContact,
            profilePhoto: photoUrl
        });

        res.status(201).json({
            success: true,
            message: "Profile created successfully",
            data: profile
        });

    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

const getProfile = async (req, res) => {
    try {
        const profile = await StudentProfile.findOne({ user: req.user._id })
            .populate('user', 'email role');

        if (!profile) {
            return res.status(404).json({ message: "Profile not found. Please create one." });
        }

        res.status(200).json({
            success: true,
            data: profile
        });

    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

module.exports = { createProfile, getProfile };