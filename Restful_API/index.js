import express from "express"
import dbConnect from "./dbConfig/dbconnect.js";
import router from "./Router/router.js";
const app=express()
app.use(express.json())
dbConnect()

app.use("/API",router)

const PORT=3000;
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
    
})

