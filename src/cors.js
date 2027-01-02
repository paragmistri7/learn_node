import cors from "cors";
import express from "express";

const app = express();
const corsOptions = {
  origin: ["https://react-h4nbmibt.stackblitz.io"],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Backend connected successfully!",
  });
});

app.get("/api/user", (req, res) => {
  res.json({
    success: true,
    message: "User API working!",
    users: [
      { id: 1, name: "Parag" },
      { id: 2, name: "Rahul" },
    ],
  });
});

app.listen(3001, "0.0.0.0", () => {
  console.log("Backend running on port 3001");
});
