import Movie from "../models/Movie.js";

const resolvers = {
  Query: {
    // Get all movies
    movies: async () => {
      return await Movie.find().sort({ createdAt: -1 });
    },

    // Get movie by ID
    movie: async (_, { id }) => {
      return await Movie.findById(id);
    },

    // Get movies by director using STATIC method (lab requirement)
    moviesByDirector: async (_, { director_name }) => {
      return await Movie.findByDirector(director_name);
    },
  },

  Mutation: {
    // Insert new movie
    addMovie: async (_, args) => {
      const movie = new Movie(args);
      return await movie.save();
    },

    // Update movie
    updateMovie: async (_, { id, ...updates }) => {
      Object.keys(updates).forEach((k) => {
        if (updates[k] === undefined) delete updates[k];
      });

      const updated = await Movie.findByIdAndUpdate(id, updates, {
        new: true,
        runValidators: true,
      });

      if (!updated) throw new Error("Movie not found");
      return updated;
    },

    // Delete movie by ID
    deleteMovie: async (_, { id }) => {
      const deleted = await Movie.findByIdAndDelete(id);
      return !!deleted;
    },
  },

  Movie: {
    id: (parent) => parent._id?.toString?.() ?? parent.id,
    movie_age: (parent) => parent.movie_age ?? null,
    summary: (parent) => (parent.getMovieSummary ? parent.getMovieSummary() : null),
  },
};

export default resolvers;