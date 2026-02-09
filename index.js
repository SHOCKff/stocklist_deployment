const dotenv = require('dotenv')
const cors = require("cors");
const express = require("express");
const connectDB = require("./db_connection.js");
const schema = require("./db_schema.js")

dotenv.config();
console.log("PORT:", process.env.PORT);
console.log("MONGO:", process.env.MONGO_URI);

// ✅ connect DB FIRST
connectDB(); 


const app = express();

app.use(cors()); 
app.use(express.json());


app.get("/api", async (req, res) => {
  try {
    const data = await schema.find(
      {},                           // filter (all docs)
      { name: 1, place: 1, date: 1 } // projection (fields)
    );

    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.post("/api", async (req, res) => {
  try {
    const newItem = await schema.create({
      name: req.body.name,
      place: req.body.place,
      date: req.body.date,
    });

    res.status(201).json(newItem); // send created document
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


app.patch("/api/:id", async (req, res) => {
  const id = req.params.id;

  console.log("========== PATCH REQUEST ==========");
  console.log("ID:", id);

  try {
    const updatedItem = await schema.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true }
    );

    console.log("UPDATED ITEM:", updatedItem);

    if (!updatedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json(updatedItem);
  } catch (err) {
    console.error("PATCH ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});


/* 🔴 DELETE: delete item */
app.delete("/api/:id", async (req, res) => {
  const id = req.params.id;
  console.log("========== DELETE REQUEST ==========");
  console.log("RAW ID FROM URL:", id);

  try {
    const deletedItem = await schema.findByIdAndDelete(id);

    if (!deletedItem) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Item deleted successfully",
    });

  } catch (err) {
    console.error("DELETE ERROR:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});




// ✅ then start server
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`server started at ${PORT}`);
});
