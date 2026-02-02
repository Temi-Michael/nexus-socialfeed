import React from 'react';
import Post from './Post';

const Feed = () => {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <Post />
      <Post />
      <Post />
    </div>
  );
};

export default Feed;
