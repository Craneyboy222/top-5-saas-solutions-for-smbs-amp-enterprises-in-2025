import React from 'react';
import Head from 'next/head';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/router';
import { login } from '../api/auth';

interface LoginFormInputs {
  username: string;
  password: string;
}

const LoginPage: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormInputs>();
  const router = useRouter();

  const onSubmit = async (data: LoginFormInputs) => {
    try {
      await login(data);
      router.push('/dashboard');
    } catch (error) {
      alert('Login failed. Please try again.');
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <Head>
        <title>Login - SaaS Solutions</title>
      </Head>
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6">Login</h2>
        <div className="mb-4">
          <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
          <input type="text" id="username" className="mt-1 block w-full border-gray-300 rounded-md" {...register('username', { required: true })} />
          {errors.username && <span className="text-red-500 text-sm">Username is required</span>}
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
          <input type="password" id="password" className="mt-1 block w-full border-gray-300 rounded-md" {...register('password', { required: true })} />
          {errors.password && <span className="text-red-500 text-sm">Password is required</span>}
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md">Login</button>
      </form>
    </div>
  );
};

export default LoginPage;
