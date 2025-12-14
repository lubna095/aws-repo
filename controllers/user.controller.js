const db = require("../db/connection")
const user_collection = require("../models/user.model")




exports.createUserFunction = async (req,res)=>{
    // try{
    const {username, email, password} = req.body
    
    // check user in db
     const existinguser=   await user_collection.findOne({email})
     if(existinguser){
       return res.status(400).json({error:"user already exist with this email"})
   }
   
   // create user in db
    const userdb = await user_collection.create({
        username: username,
        email: email,
        password: password
    })
        return  res.status(201).json({status:"create user successfully", data: userdb});
//     }catch(error){
//            return  res.status(500).json({error:error});
// }

}