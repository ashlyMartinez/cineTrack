import { supabase } from '../../config/supabase.js'; 

const BASE_URL = `https://api.themoviedb.org/3/movie/`;

export const MovieService = {

    async getMovieById(id){
        // Validate ID
        // Note: Remember params are typically coming in as string from URLs 
        const numericId  = Number(id);
        if(!Number.isInteger(numericId) || numericId <= 0){
            const err = new Error('Invalid movie Id'); 
            err.statusCode = 400; 
            throw err 
        }

        // Check Token + Call TMDB Api
        const token = process.env.TMDB_READ_ACCESS_TOKEN; 
        if(!token){
            const err = new Error('Missing Token: Cannot connect to TMDB API')
            err.statusCode = 500; 
            throw err;
        }

        const url = `${BASE_URL}${numericId}`;
        const response = await fetch(url, {
            headers:{
                Authorization: `Bearer ${token}`, 
                Accept: 'application/json'
            },
        });

        // Error Check Api Res
        // Note: 404 and 401 still makes res.ok === false
        if(!response.ok){ 
            const err = new Error(
                response.status === 404?
                `Invalid Movie ID: Movie with ID ${numericId} not found`: 
                `Failed API Connection: TMDB request failed with status ${response.status}`
            );

            err.statusCode = response.status === 404 ? 404 : 502;
            throw err;
        }

        const rawMovie = await response.json();

        // Construct Return Object 
        return {
            status: 'connected', 
            movieData: {
                id: rawMovie.id, 
                title: rawMovie.title, 
                releaseDate: rawMovie.release_date, 
                duration: rawMovie.runtime, 
                genres: (rawMovie.genres ?? []).map((g)=>g.name), 
                overview: rawMovie.overview, 
                posterPath: rawMovie.poster_path, 
                backdropPath: rawMovie.backdrop_path,
                rating: rawMovie.vote_average, 
            }
        }
    },
}