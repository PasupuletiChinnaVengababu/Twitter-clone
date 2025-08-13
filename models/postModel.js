import mongoose from "mongoose";

const Schema = mongoose.Schema;

const postSchema = new Schema({
    text: {
        type: String,

    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    img: {
        type: String
    },
    likes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    comments: [
        {
            text: String
        },
        {
            user: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            }
        }
    ]

}, { timestamps: true })
export const postModel=mongoose.model("Post",postSchema)