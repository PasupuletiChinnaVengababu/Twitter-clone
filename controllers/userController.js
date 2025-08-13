import userModel from "../models/authModel.js";
import bcrypt, { genSalt } from "bcryptjs";
import { notificationModel } from "../models/notification.js";
import { v2 as cloudinary } from "cloudinary";
export const getuserProfile = async (req, res) => {
  const { username } = req.params;
  try {
    const user = await userModel.findOne({ username }).select("-password");
    if (!user) {
      return res.status(400).json({ message: "user not found" });
    }
    return res.status(201).json({ user });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
export const followerUnfollower = async (req, res) => {
  try {
    const { id } = req.params;
    const currentUser = await userModel.findById(req.id);
    const modifyUSer = await userModel.findById(id);
    if (!currentUser || !modifyUSer) {
      return res.status(400).json({ message: "user not found" });
    }
    if (currentUser._id.toString == id) {
      return res.status(400).json({ message: "you can't follow urself" });
    }
    const isFollowing = currentUser.following.includes(id);
    if (isFollowing) {
      //unfollow
      await userModel.findByIdAndUpdate(id, { $pull: { followers: req.id } });
      await userModel.findByIdAndUpdate(req.id, { $pull: { following: id } });
      res.status(200).json({ message: "User unfollowed successfully" });
    } else {
      await userModel.findByIdAndUpdate(id, { $push: { followers: req.id } });
      await userModel.findByIdAndUpdate(req.id, { $push: { following: id } });
      //send notification to the user
      const notification = new notificationModel({
        from: req.id,
        to: id,
        type: "follow",
      });
      await notification.save();
      res.status(200).json({ message: "User followed successfully" });
    }
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
export const getSuggestedUSer = async (req, res) => {
  try {
    const userId = req.id;
    //console.log(userId)
    const usersFollowedByme = await userModel
      .findById(userId)
      .select("following");
    const fusers = await userModel.find({});
    // const users = await userModel.aggregate([
    // 	{
    // 		$match: {
    // 			_id: { $ne: userId },
    // 		},
    // 	},
    // 	{ $sample: { size: 5 } },
    // ]);
    //console.log(fusers)
    const users = fusers.filter((user) => user._id != userId);
    const filterusers = users.filter(
      (user) => !usersFollowedByme.following.includes(user._id)
    );
    console.log(filterusers);
    const suggestedUsers = filterusers.slice(0, 4);

    return res.status(200).json(suggestedUsers);
  } catch (error) {
    console.log("error", error.message);
    return res.status(400).json({ message: error.message });
  }
};
export const updateProfile = async (req, res) => {
  try {
    const { fullname, cpassword, npassword, bio, link } = req.body;
    let { profilePic, coverImg } = req.body;

    let user = await userModel.findById(req.id);
    if (!npassword || !cpassword) {
      return res.status(400).json({ message: "please enter password" });
    }
    if (npassword.length < 6) {
      return res
        .status(400)
        .json({ message: "password length must me 6 atleast" });
    }
    if (profilePic) {
      const uploadedResponse = await cloudinary.uploader.upload(profilePic);
      profilePic = uploadedResponse.secure_url;
    }
    if (coverImg) {
      const uploadedResponse = await cloudinary.uploader.upload(coverImg);
      coverImg = uploadedResponse.secure_url;
    }
    const salt = await bcrypt.genSalt(10);
    const newPassword = await bcrypt.hash(npassword, salt);
    user.fullname = fullname || user.fullname;
    // user.email = email || user.email;
    // user.username = username || user.username;
    user.bio = bio || user.bio;
    user.link = link || user.link;
    user.profilePic = profilePic || user.profilePic;
    user.coverImg = coverImg || user.coverImg;
    user.password = newPassword || user.password;
    user = await user.save();
    return res.json({ user });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
