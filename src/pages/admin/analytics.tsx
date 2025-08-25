import React, { useEffect, useState } from 'react';
import { fetchAnalyticsData } from '../../api/admin';
import { AnalyticsDashboard } from '../../components/AnalyticsDashboard';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorNotification } from '../../components/ErrorNotification';

const AdminAnalyticsPage = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAnalyticsData()
      .then(data => {
        setAnalyticsData(data);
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
      {analyticsData && <AnalyticsDashboard data={analyticsData} />}
    </div>
  );
};

export default AdminAnalyticsPage;