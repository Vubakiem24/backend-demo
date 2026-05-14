import { Request, Response } from "express";
import Post from "../models/post.model";

export const createPost = async (
  req: Request,
  res: Response
) => {
  try {
    const { title, content } = req.body;

    const post = await Post.create({
      title,
      content,
    });

    return res.status(201).json(post);

  } catch (error) {

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

export const getPosts = async (
  req: Request,
  res: Response
) => {
  res.json([]);
};

export const updatePost = async (
  req: Request,
  res: Response
) => {
  res.json({
    message: "Update post",
  });
};

export const deletePost = async (
  req: Request,
  res: Response
) => {
  res.json({
    message: "Delete post",
  });
};