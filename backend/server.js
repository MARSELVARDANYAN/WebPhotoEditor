import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.config.js";
import cors from "cors";
import authRouter from "./routes/auth.router.js";
import userRouter from "./routes/user.router.js";
import removeBgRouter from "./routes/removeBg.router.js";
import socialAuthRouter from "./routes/socialAuth.router.js";
import multer from "multer";


dotenv.config(); 
const app = express();

app.use(express.json());
app.use(cors());

const storage = multer.memoryStorage();
export const upload = multer({ storage });


const PORT = process.env.PORT || 5000; 

app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/removebg', upload.single("image"), removeBgRouter);
app.use('/api/auth', socialAuthRouter);


const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(process.env.PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

    process.on('SIGINT', async () => {
      console.log('\n⛔ SIGINT received. Closing server...');
      await mongoose.connection.close();
      console.log('✅ MongoDB connection closed');
      server.close(() => {
        console.log('🛑 Server shut down');
        process.exit(0);
      });
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err);
    process.exit(1);
  }
};

startServer();

