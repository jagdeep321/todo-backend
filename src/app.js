import express from "express";
import cors from 'cors'
import { ConnectDatabse } from "./database/database.js";
import todoRoute from "./routes/todo.route.js";

// env files variable ko access krne k liye
import dotenv from "dotenv";
dotenv .config()


// system public ip
import dns from "dns"; 
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express()
app.use(express.json())
app.use(cors())
const PORT = 9090

ConnectDatabse()

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is running successfully 🚀"
    });
});

app.use("/api/v1/todo",todoRoute)




app.listen(PORT,()=>{
    console.log("server is running on port 9090.........");  
})