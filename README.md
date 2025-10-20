# Snowtooth API 🚡

A GraphQL API for managing ski resort lifts and trails using Apollo Server.

**Course Project:** From [Learning GraphQL](https://www.linkedin.com/learning/learning-graphql-26123229/an-introduction-to-graphql?resume=false&u=3322) on LinkedIn Learning

## Quick Start

```bash
npm install
npm run dev
```

Server runs at `http://localhost:4000`

## Schema

**Main Types:**
- `Lift` - ski lifts with status, capacity, elevation
- `Trail` - trails with difficulty, conditions, grooming status

**Operations:**
- Query: `allLifts`, `allTrails`, `findLiftById`, `findTrailById`, counts
- Mutation: `setLiftStatus`, `setTrailStatus`

## Example Query

```graphql
query {
  allLifts {
    id
    name
    status
    trailAccess {
      name
      difficulty
    }
  }
}
```

## Testing

Use `graphql-queries.http` with VS Code REST Client extension for sample requests.

## Tech Stack

- Apollo Server 4
- GraphQL
- Node.js ES Modules