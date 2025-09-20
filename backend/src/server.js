const express = require('express');
const { ApolloServer } = require('apollo-server-express');
const { createServer } = require('http');
const { SubscriptionServer } = require('subscriptions-transport-ws');
const { execute, subscribe } = require('graphql');
const { makeExecutableSchema } = require('@graphql-tools/schema');
const { PubSub } = require('graphql-subscriptions');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const admin = require('firebase-admin');

// Create PubSub instance for subscriptions
const pubsub = new PubSub();

// Load environment variables
dotenv.config();

// Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.applicationDefault(),
  // Add other Firebase config options as needed
});

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch((err) => console.error('MongoDB connection error:', err));

// Initialize Apollo Server
const startApolloServer = async () => {
  // Create schema from typeDefs and resolvers
  const schema = makeExecutableSchema({
    typeDefs: require('./graphql/schema'),
    resolvers: require('./graphql/resolvers')
  });

  const server = new ApolloServer({
    schema,
    context: ({ req }) => {
      // Add authentication context here
      const token = req.headers.authorization || '';
      // Token verification logic will be implemented later
      return { token, pubsub };
    },
  });

  await server.start();
  server.applyMiddleware({ app });

  // Set up subscription server
  SubscriptionServer.create(
    {
      schema,
      execute,
      subscribe,
      onConnect: () => ({ pubsub }),
    },
    {
      server: httpServer,
      path: '/graphql',
    }
  );
};

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// Create HTTP server
const httpServer = createServer(app);

// Start server
const PORT = process.env.PORT || 4000;
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`GraphQL endpoint: http://localhost:${PORT}/graphql`);
  console.log(`WebSocket endpoint: ws://localhost:${PORT}/graphql`);
});

startApolloServer();