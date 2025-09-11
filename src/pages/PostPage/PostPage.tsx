import React, { useEffect, useState } from 'react';
import axios from 'axios';
import BackIcon from '../../components/BackIcon/BackIcon';
import styles from './PostsPage.module.css';
import type { Post } from '../../models/Post';

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
}
interface PostsListProps {
  onBack: () => void;
}

const PostsList: React.FC<PostsListProps> = ({ onBack }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]); 
  const [newPost, setNewPost] = useState<Omit<Post, 'id'>>({
    userId: 1,
    title: '',
    body: '',
  });

    const API_URL = "https://webassignmentbackend-2.onrender.com";

  // Başlangıçta tüm postları alma
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postsRes, usersRes] = await Promise.all([
          axios.get<Post[]>(`${API_URL}/posts`),
          axios.get<User[]>(`${API_URL}/users`),
        ]);
        setPosts(postsRes.data);
        setUsers(usersRes.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

// Yeni post ekleme
const handleAdd = async () => {
  if (!newPost.title || !newPost.body) return;
  try {
    const response = await axios.post<Post>(`${API_URL}/posts`, newPost);
    setPosts([response.data, ...posts]);
    setNewPost({ userId: 1, title: '', body: '' });
  } catch (error) {
    console.error(error);
  }
};

// Post silme
const handleDelete = async (id: number) => {
  try {
    await axios.delete(`${API_URL}/posts/${id}`);
    setPosts(posts.filter(p => p.id !== id));
  } catch (error) {
    console.error(error);
  }
};

// Post düzenleme
const handleEdit = async (id: number) => {
  const postToEdit = posts.find(p => p.id === id);
  if (!postToEdit) return;

  const title = prompt('New Title:', postToEdit.title);
  const body = prompt('New Body:', postToEdit.body);
  if (title && body) {
    try {
      const response = await axios.put<Post>(`${API_URL}/posts/${id}`, {
        ...postToEdit,
        title,
        body,
      });
      setPosts(posts.map(p => (p.id === id ? response.data : p)));
    } catch (error) {
      console.error(error);
    }
  }
};


  return (
    <div className={styles.pageContainer}>
      <BackIcon onClick={onBack} className={styles.backIconPosition} />

      <h2 className={styles.title}>Posts List</h2>

      <div className={styles.inputContainer}>
        <input
          type="number"
          placeholder="User ID"
          value={newPost.userId}
          onChange={e => setNewPost({ ...newPost, userId: Number(e.target.value) })}
          className={styles.userIdInput}
        />
        <input
          placeholder="Title"
          value={newPost.title}
          onChange={e => setNewPost({ ...newPost, title: e.target.value })}
          className={styles.titleInput}
        />
        <input
          placeholder="Body"
          value={newPost.body}
          onChange={e => setNewPost({ ...newPost, body: e.target.value })}
          className={styles.titleInput}
        />
        <button onClick={handleAdd}>Add Post</button>
      </div>

     <ul className={styles.postList}>
    {posts.map(post => {
      const user = users.find(u => u.id === post.userId); // 🔹 eşleşme
      return (
        <li key={post.id} className={styles.postItem}>
          <div>
            <strong>{post.title}</strong>
            <p>{post.body}</p>
            {user && (
              <p className={styles.userInfo}>
                <em>By: {user.name} ({user.username})</em>
              </p>
            )}
          </div>
          <div className={styles.buttonGroup}>
            <button className={styles.editButton} onClick={() => handleEdit(post.id)}>Edit</button>
            <button className={styles.deleteButton} onClick={() => handleDelete(post.id)}>Delete</button>
          </div>
        </li>
      );
    })}
  </ul>

    </div>
  );
};

export default PostsList;
