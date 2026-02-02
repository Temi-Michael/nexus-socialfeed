import React from 'react';
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { FaComment, FaShare } from "react-icons/fa";

interface SocialMediaCardProps {
  username: string;
  userImage: string;
  postImage: string;
  postContent: string;
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
}

export default function Cards({
  username,
  userImage,
  postImage,
  postContent,
  timestamp,
  likes,
  comments,
  shares,
}: SocialMediaCardProps) {
  return (
    <article className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 w-full max-w-xl mx-auto mb-6 overflow-hidden">
      {/* Header */}
      <div className="flex items-center p-4">
        <img
          src={userImage}
          alt={`${username}'s profile`}
          className="w-10 h-10 rounded-full object-cover mr-3 border border-gray-100 dark:border-gray-700"
        />
        <div className="flex flex-col">
          <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight hover:underline cursor-pointer">
            {username}
          </h3>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {timestamp}
          </span>
        </div>
      </div>

      {/* Post Image */}
      {postImage && (
        <div className="w-full aspect-[4/3] relative bg-gray-100 dark:bg-gray-800">
          <img
            src={postImage}
            alt="Post content"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      )}

      {/* Content & Actions */}
      <div className="p-4">
        <p className="text-gray-800 dark:text-gray-200 text-sm mb-4 leading-relaxed">
          {postContent}
        </p>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
          <div className="flex items-center space-x-6 text-gray-500 dark:text-gray-400">
            <button
              type="button"
              className="group flex items-center space-x-1.5 hover:text-red-500 transition-colors duration-200 focus:outline-none"
              aria-label="Like post"
            >
              <AiOutlineHeart className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
              <span className="text-sm font-medium group-hover:text-red-500">{likes}</span>
            </button>

            <button
              type="button"
              className="group flex items-center space-x-1.5 hover:text-blue-500 transition-colors duration-200 focus:outline-none"
              aria-label="Comment on post"
            >
              <FaComment className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
              <span className="text-sm font-medium group-hover:text-blue-500">{comments}</span>
            </button>

            <button
              type="button"
              className="group flex items-center space-x-1.5 hover:text-green-500 transition-colors duration-200 focus:outline-none"
              aria-label="Share post"
            >
              <FaShare className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
              <span className="text-sm font-medium group-hover:text-green-500">{shares}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
