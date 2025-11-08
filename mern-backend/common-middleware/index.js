const jwt = require("jsonwebtoken")
exports.requireSignIn = (req, res, next) => {

    if(req.headers.authorization)
    {
       const token = req.headers.authorization.split(" ")[1];
       const user = jwt.verify(token, process.env.JWT_SECRET_KEY);
       req.user = user;
       
    }
    else{
            return res.status(400).json({message : "Authorization is required!"})
    }
    next();
}

exports.adminMiddleware = (req, res, next )=>{
    if (req.user.role !== "admin")
       res.status(400).json({message : "Admin access is denied!"})
       next();
}

exports.userMiddleware = (req, res, next )=>{
    if (req.user.role !== "user")
       res.status(400).json({message : "User access is denied!"})
       next();
}