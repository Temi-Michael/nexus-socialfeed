import { gql } from '@apollo/client';

export const GET_POSTS = gql`
  query GetPosts($limit: Int, $skip: Int, $userId: ID) {
    getPosts(limit: $limit, skip: $skip, userId: $userId) {
      id
      title
      body
      tags
      reactions {
        likes
        dislikes
      }
      views
      userId
      user {
        id
        username
        firstName
        lastName
        image
      }
    }
  }
`;
