import express from "express";
import 'dotenv/config';
import userRouter from "./routes/user.route.js";
import authRouter from './routes/auth.route.js';
import { errorHandler } from "./libs/middleware.js";
import cookieParser from "cookie-parser";
import cors from 'cors';

const app = express();
const PORT = 8000;

//middleware
app.use(express.json());

// cors => cross origin resourse sharing
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
}));

// cookie parser middleware
app.use(cookieParser());

// Signup authentication form
app.use('api/v1/auth',authRouter);

//api route
app.use("/api/v1/users", userRouter);

// 404 handler
app.use((req, res)=>{
    res.status(404).json({message: "not found"});
});

// error handler
app.use(errorHandler);

// start the express server
app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`);
});