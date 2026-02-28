import express from "express"

import {
  register,
  login,
  logout,
  forgotPassword,
} from "../controllers/authController.js"

const router = express.Router()

router.post("/register", register)
router.post("/login", login)
router.post("/logout", logout)
router.post("/forgotPassword", forgotPassword)

export default router