'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React from 'react';
import { ApolloProvider } from "@apollo/client/react";
import client from "@/lib/apollo";
import PostFeed from "@/components/PostFeed";

const ProfilePage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === 'loading') {
    return <p>Loading...</p>;
  }

  if (status === 'unauthenticated') {
    router.push('/login');
    return null;
  }

  const creationDate = session?.user && (session.user as any).createdAt
    ? new Date((session.user as any).createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
    : 'Unknown';

  return (
    <ApolloProvider client={client}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* User Details Section */}
          <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Profile
            </h1>
            {session && session.user ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">My Information</h2>
                  <div className="space-y-3">
                    <p className="text-gray-600 dark:text-gray-400">
                      <span className="font-medium text-gray-900 dark:text-white">Name:</span> {session.user.name}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      <span className="font-medium text-gray-900 dark:text-white">Email:</span> {session.user.email}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      <span className="font-medium text-gray-900 dark:text-white">Member Since:</span> {creationDate}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-red-500">User info not available.</p>
            )}
          </div>

          {/* User's Feed Section */}
          <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">My Activity</h2>
            {session?.user && (
              <div className="w-full">
                <PostFeed userId={(session.user as any).id} />
              </div>
            )}
          </div>
        </div>
      </div>
    </ApolloProvider>
  );
};

export default ProfilePage;
