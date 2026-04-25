const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
require('dotenv').config()

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.M_USERNAME}:${process.env.M_PASSWORD}@abdurrahman.bubfy9b.mongodb.net/?appName=AbdurRahman`;
console.log(uri);
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function startServer() {
  try {
    await client.connect();
    console.log("MongoDB connected");

    const db = client.db("testDB"); // change if needed
    const collection = db.collection("inventory");

    // ======================
    // CREATE (POST)
    // ======================
    app.post("/items", async (req, res) => {
      try {
        const data = req.body;
        const result = await collection.insertOne(data);
        res.json(result);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    });

    // ======================
    // READ ALL (GET)
    // ======================
    app.get("/items", async (req, res) => {
      try {
        const result = await collection.find().toArray();
        res.json(result);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    });

    // ======================
    // READ ONE (GET by ID)
    // ======================
    app.get("/items/:id", async (req, res) => {
      try {
        const id = req.params.id;
        const result = await collection.findOne({
          _id: new ObjectId(id)
        });
        res.json(result);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    });

    // ======================
    // UPDATE (PUT)
    // ======================
    app.put("/items/:id", async (req, res) => {
      try {
        const id = req.params.id;
        const updatedData = req.body;

        const result = await collection.updateOne(
          { _id: new ObjectId(id) },
          { $set: updatedData }
        );

        res.json(result);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    });

    // ======================
    // DELETE (DELETE)
    // ======================
    app.delete("/items/:id", async (req, res) => {
      try {
        const id = req.params.id;

        const result = await collection.deleteOne({
          _id: new ObjectId(id)
        });

        res.json(result);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    });

    // ======================
    // SERVER START
    // ======================
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });

  } catch (err) {
    console.error("DB connection failed:", err);
  }
}

startServer();