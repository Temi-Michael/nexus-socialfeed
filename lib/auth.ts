
import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import connectToDatabase from './db';
import User from '@/models/User';
import { compare } from 'bcrypt';

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/login',
  },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email', placeholder: 'jsmith@gmail.com' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          console.error('Missing credentials');
          return null;
        }
        
        try {
          await connectToDatabase();
          const existingUser = await User.findOne({ email: credentials.email });

          if (!existingUser) {
            console.error('No user found with email:', credentials.email);
            return null;
          }

          if (existingUser.password) {
            const passwordMatch = await compare(credentials.password, existingUser.password);
            if (!passwordMatch) {
              console.error('Password mismatch for user:', credentials.email);
              return null;
            }
          } else {
            console.error('User has no password set:', credentials.email);
            return null;
          }

          return {
            id: existingUser._id.toString(),
            name: existingUser.name,
            email: existingUser.email,
            createdAt: existingUser.createdAt,
          };
        } catch (error) {
          console.error('Error in authorize function:', error);
          throw new Error('Authentication failed');
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        return {
          ...token,
          id: user.id,
          name: user.name,
          // @ts-ignore
          createdAt: user.createdAt,
        };
      }
      return token;
    },
    async session({ session, token }) {
      return {
        ...session,
        user: {
          ...session.user,
          id: token.id,
          name: token.name,
          // @ts-ignore
          createdAt: token.createdAt,
        },
      };
    },
  },
};
