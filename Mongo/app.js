import express from "express";
import { MongoClient } from "mongodb";

const port = 3001;
const app = express();

const url = "mongodb://127.0.0.1:27017";
const dbName = "studentDatas";
const client = new MongoClient(url);

app.use(express.json());

let db;

app.get("/data", async (req, res) => {
  try {
    const collection = db.collection("student");
    const data = await collection.find({}).toArray();

    res.status(200).json({
      message: "Connected successfully",
      data,
    });
  } catch (error) {
    console.log("<<< error:", error.message);
    res.status(500).json({
      message: "Database error",
      error: error.message,
    });
  }
});

async function startServer() {
  try {
    await client.connect();
    db = client.db(dbName);
    console.log("<<< MongoDB connected");

    app.listen(port, () => {
      console.log(`<<< Server running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error("<<< Failed to connect to MongoDB:", error.message);
  }
}

startServer();
