import { useEffect, useState } from 'react';
import { fetchCategories } from '../api/categories';
import { CategoryList } from '../components/CategoryList';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorNotification } from '../components/ErrorNotification';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCategories()
      .then(data => {
        setCategories(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorNotification message={error} />;

  return (
    <div className="p-4">
      <CategoryList categories={categories} />
    </div>
  );
};

export default CategoriesPage;