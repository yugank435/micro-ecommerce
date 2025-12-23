const express = require("express")
const cors = require("cors")
const router = require("./routes/index")
const connectDB = require("./db");
require("dotenv").config();  

connectDB();

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json())

app.use("/api/",router)

app.listen(3000, ()=>{
  console.log("App is listening on http://localhost:3000")
});
