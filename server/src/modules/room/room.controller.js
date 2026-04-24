const Room = require('./room.model');
const StudentProfile = require('../student/student.model');

const createRoom = async (req, res) => {
    try {
        const { roomNumber, block, capacity } = req.body;

        const roomExists = await Room.findOne({ roomNumber });
        if (roomExists) {
            return res.status(400).json({ message: "Room number already exists" });
        }

        const room = await Room.create({
            roomNumber,
            block,
            capacity
        });

        res.status(201).json({
            success: true,
            message: "Room created successfully",
            data: room
        });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

const getAllRooms = async (req, res) => {
    try {
        const rooms = await Room.find().populate({
            path: 'occupants',
            populate: { path: 'user', select: 'email' }
        });
        
        res.status(200).json({
            success: true,
            count: rooms.length,
            data: rooms
        });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

const allocateRoom = async (req, res) => {
    try {
        const { roomId, studentProfileId } = req.body;

        const room = await Room.findById(roomId);
        const student = await StudentProfile.findById(studentProfileId);

        if (!room) {
            return res.status(404).json({ message: "Room not found" });
        }
        if (!student) {
            return res.status(404).json({ message: "Student Profile not found" });
        }

        if (room.occupants.length >= room.capacity) {
            return res.status(400).json({ message: `Room ${room.roomNumber} is already full!` });
        }

        if (student.room) {
            return res.status(400).json({ message: "Student is already assigned to a room." });
        }

        room.occupants.push(student._id);
        
        if (room.occupants.length === room.capacity) {
            room.isAvailable = false;
        }
        await room.save();

        student.room = room._id;
        await student.save();

        res.status(200).json({
            success: true,
            message: `Student successfully allocated to Room ${room.roomNumber}`,
            data: {
                student: `${student.firstName} ${student.lastName}`,
                room: room.roomNumber
            }
        });

    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

module.exports = { createRoom, getAllRooms, allocateRoom };