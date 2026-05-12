// to run : npm run dev

// to save :
const express = require('express');
const { ApolloServer , gql } = require('apollo-server-express');

// Run the server on a port specified in our .env file or port 4000
const port = process.env.PORT || 4000;

// for now we putting the notes (the data) in an variable array 
// later we will put them in a database
let notes = [
    { id : '1', content: 'This is a note', author: "Adam Scott" },
    { id : '2', content: 'This is another note', author: "Pearl Liam" },
    { id : '3', content: 'This is an extra note', author: "Riley Roct" }
];

// schema 
const typeDefs = gql`
    type Query {
        hello: String!
        notes: [Note!]!
        note(id: ID!): Note!
    }
    type Note {
        id: ID!
        content: String!
        author: String!
    }
    type Mutation { 
        newNote(content: String!): Note!
    }
`;
// resolvers for schema field 
const resolvers = {
    Query : {
        hello : () => 'Hello world',
        notes: () => notes,
        note: (parent, args) => {
            return notes.find(note => note.id === args.id);i
        }
    },
    Mutation : {
        newNote: (parent, args) => {
            let noteValue = {
                id: String(notes.length + 1),
                content: args.content,
                author: 'Adam Scott'
            };
            notes.push(noteValue);
            return noteValue;
        }
    },
};

const app = express();

// server set up
const server = new ApolloServer({ typeDefs, resolvers});

// Apply the Apollo GraphQL middleware and set the path to /api”
server.applyMiddleware({ app, path: '/api' });

app.listen({ port }, () => 
    console.log(
        `GraphQL Server running at http://localhost:${port}${server.graphqlPath}`
    )
);


