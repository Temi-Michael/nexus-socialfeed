import { ApolloServer } from '@apollo/server';
import { startServerAndCreateNextHandler } from '@as-integrations/next';
import { typeDefs, resolvers } from '@/lib/graphql/schema'; // Import from schema.ts

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const handler = startServerAndCreateNextHandler(server, {
  context: async () => {
    try {
      const session = await getServerSession(authOptions);
      return { session };
    } catch (e) {
      console.error("Error getting session:", e);
      return { session: null };
    }
  },
});

export { handler as GET, handler as POST };
