import express from "express";
import helmet from "helmet";
import dotenv from 'dotenv';

dotenv.config()
const app = express();

app.use(helmet());

app.use(express.json());

app.get('/health',(req,res)=>{
    res.status(200).json({
        service:'auth-service',
        status:'UP',
        timestamp: new Date().toISOString()
    })
})

app.get('/info',(req,res)=>{
    res.json({
        service: 'Auth service',
        version: '1.0.0',
        message: 'Auth Service is running'
    })
});

export default app;