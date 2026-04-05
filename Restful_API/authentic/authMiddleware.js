import jwt from "jsonwebtoken"

const authMiddleware = (req,res,next) => {
 if(!req.headers.authorization){
    return res.json({
        success:false,
        code:404,
        message:"Token is required",
        data:"",
        error:true
    })
 }
 const rowtoken=req?.headers?.authorization?.split(" ")
 const token = rowtoken[1];
 jwt.verify(token,"jwt_secret",(err,decode)=>{
    if(err){
       return res.json({
        success:false,
        code:400,
        message:"Invalid or expired Token",
        data:"",
        error:true
       })
    }
    else{
        req.user=decode;
        next()
    }
 })
}

export default authMiddleware
