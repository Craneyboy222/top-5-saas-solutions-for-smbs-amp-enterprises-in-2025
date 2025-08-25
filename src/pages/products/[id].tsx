import React from 'react';
import Head from 'next/head';
import { GetServerSideProps } from 'next';
import { fetchSaaSSolutionById } from '../../api/saas';
import SaaSProfile from '../../components/SaaSProfile';
import { ISaaSSolution } from '../../types';

interface ProductDetailPageProps {
  saasSolution: ISaaSSolution;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ saasSolution }) => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>{saasSolution.name} - SaaS Solutions</title>
      </Head>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <SaaSProfile saasSolution={saasSolution} />
      </main>
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params!;
  const saasSolution = await fetchSaaSSolutionById(id as string);
  return { props: { saasSolution } };
};

export default ProductDetailPage;
