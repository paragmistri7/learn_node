import fs from "fs";
import path from "path";
import ImageData from "../models/userImageModel.js";

export const allImageData = async (req, res) => {
  let data = await ImageData.find({});
  return data;
  // res.json({ message: "Data Load Successfully", data: data });
};

export const postImageData = async (req, res) => {
  console.log(
    "<<< ~ userControll.js:61 ~ postImageData ~ req : ",
    req.body,
    req.file,
  );

  // res.send("done");

  try {
    let user = new ImageData({
      ...req.body,
      profile: req.file ? `/uploads/${req.file.filename}` : null,
    });
    let response = await user.save();

    console.log(
      "<<< ~ imageControll.js:22 ~ postImageData ~ response : ",
      response,
    );

    // res.json({ message: "User added Successfully", data: response });
    res.redirect("/img/allImg");
  } catch (error) {
    console.log("<<< ~ userModel.js:18 ~ postUserData ~ error : ", error);
  }
};

export const deleteImageData = async (req, res) => {
  const { id } = req.params;
  try {
    const response = await ImageData.findByIdAndDelete(id);

    if (response?.profile) {
      const filePath = path.join(
        process.cwd(),
        response.profile.replace(/^\/+/, ""),
      );
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    res.redirect("/img/allImg");
  } catch (error) {
    console.log("<<< deleteImageData error:", error);
    res.status(500).send("Error deleting image");
  }
};
