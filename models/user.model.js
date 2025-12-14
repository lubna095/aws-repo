// model/user.model.js

const { Schema, model } = require("mongoose");

// User ke liye schema define karein
const userSchema = new Schema({
    // _id: MongoDB automatically create kar dega (ObjectId type)
    
    // Name field
    username: {
        type: String,        // Data type: String
        required: true,      // Ye field zaroori hai
        // trim: true,          // Extra spaces remove kar dega
        // minlength: 2,        // Minimum 2 characters
        // maxlength: 50        // Maximum 50 characters
    },
    
    // Email field
    email: {
        type: String,
        required: true,
        unique: true,        // Duplicate emails allowed nahi hain
        // lowercase: true,     // Email ko lowercase mein convert karega
        // trim: true,
        // match: [
        //     /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        //     'Please provide a valid email address'
        // ]
    },
    
    // Password field
    password: {
        type: String,
        required: true,
        minlength: 6         // Password kam se kam 6 characters ka hona chahiye
    },
    

    
}, {
    timestamps: true         // createdAt aur updatedAt automatically add hoga
});

// Schema se model banayein
// Collection name: "user_collection"
const user_collection = model("user_collection", userSchema);

// Model ko export karein
module.exports = user_collection;