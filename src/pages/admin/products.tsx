import React, { useEffect, useState } from 'react';
import { fetchProducts, deleteProduct } from '../../api/admin';
import { ProductList } from '../../components/ProductList';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorNotification } from '../../components/ErrorNotification';

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts()
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleDeleteProduct = async (productId: number) => {
    try {
      await deleteProduct(productId);
      setProducts(products.filter(product => product.id !== productId));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorNotification message={error} />;

  return (
    <div className="p-4">
      <ProductList products={products} onDeleteProduct={handleDeleteProduct} />
    </div>
  );
};

export default AdminProductsPage;