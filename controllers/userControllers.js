import User from "../models/userModels.js";
import { ValidateEmailId } from "../utils/validEmail.js";
import { ValidatePhoneNo } from "../utils/validPhone.js";
import { HashPassword } from "../utils/hashPass.js";
import { SendToken } from '../utils/sendToken.js';
import { ValidatePassword } from "../utils/verifyPass.js";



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
        console.log(user)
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
        console.log(email)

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
        console.log(user);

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


        return res.status(200)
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



//By Admin

export const getSingleUserById = async (req, res, next) => {

    try {

        const { id } = req.params;

        if (!id) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Id did not recived",
                    data: null,
                });
        };

        let user = await User.findOne({ _id: id });
        if (!user) {
            return res.status(400)
                .json({
                    success: false,
                    message: "User does not exist",
                    data: null,
                });
        };

        return res.status(200)
            .json({
                success: false,
                message: "User data found",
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


//By Admin
export const deleteSingleUser = async (req, res, next) => {

    try {

        //avatar will be deleted after cloudinary install

        const { id } = req.params;
        if (!id) {
            return res.status(400)
                .json({
                    success: false,
                    message: "Id did not recived",
                    data: null,
                });
        };

        let user = await User.findOne({ _id: id });
        if (!user) {
            return res.status(400)
                .json({
                    success: false,
                    message: "User does not exist",
                    data: null,
                });
        };

        let deleted = await User.findOneAndDelete({ _id: user._id });

        return res.status(200)
            .json({
                success: false,
                message: "User deleted successfully",
                data: deleted,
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

//By Admin
export const getAllUsers = async (req, res, next) => {

    try {

        const users = await User.find();

        return res.status(200)
            .json({
                success: true,
                message: "All users fetched",
                data: users,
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



























































