import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import authRouter from "./route/authRoutes.js"

dotenv.config()

const app = express()

app.use(express.json())

mongoose
  .connect(process.env.DATABASE_URL)
  .then(() => console.log("MongoDB connect successful ✅"))
  .catch((err) => console.log("MongoDB connect mistake ❌", err))

app.use("/api/auth", authRouter)

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server is working on ${PORT} 🚀`)
})