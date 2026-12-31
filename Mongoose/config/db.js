import mongoose from "mongoose";

const dbConnect = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/studentDatas");
    console.log("<<< ~ db.js:5 ~ dbConnect ~ success : ");
  } catch (error) {
    console.log("<<< ~ db.js:11 ~ dbConnect ~ error : ", error);
  }
};

export default dbConnect;
