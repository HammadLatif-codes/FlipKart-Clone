const {check, validationResult } = require ("express-validator");
//const {validationResult } = require("express-validator")

exports.validateSignUpRequest = [check("firstName").notEmpty().withMessage("First name is required!"),
 check("lastName").notEmpty().withMessage("Last name is required!"),
 check("email").isEmail().withMessage("Valid email is required!"),
 check("password").isLength({min:6}).withMessage("Password must be atleast 6 character long!"),
];

exports.validateSignInRequest =
[
 check("email").isEmail().withMessage("Valid email is required!"),
 check("password").isLength({min:6}).withMessage("Password must be atleast 6 character long!"),
];


exports.isRequestValidated =(req, res,next)=>{
    const errors = validationResult(req);
    if(errors.array().length > 0)
    {
        return res.status(404).json({errors : errors.array()[0].msg});
    }
    next();

}
