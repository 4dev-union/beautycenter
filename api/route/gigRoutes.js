import express from "express";
import protect from "../middlewares/protect.js";
import {
  createService,
  getAllServices,
  getService,
} from "../controllers/gigController.js";

const router = express.Router();

router.route("/")
  .get(getAllServices)
  .post(protect, createService);

router.route("/:id")
  .get(getService);

export default router;