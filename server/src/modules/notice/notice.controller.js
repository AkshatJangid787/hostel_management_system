const Notice = require('./notice.model');

const createNotice = async (req, res) => {
    try {
        const { title, content, type } = req.body;
        const notice = await Notice.create({
            title,
            content,
            type,
            createdBy: req.user._id
        });
        
        const io = req.app.get('io');
        if (io) {
            io.emit('noticeUpdate', notice);
        }

        res.status(201).json({ success: true, data: notice });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

const getAllNotices = async (req, res) => {
    try {
        const notices = await Notice.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: notices.length, data: notices });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

const deleteNotice = async (req, res) => {
    try {
        const notice = await Notice.findById(req.params.id);
        if (!notice) {
            return res.status(404).json({ message: "Notice not found" });
        }
        await notice.deleteOne();
        
        const io = req.app.get('io');
        if (io) {
            io.emit('noticeUpdate');
        }

        res.status(200).json({ success: true, message: "Notice deleted" });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

module.exports = { createNotice, getAllNotices, deleteNotice };
