  // src/components/UsersList.tsx
  import React, { useEffect, useState } from 'react';
  import BackIcon from '../../components/BackIcon/BackIcon';
  import styles from './UserPage.module.css'; 
  import axios from 'axios';
  
  interface User {
    id: number;
    name: string;
    username: string;
    email: string;
  }

  interface UsersListProps {
    onBack: () => void;
  }

  const UsersList: React.FC<UsersListProps> = ({ onBack }) => {
    const [users, setUsers] = useState<User[]>([]);
    const [newUser, setNewUser] = useState({ name: '', username: '', email: '' });


useEffect(() => {
  axios.get<User[]>('https://webassignmentbackend-2.onrender.com/users')

    .then(res => setUsers(res.data))
    .catch((err: unknown) => {
      if (err instanceof Error) {
        console.error(err.message);
      } else {
        console.error(err);
      }
    });
}, []);


const handleAdd = () => {
   axios.post<User>('https://webassignmentbackend-2.onrender.com/users', newUser)   //ekleme
  .then(res => setUsers([...users, res.data]))
  .catch((err: unknown) => {
    if (err instanceof Error) {
      console.error(err.message);
    } else {
      console.error(err);
    }
  });
    };

  const handleDelete = async (id: number) => {   
    try {
      await axios.delete(`https://webassignmentbackend-2.onrender.com/users/${id}`);   //silme

      setUsers(users.filter(user => user.id !== id));
      
      console.log(`Kullanıcı ${id} başarıyla silindi.`);
    } catch (error) {
      console.error("Silme işlemi başarısız:", error);
    }
    };
    
  const handleEdit = async (id: number) => {
    const name = prompt('New Name:');
        if (!name) return;

        try {
    await axios.put(`https://webassignmentbackend-2.onrender.com/users/${id}`, {    // edit
      ...users.find(u => u.id === id),
      name
    });

setUsers(prevUsers =>
  prevUsers.map(user => (user.id === id ? { ...user, name } : user))
);

      console.log(`Kullanıcı ${id} başarıyla güncellendi.`);
    } catch (error) {
      console.error('Güncelleme işlemi başarısız:', error);
    }
  };

    return (
       <div className={styles.pageContainer}>
          <BackIcon onClick={onBack} className={styles.backIconPosition} />

          <h2 className={styles.title}>Users List</h2>

          <div className={styles.inputContainer}>
            <input
              placeholder="Name"
              value={newUser.name}
              onChange={e => setNewUser({ ...newUser, name: e.target.value })}
            />
            <input
              placeholder="Username"
              value={newUser.username}
              onChange={e => setNewUser({ ...newUser, username: e.target.value })}
            />
            <input
              placeholder="Email"
              value={newUser.email}
              onChange={e => setNewUser({ ...newUser, email: e.target.value })}
            />
            <button onClick={handleAdd}>Add User</button>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.userTable}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th className={styles.actionsHeader}>Actions</th>

                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    
                    <td className={styles.buttonGroup}>
                      <button onClick={() => handleEdit(user.id)}>Edit</button>
                      <button onClick={() => handleDelete(user.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

    );
  };

  export default UsersList;
