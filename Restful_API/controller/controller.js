import { userModel,dataModel } from "../model/userModel.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
export const regController=async(req,res)=>{
    try{
        const {name,email,password}=req.body
        const isExist=await userModel.findOne({email});
        if(isExist){
            res.json({
                success:false,
                code:400,
                message:"user already exists",
                code:isExist,
                error:true
            })
        }else{
            const hashPassword=await bcrypt.hash(password,10)
            const data=new userModel({name,email,password: hashPassword })
            const result=await data.save()
            res.json({
                success:true,
                code:200,
                message:"user Register successfully",
                code :result,
                error:false
            })
        }
    }
    catch(err){
        res.json({
            success:false,
            code:500,
            message:"internal server error",
            data:[],
            error:true
        })
    }
  
}
export const LoginController=async(req,res)=>{
    try{
        const {email,password}=req.body
        const data=await userModel.findOne({email});
        if(data){
            const isMatch= await bcrypt.compare(password,data.password)
            if(isMatch){
                const payload={email:data.email}
                const token = jwt.sign(payload,"jwt_secret",{expiresIn:"24h"})
                res.json({
                    success:true,
                    code:200,
                    message:"Login successfully",
                    data:data,token,
                    error:false
                })
            }
            else{
                res.json({
                    success:false,
                    code:400,
                    message:"invalid cridentiale login Failed",
                    data:"",
                    error:true
                })
            }

        }else{
            res.json({
                success:false,
                code:404,
                message:"user not found",
                data:'',
                error:true
            })
        }
    }
    catch(err){
        res.json({
            success:false,
            code:500,
            message:"internal server error",
            data:[],
            error:true
        })
    }
  
}
export const ptController=async(req,res)=>{
    try{
        const {name,status}=req.body
        const isExist=await dataModel.findOne({name});
        if(isExist){
            res.json({
                success:false,
                code:400,
                message:"user already exists",
                code:isExist,
                error:true
            })
        }else{
            
            const data=new dataModel({name,status })
            const result=await data.save()
            res.json({
                success:true,
                code:200,
                message:"data created successfully",
                code :result,
                error:false
            })
        }
    }
    catch(err){
        res.json({
            success:false,
            code:500,
            message:"internal server error",
            data:[],
            error:true
        })
    }
  
}
export const gtController=async(req,res)=>{
    try{
        const isExist=await dataModel.find();
            res.json({
                success:true,
                code:200,
                message:"all data fetched",
                code:isExist,
                error:false
            })
    }
    catch(err){
        res.json({
            success:false,
            code:500,
            message:"internal server error",
            data:[],
            error:true
        })
    }
  
}
export const putController=async(req,res)=>{
    try{
        const {_id}=req.params
        const{name,status}=req.body
        const isExist=await dataModel.updateOne({_id},{$set:{name,status}});
            res.json({
                success:true,
                code:200,
                message:"update successfully",
                code:isExist,
                error:false
            })
    }
    catch(err){
        res.json({
            success:false,
            code:500,
            message:"internal server error",
            data:[],
            error:true
        })
    }
  
}
export const deleteController=async(req,res)=>{
    try{
        const {_id}=req.params
        
        const isExist=await dataModel.deleteOne({_id});
            res.json({
                success:true,
                code:200,
                message:"delete successfully",
                code:isExist,
                error:false
            })
    }
    catch(err){
        res.json({
            success:false,
            code:500,
            message:"internal server error",
            data:[],
            error:true
        })
    }
  
}

