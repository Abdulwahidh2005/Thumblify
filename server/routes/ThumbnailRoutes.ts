import express from "express";
import { generateThumbnail } from "../controllers/ThumbnailControllers.js";

const ThumbailRouter = express.Router();

ThumbailRouter.post("/generate", generateThumbnail);
ThumbailRouter.delete("/delete/:id", generateThumbnail);

export default ThumbailRouter;