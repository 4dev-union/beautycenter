import express from "express"

import {
  registerController,
  loginController,
  logoutController,
  forgotPasswordController,
} from "../controllers/authController.js"

const router = express.Router()

router.post("/register", registerController)
router.post("/login", loginController)
router.post("/logout", logoutController)
router.post("/forgotPassword", forgotPasswordController)

export default router