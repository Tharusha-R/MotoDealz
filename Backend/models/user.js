import { Schema as _Schema, model } from 'mongoose';
import jwt from 'jsonwebtoken';  
import Joi from 'joi';   
import passwordComplexity from 'joi-password-complexity';

const userSchema = new _Schema({
    firstName:{ type:String, required:true},
    lastName:{ type:String, required:true},
    phone:{type:String, required:true, match:/^0[0-9]{9}$/},
    role:{type:String, enum:["Admin","Seller","Buyer"], 
        default:"Buyer",required:true},
    email:{ type:String, required:true},
    password:{ type:String, required:true}
});

userSchema.methods.generateAuthToken = function() {
    const token = jwt.sign(
        { _id: this._id },
        process.env.JWTPRIVATEKEY,
        { expiresIn: "15m" }
    );
    return token;
};

export const User = model("user",userSchema);

export const validate = (data) => {
    const schema = Joi.object({                
        firstName: Joi.string().required().label("First Name"),
        lastName: Joi.string().required().label("Last Name"),
        phone: Joi.string().pattern(/^0[0-9]{9}$/).required().label("Phone Number"),
        role: Joi.string().valid("Admin", "Seller", "Buyer").required().label("Role"),
        email: Joi.string().email().required().label("Email"),
        password: passwordComplexity().required().label("Password")
    });
    return schema.validate(data);
};

