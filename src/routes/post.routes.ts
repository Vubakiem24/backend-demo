import express from "express";

import {
createPost,
getPosts,
updatePost,
deletePost,
} from "../controllers/post.controller";

import { protect } from "../middlewares/auth.middleware";

const router = express.Router();

router.get("/", protect, getPosts);

router.post("/", protect, createPost);

router.put("/:id",  updatePost);

router.delete("/:id", protect, deletePost);

export default router;