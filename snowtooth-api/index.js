import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { gql } from "graphql-tag";
import { GraphQLScalarType } from "graphql";
import lifts from "./data/lifts.json" assert { type: "json" };
import trails from "./data/trails.json" assert { type: "json" };

const typeDefs = gql`
  scalar Date
  """
  The Lift type is the core object within our Snowtooth API. 🚡
  """
  type Lift {
    "A unique identifier for our lift."
    id: ID!
    "The name of the lift"
    name: String!
    "The lift's status: OPEN, CLOSED, HOLD"
    status: LiftStatus!
    "The number of people who can ride each chair or gondola safely"
    capacity: Int
    "Whether or not this lift is open at night."
    night: Boolean
    "How many feet in elevation this lift climbs"
    elevationGain: Int
    "The trails that are accessible off of this lift"
    trailAccess: [Trail!]!
  }
  enum LiftStatus {
    OPEN
    CLOSED
    HOLD
  }

  type Trail {
    id: ID!
    name: String!
    status: TrailStatus!
    difficulty: Difficulty!
    groomed: Boolean!
    trees: Boolean!
    accessedByLifts: [Lift!]!
  }

  enum Difficulty {
    intermediate
    beginner
    advanced
    expert
  }

  enum TrailStatus {
    OPEN
    CLOSED
  }

  type Query {
    liftCount: Int!
    allLifts: [Lift!]!
    findLiftById(id: ID!): Lift!
    trailCount: Int!
    allTrails: [Trail!]!
    findTrailById(id: ID!): Trail!
  }
  type Mutation {
    setLiftStatus(
      id: ID!
      status: LiftStatus!
    ): SetLiftStatusPayload!
    setTrailStatus(id: ID!, status: TrailStatus!): Trail!
  }
  type SetLiftStatusPayload {
    lift: Lift
    changed: Date
  }
`;

const resolvers = {
  Query: {
    liftCount: () => lifts.length,
    allLifts: () => lifts,
    findLiftById: (parent, { id }) =>
      lifts.find((lift) => id === lift.id),
    trailCount: () => trails.length,
    allTrails: () => trails,
    findTrailById: (parent, { id }) =>
      trails.find((trail) => id === trail.id)
  },
  Mutation: {
    setLiftStatus: (parent, { id, status }) => {
      let updatedLift = lifts.find(
        (lift) => id === lift.id
      );
      updatedLift.status = status;
      return {
        lift: updatedLift,
        changed: new Date()
      };
    },
    setTrailStatus: (parent, { id, status }) => {
      let updatedTrail = trails.find(
        (trail) => id === trail.id
      );
      updatedTrail.status = status;
      return updatedTrail;
    }
  },
  Lift: {
    trailAccess: (parent) =>
      parent.trails.map((id) =>
        trails.find((t) => id === t.id)
      )
  },
  Trail: {
    accessedByLifts: (parent) =>
      parent.lift.map((id) =>
        lifts.find((l) => id === l.id)
      )
  },
  Date: new GraphQLScalarType({
    name: "Date",
    description: "A valid datetime value",
    parseValue: (value) => new Date(value),
    parseLiteral: (ast) => new Date(ast.value),
    serialize: (value) => new Date(value).toISOString()
  })
};

async function startApolloServer() {
  const server = new ApolloServer({ typeDefs, resolvers });
  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 }
  });
  console.log(`Snowtooth server running at ${url}`);
}

startApolloServer();
