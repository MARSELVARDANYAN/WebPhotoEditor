import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: false,
    },
    avatar_url: {
        type: String,
        default: "https://www.freeiconspng.com/uploads/computer-user-icon-28.png"
    },
    date: {
        type: Date,
        default: Date.now,
    },
    
});

export default mongoose.model("User", userSchema);