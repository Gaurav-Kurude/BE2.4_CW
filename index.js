const  {initializeDatabase} = require("./db/db.connect");

const Movie = require("./models/movie.models");
initializeDatabase();


const newMovie = {
  title: "New Movie",
  releaseYear: 2023,
  genre: ["Drama"],
  director: "Aditya Roy Chopra",
  actors: ["Actor1", "Actor2"],
  language: "Hindi",
  country: "India",
  rating: 6.1,
  plot: "A young man and woman fall in love on a London trip.",
  awards: "IFA Filmfare Awards",
  posterUrl: "https://example.com/new-poster1.jpg",
  trailerUrl: "https://example.com/new-trailer1.mp4",
};

async function createMovie(movieData) {
    try {
        const movie = new Movie(movieData);
        const saveMovie = await movie.save();
        console.log(saveMovie);
    }catch (error) {
        throw error;
    }
}

// createMovie(newMovie);

// find a movie with a Particular title
async function readMovieByTitle(movieTitle){
  try{
    const movie = await Movie.findOne({title: movieTitle});
    console.log(movie);
  } catch(error){
    throw error
  }
}
// readMovieByTitle("3 Idiots");

// to get all the movies in database
async function readAllMovies(){
    try{
      const allMovies = await Movie.find()
      console.log(allMovies);
    } catch(error){
        throw error
    }
}
// readAllMovies();

async function readMovieByDirector(directorName){
    try{
      const movieByDirector = await Movie.findOne({director: directorName});
      console.log(movieByDirector);
    } catch(error){
        throw error
    }
}
// readMovieByDirector("Kabir Khan");


// find movie by Id and updates it's rating

async function updateMovie(movieId, dataToUpdate){
  try{
    const updatedMovie = await Movie.findByIdAndUpdate(movieId, dataToUpdate, {new: true});
    console.log(updatedMovie);
  } catch(error){
    console.log("Error in updating movie rating", error);
  }
}

// updateMovie("6a390916df9a26e808b52a6d", {releaseYear: 2002});


// find one data and updates it's value

async function updateMovieDetails(movieTitle, dataToUpdate){
  try{
    const updatedMovie = await Movie.findOneAndUpdate({title: movieTitle}, dataToUpdate,{new: true})
    console.log(updatedMovie);
  } catch(error){
    console.log("Error in changing data",error);
  }
}

// updateMovieDetails("Kabhi Khushi Kabhie Gham", {releaseYear: 2001})



// find a movie by id and delete from the database

async function deleteMovie(movieId){
  try{
    const deleteMovie = await Movie.findByIdAndDelete(movieId); 
  } catch(error){
    console.log("Error in delecting movie", error);
  }
}
// deleteMovie("6a3bae1614bcf8e89d67f19d")



// find movie by title and delete it from database
async function deleteMovie(movieTitle){
  try{
    const deletedMovie = await Movie.findOneAndDelete({title:movieTitle});
    console.log("This movie was deleted:", deletedMovie);
  } catch(error){
    console.log("Error in deleting movie from DB");
  }
}
deleteMovie("Gully Boy");