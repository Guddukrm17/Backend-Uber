import express from "express"
import dotenv from "dotenv"
import cors from "cors"


//express in app
const app=express();

//create env file
dotenv.config({
    path:'./.env'
});

//create cors
app.use(cors());




app.get("/",(req,res)=>{
    res.send("Hello World Guddu")
})


export default app;