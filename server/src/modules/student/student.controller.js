const StudentProfile = require('./student.model');

const createProfile = async (req, res) => {
    try {
        const userId = req.user._id; 
        const { firstName, lastName, enrollmentNo, contactNumber, parentContact } = req.body;

        let profile = await StudentProfile.findOne({ user: userId });
        
        let photoUrl = profile ? profile.profilePhoto : "https://img.freepik.com/free-vector/user-circles-set_78370-4704.jpg";

        if (req.file && req.file.path) {
            photoUrl = req.file.path;
        }

        if (profile) {
            // Update existing profile
            profile.firstName = firstName || profile.firstName;
            profile.lastName = lastName || profile.lastName;
            profile.enrollmentNo = enrollmentNo || profile.enrollmentNo;
            profile.contactNumber = contactNumber || profile.contactNumber;
            profile.parentContact = parentContact || profile.parentContact;
            profile.profilePhoto = photoUrl;
            
            await profile.save();

            return res.status(200).json({
                success: true,
                message: "Profile updated successfully",
                data: profile
            });
        }

        // Create new profile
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
            .populate('user', 'email role')
            .populate({
                path: 'room',
                populate: {
                    path: 'occupants',
                    select: 'firstName lastName profilePhoto'
                }
            });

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

const User = require('../auth/auth.model');

const getAllStudents = async (req, res) => {
    try {
        const users = await User.find({ role: 'STUDENT' }).lean();
        const profiles = await StudentProfile.find().lean();
        
        const data = users.map(user => {
            const profile = profiles.find(p => p.user.toString() === user._id.toString());
            if (profile) {
                return { ...profile, user: { email: user.email, _id: user._id } };
            } else {
                return { _id: user._id, user: { email: user.email, _id: user._id }, firstName: null };
            }
        });
        
        res.status(200).json({ success: true, count: data.length, data });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

module.exports = { createProfile, getProfile, getAllStudents };