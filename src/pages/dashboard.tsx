import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useAuth } from '../hooks/useAuth';
import PersonalizedRecommendations from '../components/PersonalizedRecommendations';
import SavedComparisons from '../components/SavedComparisons';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const router = useRouter();

  if (!user) {
    router.push('/login');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Dashboard - SaaS Solutions</title>
      </Head>
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <PersonalizedRecommendations />
          <SavedComparisons />
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
