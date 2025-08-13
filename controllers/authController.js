import bcrypt from "bcryptjs";
import userModel from "../models/authModel.js";
import { generateToken } from "../utils/utils.js";

export const signUp = async (req, res) => {
  try {
    const { email, password, username, fullname } = req.body;
    const existinguser = await userModel.findOne({ username });
    if (existinguser) {
      return res.status(400).json({ message: "username already available" });
    }
    const existingemail = await userModel.findOne({ email });
    if (existingemail) {
      return res.status(400).json({ message: "email already registered" });
    }
    const emailVerify = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (!emailVerify.test(email)) {
      return res.status(400).json({ message: "Invalid mail id format" });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password length must be greater than 6 " });
    }
    const salt = await bcrypt.genSalt(10);
    const hashpassword = await bcrypt.hash(password, salt);
    const user = new userModel({
      email,
      password: hashpassword,
      username,
      fullname,
    });
    if (user) {
      const token = generateToken(user._id);
      await user.save();
      return res.status(200).json({ user, token });
    }
  } catch (error) {
    res.json({ error: error.message });
  }
};
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await userModel.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: "incorrect credentials " });
    }
    const isPassword = await bcrypt.compare(password, user.password);
    if (!isPassword) {
      return res.status(400).json({ message: "incorrect password " });
    }

    if (user) {
      const token = generateToken(user._id);
      return res.status(200).json({ user, token });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
export const getMe = async (req, res) => {
  try {
    const user = await userModel.findById(req.id).select(-"password");
    //console.log(user);
    res.status(200).json({ user });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
