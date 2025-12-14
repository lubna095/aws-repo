const { usercreateSchema} =require("../validators/user.validationrschema")

exports.userValidationMiddleware = (req, res ,next)=>{

    usercreateSchema.parse(req.body)
    
    next()
}