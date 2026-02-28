import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import authRouter from "./route/authRoutes.js"
import cookieParser from "cookie-parser"
import cors from "cors";
dotenv.config()

const app = express()

app.use(express.json())


app.use(cookieParser());

app.use(cors({
  origin: "http://localhost:5170", 
  methods: ["GET", "POST", "DELETE", "PATCH"],
  credentials: true
}));


app.get("/", (req, res) => {
  res.send("ROOT WORKING ✅");
});

mongoose
  .connect(process.env.DATABASE_URL)
  .then(() => console.log("MongoDB connect successful ✅"))
  .catch((err) => console.log("MongoDB connect mistake ❌", err))



app.use("/api/auth", authRouter)

const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
  console.log(`Server is working on ${PORT} 🚀`)
})