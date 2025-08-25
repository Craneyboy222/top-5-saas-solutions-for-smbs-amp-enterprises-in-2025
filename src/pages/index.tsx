import React from 'react';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { fetchSaaSSolutions } from '../api/saas';
import SaaSList from '../components/SaaSList';
import SearchFilter from '../components/SearchFilter';
import { ISaaSSolution } from '../types';

interface HomePageProps {
  saasSolutions: ISaaSSolution[];
}

const HomePage: React.FC<HomePageProps> = ({ saasSolutions }) => {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Home - SaaS Solutions</title>
      </Head>
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">SaaS Solutions</h1>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <SearchFilter onSearch={(query) => router.push(`/?search=${query}`)} />
            <SaaSList saasSolutions={saasSolutions} />
          </div>
        </div>
      </main>
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const saasSolutions = await fetchSaaSSolutions(context.query.search as string || '');
  return { props: { saasSolutions } };
};

export default HomePage;
