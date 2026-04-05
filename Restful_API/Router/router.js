import express from "express";
import { deleteController, gtController, LoginController, ptController, putController, regController } from "../controller/controller.js";
import authMiddleware from "../authentic/authMiddleware.js";

const router=express.Router()
router.post("/regAPI",regController)
router.post("/loginAPI",LoginController)
router.post("/postTask",authMiddleware,ptController)
router.get("/getTask",authMiddleware,gtController)
router.put("/putTask/:_id",authMiddleware,putController)
router.delete("/deleteTask/:_id",authMiddleware,deleteController)


export default router