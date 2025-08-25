import React, { useEffect, useState } from 'react';
import { fetchOrders, deleteOrder } from '../../api/admin';
import { OrderList } from '../../components/OrderList';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorNotification } from '../../components/ErrorNotification';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders()
      .then(data => {
        setOrders(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleDeleteOrder = async (orderId: number) => {
    try {
      await deleteOrder(orderId);
      setOrders(orders.filter(order => order.id !== orderId));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorNotification message={error} />;

  return (
    <div className="p-4">
      <OrderList orders={orders} onDeleteOrder={handleDeleteOrder} />
    </div>
  );
};

export default AdminOrdersPage;