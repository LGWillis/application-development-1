
require("dotenv").config();
require("./db");

const express = require("express");
const session = require("express-session");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const recipeRoutes = require("./routes/recipeRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
    credentials: true
}));

app.use(express.json());



app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 2 
    }
}));

app.use("/auth", authRoutes);
app.use("/recipes", recipeRoutes);
app.use("/orders", orderRoutes);

app.get("/", (req, res) => {
    res.json({ message: "API is running" });
});


app.listen(3000, () => console.log("Server running on port 3000"));