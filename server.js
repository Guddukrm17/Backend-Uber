import http from "http"
import app from "./app.js"

//create port
const port =process.env.PORT||3000;



const server=http.createServer(app)

//listening the port 
server.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
    
});