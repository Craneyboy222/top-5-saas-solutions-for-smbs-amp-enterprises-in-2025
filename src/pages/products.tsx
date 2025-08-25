import React from 'react';
import Head from 'next/head';
import { GetServerSideProps } from 'next';
import { fetchSaaSSolutions } from '../api/saas';
import SaaSList from '../components/SaaSList';
import { ISaaSSolution } from '../types';

interface ProductsPageProps {
  saasSolutions: ISaaSSolution[];
}

const ProductsPage: React.FC<ProductsPageProps> = ({ saasSolutions }) => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Products - SaaS Solutions</title>
      </Head>
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Products</h1>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <SaaSList saasSolutions={saasSolutions} />
      </main>
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async () => {
  const saasSolutions = await fetchSaaSSolutions('');
  return { props: { saasSolutions } };
};

export default ProductsPage;
