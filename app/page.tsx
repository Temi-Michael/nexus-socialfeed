'use client';

import { useState } from "react";
import { ApolloProvider } from "@apollo/client/react";
import client from "@/lib/apollo";
import PostFeed from "@/components/PostFeed";
import CreatePostModal from "@/components/CreatePostModal";

export default function Home() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <ApolloProvider client={client}>
            <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
                <main className="flex min-h-screen w-full max-w-6xl flex-col items-center py-15 px-10 bg-white dark:bg-black sm:items-center">
                    <div className="w-full max-w-2xl mb-6">
                        <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                            <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Feed</h1>
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
                            >
                                Create Post
                            </button>
                        </div>
                    </div>
                    <PostFeed />
                </main>
                <CreatePostModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            </div>
        </ApolloProvider>
    );
}
