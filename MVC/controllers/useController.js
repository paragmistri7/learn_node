import { getAllUsers } from "../models/useModel.js";

export const getUsers = (req, res) => {
  const users = getAllUsers();

  res.render("home", {
    users: users,
  });
};
