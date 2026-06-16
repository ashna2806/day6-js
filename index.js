const express = require("express");

const app = express();

app.use(express.json());

// Health endpoint
app.get("/api/health", (req, res) => {
    res.json({
        status: "OK",
        message: "Server is running successfully"
    });
});

// Tasks endpoint
const tasks = [
    { id: 1, title: "Learn Node.js", completed: false },
    { id: 2, title: "Build Express API", completed: true },
    { id: 3, title: "Test with Postman", completed: false }
];

app.get("/api/tasks", (req, res) => {
    res.json(tasks);
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});