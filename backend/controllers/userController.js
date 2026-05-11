import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import validator from "validator";

//login user
const loginUser = async (req, res) => {
    const { email, password } = req.body || {};
    try {
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "email and password are required",
                receivedBody: req.body || null
            });
        }

        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(400).json({ success: false, message: "Invalid credentials" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: "Invalid credentials" });
        }
        const token = createToken(user._id);
        res.json({ success: true, token });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error logging in user" });
    }
}
const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1h' });
}

//register user
const registerUser = async (req, res) => {
    const { name, email, password } = req.body || {};
    try {
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "name, email and password are required",
                receivedBody: req.body || null
            });
        }

        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "Email already exists" });
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({ success: false, message: "Invalid email format" });
        }
        if (!validator.isLength(password, { min: 6 })) {
            return res.status(400).json({ success: false, message: "Password must be at least 6 characters long" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new userModel({
            name,
            email,
            password: hashedPassword
        });
        const user = await newUser.save();
        const token = createToken(user._id);
        res.json({ success: true, token, message: "User registered successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Error registering user" });
    }
}

export { loginUser, registerUser };

