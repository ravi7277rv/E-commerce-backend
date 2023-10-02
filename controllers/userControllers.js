import User from "../models/userModels.js";
import { ValidateEmailId } from "../utils/validEmail.js";
import { ValidatePhoneNo } from "../utils/validPhone.js";
import { HashPassword } from "../utils/hashPass.js";
import { SendToken } from '../utils/sendToken.js';
import { ValidatePassword } from "../utils/verifyPass.js";
import { myConfig } from "../config/myConfig.js";
import { ResetPasswordTokenGenerator } from "../utils/resetPassTokenGen.js";
import { SendEmail } from "../utils/sendEmail.js";
import crypto from 'crypto';




export const registerUser = async (req, res, next) => {

    try {

        const { name, email, phone, password } = req.body;

        if (!name || !email || !phone || !password) {
            return res
                .status(400)
                .json({
                    success: false,
                    message: "One or more fields not be empty",
                    data: null,
                });
        };

        let validEmail = ValidateEmailId(email);
        if (!validEmail) {
            return res
                .status(400)
                .json({
                    success: false,
                    message: "Invalid Email Id",
                    data: null,
                });
        };

        let user = await User.findOne({ email: email })
        if (user) {
            return res.status(400)
                .json({
                    success: false,
                    message: "User already exist with Id",
                    data: null,
                })
        }

        let validPhone = ValidatePhoneNo(phone);
        if (!validPhone) {
            return res
                .status(400)
                .json({
                    success: false,
                    message: "Phone no should be of 10 digits",
                    data: null,
                });
        };
        let passLenght = password.length;

        if (passLenght < 8) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Password should be of 8 char",
                    data: null,
                });
        };

        let hashPassword = await HashPassword(password);


        //avatar will be uploaded after cloudinary install

        user = await User.create({
            name: name,
            email: email,
            phone: phone,
            avatar: {
                public_id: 'smaple public_id',
                url: 'smaple url',
            },
            password: hashPassword
        });

        return res.status(200)
            .json({
                success: true,
                message: "User created Successfully",
                data: user,
            })

        next();

    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message,
                data: null,
            })
    }
}




export const loginUser = async (req, res, next) => {

    try {

        const { email, password } = req.body;


        if (!email || !password) {
            return res.status(400)
                .json({
                    success: false,
                    message: "One or more field is Empty",
                    data: null,
                });
        };

        let validEmail = ValidateEmailId(email);
        if (!validEmail) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Incorrect Email format",
                    data: null,
                });
        };

        const user = await User.findOne({ email: email })


        if (!user) {
            return res.status(400)
                .json({
                    success: false,
                    message: "User does not exist",
                    data: null,
                });
        };


        let validPass = await ValidatePassword(password, user.password);
        if (!validPass) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Invalid Email-Id or Password",
                    data: null,
                });
        };

        let token = SendToken(user);

        if (!token) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Token is not generated",
                    data: null,
                });
        };

        //options for cookies
        const options = {
            expires: new Date(
                Date.now() + myConfig.key.cookie_expire * 24 * 60 * 60 * 1000),
            httpOnly: true,
        }

        return res.status(200)
            .cookie("token", token, options)
            .json({
                success: true,
                message: "User logged In Successfully",
                data: user,
                token,
            })
    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message,
                data: null,
            })
    }
}

//Forgot password
export const forgotPassword = async (req, res, next) => {


    //email is coming from body
    const { email } = req.body;
    if (!email) {
        return res.status(400)
            .json({
                success: false,
                message: "Email is required",
                data: null,
            });
    };

    //Now we will check for the user, whether he/she exist or not 
    const user = await User.findOne({ email: email });

    if (!user) {
        return res.status(404)
            .json({
                success: false,
                message: "User does not exist",
                data: null,
            });
    };


    //Now we will generate a resetpassword token 
    const { resetToken, tokenExpiry } = ResetPasswordTokenGenerator();
    console.log(resetToken, tokenExpiry)

    user.resetPasswordToken = resetToken;
    user.resetPasswordExpire = tokenExpiry;

    await user.save();

    const resetPasswordUrl = `${myConfig.server.frontendurl}/password/reset/${resetToken}`;

    const htmlContent = `Your password reset URL is :- \n\n ${resetPasswordUrl} \n\n if you have not requested for resetPassword then please ignore it`;

    console.log(` Email-Link is : ${htmlContent}`);




    try {

        // here will be the setup for the sending the email to the user for reset password 
        const sendEmailResponse = await SendEmail(email, htmlContent);

        return res.status(200)
            .json({
                success: false,
                message: "Email has been sent to you for reset passowrd",
                 data:sendEmailResponse,
            });

            next();
    } catch (error) {

        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();

        return res.status(500)
            .json({
                success: false,
                message: error.message,
                // data: null,
            });
    };
}


//Reset Password 
export const resetPassword = async (req, res, next) => {

    try {

        const { password, confirmPassowrd } = req.body;

        if (!password || !confirmPassowrd) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Both Password is required",
                    // data:null,
                });
        };

        if (password !== confirmPassowrd) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Passowrd does not matched",
                    // data:null,
                })
        }


        // const resetPasswordToken = crypto
        //     .createHash("sha256")
        //     .update(req.params.token)
        //     .digest("hex");


        const user = await User.findOne({
            resetPasswordToken:req.params.token
        })
        console.log(user)

        if(!user){
            return res.status(404)
            .json({
                success:false,
                message:"User does not found",
                // data:null,
            });
        };

        const currentTime = new Date().getTime();
        const expireTime = user.resetPasswordExpire;

        if (expireTime < currentTime) {
            return res.status(400).json({
              success: false,
              message: 'Password reset token has expired. Please request a new reset link.',
            });
          }

          let hashPass = await HashPassword(password);

        user.password = hashPass;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();

        return res.status(200)
        .json({
            success:true,
            message:"Passowrd reset successfully",
            // data:user,
        });

        next();

    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message,
                // data:null,
            });
    };
}


//Update Password
export const updatePassword = async (req, res, next) => {

    try {

        const { newPass, oldPass } = req.body;

        if (!newPass || !oldPass) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Both Password is required",
                    data: null,
                });
        };

        let user = await User.findOne({ _id: req.user._id });


        let oldPassMatched = await ValidatePassword(oldPass, user.password);
        if (!oldPassMatched) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Old password does not matched",
                    data: null,
                });
        };

        let hashPass = await HashPassword(newPass);

        user.password = hashPass;

        await user.save();

        return res.status(200)
            .json({
                success: true,
                message: "Password Updated Successfully",
                data: user,
            });

        next();

    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message,
                data: null,
            });
    };
}


export const updateUserProfile = async (req, res, next) => {

    try {

        const { name, email, phone } = req.body;

        if (!name || !email || !phone) {
            return res.status(400)
                .json({
                    success: false,
                    message: "One or more fields is empty",
                    data: null,
                });
        };

        let validEmail = await ValidateEmailId(email);
        if (!validEmail) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Incorrect email format",
                    data: null,
                });
        };

        let validPhone = await ValidatePhoneNo(phone);
        if (!validPhone) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Phone no should be of 10 digits",
                    data: null,
                });
        };

        let user = await User.findOne({ _id: req.user._id });

        user.name = name;
        user.email = email;
        user.phone = phone;


        await user.save();

        return res.status(200)
            .json({
                success: true,
                message: "User profiel updated",
                data: user,
            })


    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message,
                data: null,
            });
    };
}





//By user
export const deleteUserProfile = async (req, res, next) => {

    try {

        //avatar will be deleted after cloudinary install

        let user = await User.findOneAndDelete({ _id: req.user._id });

        return res.status(400)
            .json({
                success: false,
                message: "User profile deleted",
                data: user,
            });


        next();

    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message,
                data: null,
            });
    };
}


//By User
export const getSingleUserDetails = async (req, res, next) => {

    try {

        const user = await User.findById(req.user._id);

        return res.status(200)
            .json({
                success: true,
                message: "User details is fetched",
                data: user,
            })

    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message,
                data: null,
            });
    };
}


//By user 
export const logout = async (req, res, next) => {

    try {

        res.cookie("token", null, {
            expires: new Date(Date.now()),
            httpOnly: true,
        });

        return res.status(200)
            .json({
                success: true,
                message: "User logged Out",
            });


    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message,
                data: null,
            });
    };
}



//By Admin
export const getSingleUserById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Id not received",
                data: null,
            });
        }

        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
                data: null,
            });
        }

        return res.status(200).json({
            success: true,
            message: "User data found",
            data: user,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null,
        });
    }
};


//By Admin
export const deleteSingleUser = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Id not received",
                data: null,
            });
        }

        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
                data: null,
            });
        }

        // Delete the user from the database
        await User.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "User deleted successfully",
            data: user,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null,
        });
    }
};



//By Admin
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find();

        return res.status(200).json({
            success: true,
            message: "All users fetched",
            data: users,
        });

        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null,
        });
    }
};


//By Admin
export const updateUserRole = async (req, res, next) => {

    try {

        const { id } = req.params;
        const { role } = req.body;

        if (!id) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Id did not recived",
                    data: null,
                });
        };

        if (!role) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Role is empty",
                    data: null,
                });
        };

        let user = await User.findById(id);

        user.role = role;

        await user.save();

        return res.status(200)
            .json({
                success: true,
                message: "User Role is updated",
                data: user,
            });


    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message,
                data: null,
            });
    };
}

























































