import React, { useState } from 'react';
import UsersList from '../UserPage/UserPage';
import PostsList from "../PostPage/PostPage";
import styles from './HomePage.module.css';

const HomePage: React.FC = () => {
  const [view, setView] = useState<'home' | 'users' | 'posts'>('home');

  return (
    <div className={styles.homepage}>
      {view === 'home' && (
        <div className={styles.content}>
          <h1 className={styles.title}>Welcome to My Assignment App</h1>
          <div className={styles.buttons}>
            <button onClick={() => setView('users')} className={styles.btn}>Users</button>
            <button onClick={() => setView('posts')} className={styles.btn}>Posts</button>
          </div>
        </div>
      )}

      {view === 'users' && <UsersList onBack={() => setView('home')} />}
      {view === 'posts' && <PostsList onBack={() => setView('home')} />}
    </div>
  );
};

export default HomePage;
