import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: String,
    password: String,
    profile: String,
  },
  { versionKey: false },
);

const ImageData = mongoose.model("images", userSchema, "images");

export default ImageData;
