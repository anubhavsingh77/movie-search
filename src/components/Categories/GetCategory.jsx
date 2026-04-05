import { getMovies } from "../../api/api";
import { useEffect, useState } from "react";
import { Header } from "../header";
import '../HomePage.css'
import './Categories.css'
export function GetCategory({genre}){
    const [nowPlaying,setNowPlaying] = useState({results: []});
    useEffect(()=>{
        const fetchData = async ()=>{
            const data = await getMovies(genre);
            setNowPlaying(data);
        }
        fetchData();
    },[genre]);
    

if(Object.keys(nowPlaying).length === 0){
    return (<p>loading</p>);
}
 return(
     <div>
    
         
          <div className="trending-shows-container">
      <div className="trending-div-container">
      {nowPlaying.results.map((movie) => {
        return(
        <div className='trending-show-div' key = {movie.id}>
          {movie.poster_path && (<img className = 'trending-shows-img' src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
            
          />)}
        </div>
        )
      })}
      </div>
    </div>
     </div>

     
 );
}
