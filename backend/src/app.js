import express from 'express';
import cors from 'cors';
import pdfRoutes from './routes/pdfRoutes.js';

const app = express();

app.use(cors({
    origin:process.env.FRONTEND_URL,
}));
app.use(express.json({limit: "256kb"}));
app.use("/api/resumes", pdfRoutes);

app.get('/api/health',(req,res)=>{
    res.status(200).json({
        success:true,
        message:"API is running"
    })
})
export default app;