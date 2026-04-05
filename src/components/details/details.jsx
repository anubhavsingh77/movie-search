
import { useEffect, useState } from 'react';
import { getDetails } from '../../api/api';
import { addToFavorite } from '../database/database';
import { deleteFavorite } from '../database/database';
import { checkFavorite } from '../database/database';
import { auth } from '../../firebase';
import './details.css';

export function Details({movie}){
    const [details,setDetails] = useState(null);
    const [isFavorite,setIsFavorite] = useState(false);

    async function handleFavo(){
    if(!isFavorite){
        await addToFavorite(movie);
        setIsFavorite(true);
    } else {
        await deleteFavorite(movie);
        setIsFavorite(false);
    }

}
   useEffect(()=>{
    if(!movie) return;

    const fetchDetails = async () =>{
        try{
            const response = await getDetails(movie.id);
            setDetails(response);

            const user = auth.currentUser;
            if(!user) return;   

            const fav = await checkFavorite(movie.id);
            setIsFavorite(fav);
        }
        catch(error){
            console.log(error);
        }
    }

    fetchDetails();
}, [movie.id]);
    if(!details){
        return(
            <>loading</>
        )
    }
    return(
        <div className='details-card'>
            <div className='details'>
                {details.poster_path && <img className = "details-img" src={`https://image.tmdb.org/t/p/w500/${details.poster_path}`}/>}
                <div className='para-container'>
                    <h2>{details.original_title}</h2>
                    <p>{details.overview}</p>
                      <i onClick={handleFavo} className="fa-solid fa-heart" 
        style={{ color: isFavorite ? "orange" : "grey", fontSize: "22px" }}></i>            
                    
                </div>
                
            
              </div>
        </div>
    )
}