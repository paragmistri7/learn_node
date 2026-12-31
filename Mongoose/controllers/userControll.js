import User from "../models/userModel.js";

export const getUserData = async (req, res) => {
  let data = await User.find({});
  return data;
  // res.json({ message: "Data Load Successfully", data: data });
};

export const postUserData = async (req, res) => {
  try {
    let user = new User(req.body);
    let response = await user.save();
    // res.json({ message: "User added Successfully", data: response });
    res.redirect("/");
  } catch (error) {
    console.log("<<< ~ userModel.js:18 ~ postUserData ~ error : ", error);
  }
};

export const updateUserData = async (req, res) => {
  let { id } = req.params;

  console.log("<<< ~ userControll.js:24 ~ updateUserData ~ id  : ", id);

  try {
    let response = await User.findByIdAndUpdate(id, req.body, {
      new: true,
      overwrite: true,
    });
    // res.json({ message: "User Updated Successfully", data: response });
    res.redirect("/");
  } catch (error) {
    console.log("<<< ~ userModel.js:18 ~ postUserData ~ error : ", error);
  }
};

export const deleteUserData = async (req, res) => {
  let { id } = req.params;

  try {
    let response = await User.findByIdAndDelete(id);

    // res.json({ message: "User Deleted Successfully", data: response });

    res.redirect("/");
  } catch (error) {
    console.log("<<< ~ userModel.js:18 ~ postUserData ~ error : ", error);
  }
};
