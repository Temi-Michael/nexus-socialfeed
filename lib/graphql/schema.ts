import { gql } from 'graphql-tag';
import connectToDatabase from '../db';
import Post from '@/models/Post';
import User from '@/models/User';

export const typeDefs = gql`
  type User {
    id: ID!
    username: String
    firstName: String
    lastName: String
    image: String
    email: String
  }

  type Reactions {
    likes: Int
    dislikes: Int
  }

  type Post {
    id: ID!
    title: String
    body: String!
    userId: ID!
    tags: [String]
    reactions: Reactions
    views: Int
    user: User
    image: String
  }

  type Query {
    getPosts(limit: Int, skip: Int, userId: ID): [Post]
  }

  type Mutation {
    createPost(content: String!, image: String): Post
  }
`;

export const resolvers = {
  Query: {
    getPosts: async (_: any, { limit = 10, skip = 0, userId }: { limit: number; skip: number; userId?: string }) => {
      try {
        await connectToDatabase();
        
        let localPosts: any[] = [];
        const query: any = {};
        if (userId) {
            // If filtering by user, handle ObjectId vs numeric ID
            if (userId.match(/^[0-9a-fA-F]{24}$/)) {
                 query.userId = userId;
            } else {
                 // If numeric, it's likely a remote user, but we can't easily filter local posts by numeric remote ID unless we stored them that way. 
                 // For now, if numeric, assume it's for remote fetch only, or no local posts match.
            }
        }

        if (skip < 10 || userId) { 
             // If filtering by user, we might want all their local posts
             localPosts = await Post.find(query).sort({ createdAt: -1 }).limit(limit);
        }

        let remotePostsUrl = `https://dummyjson.com/posts?limit=${limit}&skip=${skip}`;
        if (userId && !userId.match(/^[0-9a-fA-F]{24}$/)) {
             remotePostsUrl = `https://dummyjson.com/users/${userId}/posts?limit=${limit}&skip=${skip}`;
        } else if (userId) {
             // If it's a local user (ObjectId), they have no remote posts in dummyjson
             // So we should fetch 0 remote posts
             remotePostsUrl = "";
        }

        let remotePosts: any[] = [];
        if (remotePostsUrl) {
            const response = await fetch(remotePostsUrl);
            const data = await response.json();
            if (data && data.posts && Array.isArray(data.posts)) {
                remotePosts = data.posts.map((post: any) => ({
                    ...post,
                    body: post.body,
                    title: post.title,
                    userId: post.userId,
                    id: post.id,
                    reactions: post.reactions,
                    tags: post.tags,
                    views: post.views
                }));
            }
        }

        const formattedLocalPosts = localPosts.map((post) => ({
            id: post._id.toString(),
            body: post.content,
            title: "User Post",
            userId: post.userId.toString(),
            image: post.image,
            tags: [],
            reactions: { likes: 0, dislikes: 0 },
            views: 0
        }));

        return [...formattedLocalPosts, ...remotePosts];
      } catch (error) {
        console.error("Error fetching posts:", error);
        return [];
      }
    },
  },
  Mutation: {
    createPost: async (_: any, { content, image }: { content: string; image?: string }, context: any) => {
      const { session } = context;
      if (!session || !session.user) {
        throw new Error("Not authenticated");
      }

      await connectToDatabase();
      const user = await User.findOne({ email: session.user.email });
      if (!user) {
        throw new Error("User not found");
      }

      const newPost = new Post({
        content,
        image,
        userId: user._id,
      });

      await newPost.save();
      
      return {
            id: newPost._id.toString(),
            body: newPost.content,
            title: "User Post",
            userId: newPost.userId.toString(),
            image: newPost.image,
            tags: [],
            reactions: { likes: 0, dislikes: 0 },
            views: 0
      };
    },
  },
  Post: {
    user: async (parent: any) => {
      try {
        // Check if userId is a valid Mongo ObjectId
        if (typeof parent.userId === 'string' && parent.userId.match(/^[0-9a-fA-F]{24}$/)) {
            await connectToDatabase();
            const user = await User.findById(parent.userId);
            if (user) {
                return {
                    id: user._id.toString(),
                    username: user.name, // Mapping name to username for consistency
                    firstName: user.name.split(' ')[0],
                    lastName: user.name.split(' ')[1] || '',
                    image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`, // Generate avatar
                    email: user.email
                };
            }
        }

        // Fallback to DummyJSON for standard numeric IDs
        const response = await fetch(`https://dummyjson.com/users/${parent.userId}`);
        const data = await response.json();
        return data;
      } catch (error) {
        console.error(`Error fetching user ${parent.userId}:`, error);
        return null;
      }
    },
  },
};
