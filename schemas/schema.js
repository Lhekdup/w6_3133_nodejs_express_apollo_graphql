import gql from "graphql-tag";

const typeDefs = gql`
  type Movie {
    id: ID!
    name: String!
    director_name: String!
    production_house: String!
    release_date: String!
    rating: Float!

    # extra (based on your Mongoose virtual/method)
    movie_age: Int
    summary: String
  }

  type Query {
    movies: [Movie!]!
    movie(id: ID!): Movie
    moviesByDirector(director_name: String!): [Movie!]!
  }

  type Mutation {
    addMovie(
      name: String!
      director_name: String!
      production_house: String!
      release_date: String!
      rating: Float!
    ): Movie!

    updateMovie(
      id: ID!
      name: String
      director_name: String
      production_house: String
      release_date: String
      rating: Float
    ): Movie!

    deleteMovie(id: ID!): Boolean!
  }
`;

export default typeDefs;