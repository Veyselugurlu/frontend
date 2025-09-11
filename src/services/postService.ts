import type { Post } from "../models/Post";

const API_URL = "https://webassignmentbackend-2.onrender.com/posts";

export const getPosts = async (): Promise<Post[]> => {
  const res = await fetch(API_URL);
  return res.json();
};

export const addPost = async (post: Omit<Post, "id">): Promise<Post> => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  });
  return res.json();
};

export const updatePost = async (post: Post): Promise<Post> => {
  const res = await fetch(`${API_URL}/${post.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  });
  return res.json();
};

export const deletePost = async (id: number): Promise<void> => {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
};
