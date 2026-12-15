import User from "../models/UserModel.js";
import bcrypt from "bcryptjs";
import genToken from "../config/token.js";

export const signUp = async(req , res)=>{
    try {
        const {firstName , lastName , userName , email,password} =req.body;

        const userEmail = await User.findOne({email});
        if(userEmail){
            return res.status(400).json({message:"User is already exists"});
        }

        const usersName = await User.findOne({userName});
        if(usersName){
            return res.status(400).json({message:"UserName is already exists"});
        }

        // hashing password
        const hashedPassword = await bcrypt.hash(password , 10);
        
        // creating user
        const user = await User.create({
            firstName,
            lastName,
            userName,
            email,
            password: hashedPassword,
        });
        const token = await genToken(user._id);
        res.cookie("token", token ,{
            httpOnly:true,
            maxAge:7*24*60*60*1000,
            secure: process.env.NODE_ENVIORNMENT==="production",
            sameSite: "strict", 
        })
        return res.status(201).json(user);

    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Registration failed"});
    }
}

export const logIn = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User does not exists" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Incorrect Password" });
        }
        const token = await genToken(user._id);
        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
            secure: process.env.NODE_ENVIORNMENT === "production",
            sameSite: "strict",
        });
        return res.status(200).json(user);

    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Login failed"});
    }
    
    
}

export const logOut = async (req ,res)=>{
    try {
        res.clearCookie();
        return res.status(200).json({message:"Logout Successfully"});
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"LogOut failed"});
    }
}