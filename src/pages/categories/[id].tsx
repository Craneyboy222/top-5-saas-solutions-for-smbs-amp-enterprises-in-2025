import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { fetchCategoryDetails } from '../../api/categories';
import { CategoryDetails } from '../../components/CategoryDetails';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorNotification } from '../../components/ErrorNotification';

const CategoryDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      fetchCategoryDetails(id as string)
        .then(data => {
          setCategory(data);
          setLoading(false);
        })
        .catch(err => {
          setError(err.message);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorNotification message={error} />;

  return (
    <div className="p-4">
      {category && <CategoryDetails category={category} />}
    </div>
  );
};

export default CategoryDetailPage;