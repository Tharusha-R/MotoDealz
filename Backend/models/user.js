const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const Joi = require('joi');
const passwordComplexity = require('joi-password-complexity');

const userSchema = new mongoose.Schema({
    firstName:{ type:String, required:true},
    lastName:{ type:String, required:true},
    phone:{type:String, required:true, match:/^0[0-9]{9}$/},
    role:{type:String, enum:["Admin","Seller","Buyer"], 
        default:"Buyer",required:true},
    email:{ type:String, required:true},
    password:{ type:String, required:true}
});

userSchema.methods.generateAuthToken = function() {
    const now = Math.floor(Date.now() / 1000);
    const maxExpiry = now + 24 * 60 * 60;
    const token = jwt.sign({_id:this._id, maxExpiry}, 
        process.env.JWTPRIVATEKEY,
        {expiresIn:"15m"});
    return token;
};

const User = mongoose.model("user",userSchema);

const validate = (data) => {
    const Schema = Joi.object({
        firstName: Joi.string().required().label("First Name"),
        lastName: Joi.string().required().label("Last Name"),
        phone: Joi.string().pattern(/^0[0-9]{9}$/).required().label("phone Number"),
        role: Joi.string().valid("Admin","Seller","Buyer").required().label("Role"),
        email: Joi.string().email().required().label("Email"),
        password: passwordComplexity().required().label("password")
    });
    return Schema.validate(data)
};

module.exports = {User, validate};