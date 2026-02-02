import { gql } from '@apollo/client';

export const CREATE_POST = gql`
  mutation CreatePost($content: String!, $image: String) {
    createPost(content: $content, image: $image) {
      id
      body
      title
      image
      userId
      user {
        id
        username
        image
      }
    }
  }
`;
