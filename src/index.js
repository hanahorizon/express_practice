import express from 'express';
import dotenv from 'dotenv';
import mongoose from "mongoose";

dotenv.config();

const app = express();


app.get("/", (req, res) =>{
    res.send("hello from the server")
})

const PORT = process.env.PORT || 3000;




const MONGODB_URI = process.env.MONGODB_URI;
// console.log("MONGODB_URI", MONGODB_URI);

mongoose.connect(MONGODB_URI)

.then(() =>{
    console.log("databse connected successfully");

    app.listen(PORT, ()=>{
        console.log(`server is running on the port ${PORT}`);
    });

})
.catch((error)=>{
  console.error(error.message)
})

