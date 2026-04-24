const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./modules/auth/auth.routes');
const studentRoutes = require('./modules/student/student.routes');
const roomRoutes = require('./modules/room/room.routes');
const complaintRoutes = require('./modules/complaint/complaint.routes');
const leaveRoutes = require('./modules/leave/leave.routes');
const feeRoutes = require('./modules/fee/fee.routes');
const swaggerDocs = require('./config/swagger');

const http = require('http');
const { Server } = require('socket.io');

dotenv.config();

connectDB();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: '*', // Allows your frontend to connect
        methods: ['GET', 'POST', 'PUT', 'DELETE']
    }
});
app.set('io', io);


// Middlewares
app.use(cors());
app.use(express.json());
swaggerDocs(app);

app.use('/api/auth', authRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/students', studentRoutes); // Alias for admin queries
app.use('/api/rooms', roomRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/leaves', leaveRoutes);
app.use('/api/fees', feeRoutes);
app.use('/api/notices', require('./modules/notice/notice.routes'));


const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Server is running in development mode on port ${PORT}`);
});
// triggered nodemon restart