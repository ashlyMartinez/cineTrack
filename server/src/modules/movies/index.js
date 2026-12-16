import { Router } from 'express';
import { MovieController } from './controller.js';

const router = Router(); 

router.get('/', (req, res)=>{
    res.json({sucess:true, data:[]});
})


router.get('/:id', MovieController.getMovieById);

export default router;