import express from "express";
const app = express();
const port = 3001;

const users = [
  { id: 1, name: "Parag", age: 30 },
  { id: 2, name: "Rahul", age: 25 },
  { id: 3, name: "Amit", age: 28 },
];

app.use(express.json());

app.get("/", (req, res) => {
  res.send("This is a home page");
});

app.get("/user", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Data found successfully",
    data: users,
  });
});

app.get("/user/:id", (req, res) => {
  const { id } = req.params;

  let user = users.find((user) => user.id == id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "Data not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Data found successfully",
    data: user,
  });
});

app.get("/user", (req, res) => {
  let { name, age } = req.query;
  res.status(200).json({ name, age });
});

app.post("/user", (req, res) => {
  const { name, age } = req.body;

  const newUser = {
    id: users.length + 1,
    name,
    age,
  };

  console.log("<<< ~ getpost.js:58 ~ newUser : ", newUser);

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: newUser,
  });
});

app.put("/user/:id", (req, res) => {
  const id = Number(req.params.id);

  const userIndex = users.findIndex((item) => item.id === id);

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  const { name, age, city } = req.body;

  users[userIndex] = {
    id,
    name,
    age,
    city,
  };

  res.status(200).json({
    success: true,
    message: "User updated successfully",
    data: users[userIndex],
  });
});

app.patch("/user/:id", (req, res) => {
  const id = Number(req.params.id);

  const user = users.find((item) => item.id === id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  Object.assign(user, req.body);

  res.status(200).json({
    success: true,
    message: "User updated successfully",
    data: user,
  });
});

app.delete("/user/:id", (req, res) => {
  const id = Number(req.params.id);

  const userIndex = users.findIndex((item) => item.id === id);

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  users.splice(userIndex, 1);

  res.status(200).json({
    success: true,
    message: "User deleted successfully",
  });
});

app.listen(port, () => console.log("<<< get post server start"));
