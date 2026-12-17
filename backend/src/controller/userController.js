const express = require('express');
const userModel = require('../model/userModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const registerUser = async(req, res) => {
    try {
        const {fullname, email, password, phoneNumber, role} = req.body;

        if(!fullname || !email || !password || !phoneNumber || !role){
           return res.status(403).json({
                message: "all information are required for registration"
            })
        };

        const isEmailAlreadyExists = await userModel.findOne({email});
        if(isEmailAlreadyExists){
            return res.status(400).json({
                message: "email already exists please use different email"
            })
        };

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({
           fullname,
           email,
           password: hashedPassword,
           phoneNumber,
           role
        });

        res.status(201).json({
            message: "Account Created Successfully",
            user
        });
    } catch (error) {
        res.status(500).json({
            message: "registration error"
        })
    };
};

const loginUser = async(req, res) => {
    try {
        const {email, password, role} = req.body;
        if(!email || ! password || !role){
            return res.status(401).json({
                message: "filled All information"
            })
        };

        const user = await userModel.findOne({email});
        if(!user){
            return res.status(400).json({
                message: "user not found"
            })
        };

        if(role !== user.role){
            return res.status(403).json({
                message: 'Invalid user role'
            })
        };

        const IsValidPassword = await bcrypt.compare(password, user.password);
        if(!IsValidPassword){
            return res.status(403).json({
                message: "Password Not valid"
            })
        };

        const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET, {expiresIn: '1d'});
        user.token = token;
        await user.save();


        res.cookie("token", token);

        res.status(200).json({
            message: "Login Successfully",
            success: true,
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile,
            token
        });
     } catch (error) {
    console.log("========== LOGIN ERROR ==========");
    console.log(error);
    console.log(error.stack);

    return res.status(500).json({
        success: false,
        message: error.message
    });
}
};

const logoutUser = async(req, res) => {
    try {
        const user = await userModel.findById(req.id);
        if(!user){
            return res.status(403).json({
                message: 'user Not Found'
            })
        };

        user.token = null;
        await user.save();

        res.clearCookie("token");

        res.status(201).json({
            message: 'LogOut Successfully'
        });
    } catch (error) {
        res.status(403).json({
            message: "logout error"
        });
    };
};

const updateProfile = async(req, res) => {
    try {
        const {fullname, email,password, phoneNumber, bio, skills} = req.body;
        const userId = req.id;
        const file = req.file;
        
        let skillsArray;
        if(skills){
            skillsArray = skills.split(",");
        };

        const user = await userModel.findById(userId);
        if(!user){
           return res.status(403).json({
                message: "user not available"
            })
        };

        if(fullname) user.fullname = fullname;
        if(email) user.email = email;

       if(password) {
        user.password = await bcrypt.hash(password, 10);
       }

       if(phoneNumber) user.phoneNumber = phoneNumber;

        if(bio) user.profile.bio = bio;
       if(skills) user.profile.skills = skillsArray;



        await user.save();

        const updatedUser = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            profile: user.profile,
            role: user.role,

        }
      
      res.status(201).json({
        message: "profile updated successfully",
        updatedUser
      });
    } catch (error) {
        res.status(500).json({
            message: "profile update error"
        })
    }
};

module.exports = {registerUser, loginUser, logoutUser, updateProfile};