const jwt = require('jsonwebtoken');
const userModel = require('../model/userModel');

const isAuthenticated = async(req, res, next) => {
try {
    const token = req.cookies.token;
    if(!token){
        return res.status(403).json({
            message: "unauthorized token"
        })
    };

    const decode = jwt.verify(token, process.env.JWT_SECRET);
    if(!decode){
       return res.status(400).json({
            message: " invalid token"
        })
    };

    const user = await userModel.findById(decode.userId);

    if(!user){
        return res.status(404).json({
            message: "user not found"
        })
    };

    req.id = decode.userId;
    req.user = user;
    next();
} catch (error) {
    res.status(500).json({
        message: "token authentication error"
    })
}
};

module.exports = {isAuthenticated};