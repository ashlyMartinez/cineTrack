import { MovieService } from "./service.js";


export const MovieController = {
    async getMovieById(req, res){
        // Add try block 
        try {
            // Get ID from request
            const { id } = req.params;

            // Create Variable for JSON obj res
            const movieResult = await MovieService.getMovieById(id);


            res.status(200).json({
                success: true, 
                status: movieResult.status,
                service: 'tmdb-api', 
                timeStamp: new Date().toISOString(), 
                movieData: movieResult.movieData, 
                
            })

        }catch (error){
            const statusCode = error.statusCode || 500; 

            res.status(statusCode).json({
                success: false, 
                service: 'tmdb-api', 
                error: error.message,
                
            })


        }
    }
}