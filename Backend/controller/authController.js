const {User} = require("../models/user");
const Joi = require("joi");
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken");


const validate = (data)=>{
    const Schema = Joi.object({
        email: Joi.string().email().required().label("Email"),
        password: Joi.string().required().label("Password")
    });
    return Schema.validate(data);
}



exports.login = async(req, res) =>{
    try{
        const{error} = validate(req.body);
        if(error)
            return res.status(400).send({message:error.details[0].message});

        const user = await User.findOne({email: req.body.email});
        if(!user)
            return res.status(400).send({message: "Invalid Email or Password"});

        const validPassword = await bcrypt.compare(
            req.body.password, user.password
        );

        if(!validPassword)
            return res.status(401).send({message: "Invalid Email or Password"});

        const token = user.generateAuthToken();

        res.cookie("token", token,{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 15 * 60 * 1000,
            path: "/",
        });

        
        res.status(200).send({data: token,role: user.role, message: "Logged in Successfully"})


    }catch(error){
        res.status(500).send({message: "Internal server error"});

    }

};




exports.refreshToken =  async (req, res) => {
    try {
        const token = req.cookies.token;
        if(!token)
            return res.status(401).send({message: "No token provided"});

        const decoded = jwt.verify(token, process.env.JWTPRIVATEKEY,{ignoreExpiration:true});

        if(decoded.maxExpiry < Math.floor(Date.now() / 1000)){
               res.clearCookie("token", {
               httpOnly: true,
               secure: process.env.NODE_ENV === "production",
               sameSite: "strict",
               path: "/",
             });
            return res.status(401).send({message: "Session Expired, please login again"});
        }

        const user = await User.findById(decoded._id);
        if(!user)
            return res.status(401).send({message: "User not found"});

        const newToken = user.generateAuthToken();

        res.cookie("token", newToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 15 * 60 * 1000,
            path: "/",
        });

        res.status(200).send({message: "Token refreshed"});
        
    } catch (error) {
        res.status(500).send({message: "Internal server error"});
        
    }
};


exports.logout = async (req, res) => {
    res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production" ? true : false ,
    sameSite: "strict",
    path: "/",
  });
  res.status(200).send({ message: "Logged out successfully" });
};



