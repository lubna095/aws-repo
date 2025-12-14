const z = require("zod");


 exports.usercreateSchema = z.object({

username : z.string(),
email :  z.email(),
password: z.string().min(6),

})
