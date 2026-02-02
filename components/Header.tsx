'use client';
import React from 'react';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

const Header = () => {
  const { data: session } = useSession();

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md">
      <nav className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-semibold text-gray-900 dark:text-white">
            <span className="text-indigo-600">ALX</span> SocialFeed
          </Link>
          <div className="flex items-center space-x-4">
            {session ? (
              <>
                <Link href="/profile" className="text-gray-900 dark:text-white text-sm sm:text-base truncate max-w-[100px] sm:max-w-xs block hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                  <span className="hidden sm:inline">Welcome, </span>{session.user?.name}
                </Link>
                <button
                  onClick={() => signOut()}
                  className="px-4 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-gray-900 dark:text-white">
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;