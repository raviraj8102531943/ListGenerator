const express = require('express')
const { collectionName, connection } = require('./dbconfig');
const cors = require('cors');
const app = express();
app.use(express.json());
app.use(cors());


app.post("/signup", async (req, res) => {
    const userData = req.body;
    if (!userData || typeof userData !== "object" || Array.isArray(userData) || Object.keys(userData).length === 0) {
        return res.status(400).json({ message: "Request body must be a JSON object" });
    }
    else {
        try {
            const db = await connection();
            const collection = db.collection('users');
            const result = await collection.insertOne(userData);
            res.status(201).json({ message: "User signed up", id: result.insertedId });
        } catch (error) {
            console.error("Failed to sign up user:", error);
            res.status(500).json({ message: "Failed to sign up user" });
        }   
    }

})


app.post("/add-task",async(req,res)=>{
    try {
        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body) || Object.keys(req.body).length === 0) {
            return res.status(400).json({ message: "Request body must be a JSON object" });
        }
        const db = await connection();
        const collection = db.collection(collectionName);
        const result = await collection.insertOne(req.body);
        res.status(201).json({ message: "Task added", id: result.insertedId });
    } catch (error) {
        console.error("Failed to add task:", error);
        res.status(500).json({ message: "Failed to add task" });
    }
})


app.get("/tasks", async (req, res) => {
    try {
        const db = await connection();
        const result = await db.collection(collectionName).find().toArray();
        return res.status(200).json({ message: "Task list fetched", success: true, result });
    } catch (error) {
        console.error("Failed to fetch tasks:", error);
        return res.status(500).json({ message: "Failed to fetch tasks", success: false });
    }
})


app.get("/",(req,res)=>{
    res.send({
        message:"basic API done",
        success:true
    })
})

const port = process.env.PORT || 8001;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});