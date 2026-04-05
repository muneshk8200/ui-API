import mongoose from "mongoose"

const dbConnect=async()=>{
const conn=await mongoose.connect("mongodb://localhost:27017/Earnest")
if(conn){
    console.log("database is connected");
    
}
}
export default dbConnect;