// Inititalize express + global middleware
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import healthRouter from './modules/health/index.js'; 
import movieRouter from './modules/movies/index.js'

// Import module routers 
import dotenv from 'dotenv'; 
dotenv.config();

const app = express(); 

// Global Middleware
app.use(cors());
app.use(bodyParser.json()); 


app.use('/api/health', healthRouter); 
app.use('/api/movies', movieRouter);


app.get('/', (req, res) => {
    res.json({message: 'CineTrack API is running!'});
})

export default app;