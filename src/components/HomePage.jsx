import { useEffect } from "react";
import { useState } from "react";
import { Header } from "./header";
import { Details } from "./details/details";
import './HomePage.css'
import { getData } from "../api/api";

export function HomePage({user}) {
  const [data,setData] = useState({ results: [] });
  const [movie,setMovie] = useState(null);
  

  useEffect(() => {
    const fetchData = async () => {
    const response = await getData();
    setData(response);
    }
    fetchData();

  }, []);

  

  return (
    <>
    <Header user={user}/>


    <div className="trending-shows-container">
      <div className="trending-div-container">
      {data.results.map((movie) => {
        return(
        <div className='trending-show-div' key = {movie.id}
             onClick={()=>setMovie(movie)}
         >
          {movie.poster_path && (<img className = 'trending-shows-img' src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
            
          />)}
        </div>
        )
      })}
      </div>
    </div>
        {movie && <Details movie={movie} />}

    </>
  )
}
