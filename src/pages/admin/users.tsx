import React, { useEffect, useState } from 'react';
import { fetchUsers, deleteUser } from '../../api/admin';
import { UserList } from '../../components/UserList';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorNotification } from '../../components/ErrorNotification';

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsers()
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleDeleteUser = async (userId: number) => {
    try {
      await deleteUser(userId);
      setUsers(users.filter(user => user.id !== userId));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorNotification message={error} />;

  return (
    <div className="p-4">
      <UserList users={users} onDeleteUser={handleDeleteUser} />
    </div>
  );
};

export default AdminUsersPage;