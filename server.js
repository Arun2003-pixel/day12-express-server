const express = require("express");
const app = express();

app.use(express.json());

// Serve static files from public folder
app.use(express.static("public"));

// Sample users array
let users = [
    { id: 1, name: "Arun" },
    { id: 2, name: "Rahul" }
];

// Weather Route
app.get("/weather/:city", (req, res) => {
    const city = req.params.city;

    res.json({
        city: city,
        temp: "30°C"
    });
});

// GET users
app.get("/api/users", (req, res) => {
    res.json(users);
});

// POST new user
app.post("/api/users", (req, res) => {
    const newUser = req.body;

    users.push(newUser);

    res.json({
        message: "User added successfully",
        users: users
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});