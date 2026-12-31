import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    age: Number,
    city: String,
  },
  { versionKey: false },
);

const User = mongoose.model("student", userSchema, "student");

export default User;
