import express from "express";
import cors from 'cors';
import helmet from "helmet";
import dotenv from 'dotenv';
import { createProxyMiddleware } from "http-proxy-middleware";

dotenv.config();

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:4200'
})
);
app.use('/api/auth',createProxyMiddleware({
    target: process.env.AUTH_SERVICE_URL || 'http://localhost:3001',
    changeOrigin: true,
    proxyTimeout: 5000,
    timeout: 6000,
    on:{
        error:(_err,_req,res)=>{
            if('writeHead' in res && !res.headersSent){
                res.writeHead(502,{
                    "content-type":'application/json'
                });
                res.end(JSON.stringify({
                    message: 'Auth Service unavailable'
                }))
            }
        }
    }
}))
app.use(express.json());

app.get('/', (req,res)=>{
    res.status(200).json({
        message: 'Welcome to smartorder API gateway'
    })
});

app.get('/health', (req,res)=>{
    res.status(200).json({
        service:'api-gateway',
        status: 'UP',
        timeStamp: new Date().toISOString()
    })
});

export default app;

