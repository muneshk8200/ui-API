import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    password:String
})
export const userModel=mongoose.model("userDetails",userSchema)
const dataSchema=new mongoose.Schema({
    name:String,
    status:String
})
export const dataModel=mongoose.model("userdata",dataSchema)