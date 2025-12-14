const express =require("express");
const router = express.Router();
const {userValidationMiddleware} =require("../middlewares/user.middleware")
const {createUserFunction}= require("../controllers/user.controller")



router.post("/create",userValidationMiddleware, createUserFunction);



module.exports= router