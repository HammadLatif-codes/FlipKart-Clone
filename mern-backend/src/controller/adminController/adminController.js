const userModel = require("../../models/userModel");
const jwt = require("jsonwebtoken");

const signUp = async (req, res) => {
    try {

        
        // to check if your already registered
        userModel.findOne({ email: req.body.email })
            .exec((errors, user) => {
                if (user)
                    return res.status(404).json({
                        message: `Admin ${req.body.firstName} ${req.body.lastName} is already registered!`
                    })
            })
        const signUpData = new userModel({
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            email: req.body.email,
            password: req.body.password,
            userName: req.body.userName,
            role: "admin",
            contactNumber: req.body.contactNumber
        })
        const result = await signUpData.save();
        res.status(200).json ({
                 message  : "Admin registered successfully" 
        })
    }
    catch (err) {
        res.send(err.message)
    }

}


const signIn = (req, res) => {
    userModel.findOne({ email: req.body.email })
        .exec((error, user) => {
            if (error)
                return res.status(404).json({ error });
            if (user) {
                if (user.authenticate(req.body.password) && user.role === "admin") {
                    const token = jwt.sign({ _id: user._id , role: user.role}, process.env.JWT_SECRET_KEY, { expiresIn: "20h" });
                    const { _id, firstName, lastName, email, role, fullname } = user;
                    res.status(200).json({
                        token,
                        user:
                        {
                            _id, firstName, lastName, email, role, fullname
                        }
                    })
                }
                else {
                    res.status(200).json({
                        message: "Invalid Password"
                    })
                }
            }
        }
        )
}

module.exports = { signUp, signIn }