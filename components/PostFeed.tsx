'use client';

import React from 'react';
import { useQuery } from '@apollo/client/react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { GET_POSTS } from '@/lib/graphql/queries';
import Cards from './Cards';

const POSTS_PER_PAGE = 5;

interface Post {
    id: string;
    title: string;
    body: string;
    tags: string[];
    reactions: {
        likes: number;
        dislikes: number;
    };
    views: number;
    userId: string;
    user: {
        id: string;
        username: string;
        firstName: string;
        lastName: string;
        image: string;
    };
}

interface GetPostsData {
    getPosts: Post[];
}

interface GetPostsVars {
    limit: number;
    skip: number;
    userId?: string;
}

const PostFeed = ({ userId }: { userId?: string }) => {
    const { data, loading, error, fetchMore } = useQuery<GetPostsData, GetPostsVars>(GET_POSTS, {
        variables: { limit: POSTS_PER_PAGE, skip: 0, userId },
        notifyOnNetworkStatusChange: true,
    });

    const posts = data?.getPosts || [];
    const hasMore = posts.length > 0; // Simplified hasMore logic; ideally backend returns total count

    const loadMore = () => {
        fetchMore({
            variables: {
                skip: posts.length,
                limit: POSTS_PER_PAGE,
                userId,
            },
        });
    };

    if (loading && !posts.length) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (error) {
        return <div className="text-center py-10 text-red-500">Error loading feed: {error.message}</div>;
    }

    return (
        <div className="w-full max-w-2xl mx-auto px-4 pb-20">
            <InfiniteScroll
                dataLength={posts.length}
                next={loadMore}
                hasMore={hasMore}
                loader={
                    <div className="flex justify-center p-6 overflow-hidden">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                    </div>
                }
                endMessage={
                    <p className="text-center text-gray-500 mt-8 mb-8">
                        <b>You have seen all posts!</b>
                    </p>
                }
                className="space-y-6"
            >
                {posts.map((post: any) => (
                    <Cards
                        key={post.id}
                        username={post.user?.username || 'Unknown User'}
                        userImage={post.user?.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${post.userId}`}
                        postImage={post.id % 3 === 0 ? `https://picsum.photos/seed/${post.id}/800/600` : ""} // Add random images for better visual
                        postContent={post.body}
                        timestamp="2 hours ago" // DummyJSON doesn't have meaningful dates
                        likes={post.reactions?.likes || 0}
                        comments={0} // DummyJSON posts don't include comment counts in the list view
                        shares={post.views || 0}
                    />
                ))}
            </InfiniteScroll>
        </div>
    );
};

export default PostFeed;
