import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import mongoose from 'mongoose'
import errorHandler from './middleware/errorHandler.js';
import route from './route/index.js';

dotenv.config();

const app = express();
const port = 8080;
const databaseUrl = process.env.DATABASE_URL

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["POST","GET","PUT","PATCH","DELETE"],
    allowedHeaders: ['content-type','Authorization']
}))

app.use(express.json());


app.use("/iktech",route)
app.use(errorHandler);

const server = app.listen(port,()=>{
    console.log(`server is running at http://localhost:${port}`)
})

mongoose.connect(databaseUrl).then(()=>console.log("DB connected")).catch(err => console.log(err.message));