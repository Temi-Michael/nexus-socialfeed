import React from 'react';

const Post = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 mb-4">
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full mr-3"></div>
        <div>
          <p className="font-semibold text-gray-900 dark:text-white">User Name</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">2 hours ago</p>
        </div>
      </div>
      <p className="text-gray-800 dark:text-gray-300 mb-4">
        This is a placeholder for a post. The actual content will be fetched from the GraphQL API.
      </p>
      <div className="flex justify-between text-gray-500 dark:text-gray-400">
        <button className="hover:text-indigo-600">Like</button>
        <button className="hover:text-indigo-600">Comment</button>
        <button className="hover:text-indigo-600">Share</button>
      </div>
    </div>
  );
};

export default Post;
