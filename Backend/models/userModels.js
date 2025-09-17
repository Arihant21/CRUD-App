const mongoose = require('mongoose');
// Create Schema
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,  
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    age:{
        type:Number,
        required:true,
    },
},
     { timestamps:true  // it will create two fields createdAt and updatedAt
     }
);

// Create Model
const User = mongoose.model('User', userSchema);

module.exports = User;