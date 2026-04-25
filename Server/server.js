import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv/config';
import cookieParser from 'cookie-parser';
import connectdb from './config/mongodb.js'
import authRoutes from './routes/authRoutes.js';
import userRouter from './routes/userRoutes.js';

const app = express();
const port = process.env.PORT || 4000;
connectdb

app.use(express.json());
app.use(cookieParser());
app.use(cors({credentials: true}));

// API Endpoints
app.get('/', (req, res) => res.send("API is working"))
app.use('/api/auth', authRoutes)
app.use('/api/user', userRouter)

app.listen(port, ()=> {
    console.log(`Server is started on PORT: ${PORT}`)
})