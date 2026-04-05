import { Header } from "../header";
import { NowPlaying } from "./now-playing";
import { Popular } from "./popular";
import '../HomePage.css'
import './Categories.css'
export function Categories(){
//     const [nowPlaying,setNowPlayeing] = useState({results: []});
//     useEffect(()=>{
//         const fetchData = async ()=>{
//             const data = await getMovies('now_playing');
//             setNowPlayeing(data);
//         }
//         fetchData();
//     },[]);
    

// if(Object.keys(nowPlaying).length === 0){
//     return (<p>loading</p>);
// }
//  return(
//      <div>
//         <Header/>
//          <div className="tag-name">Now Playing</div>

         
//           <div className="trending-shows-container">
//       <div className="trending-div-container">
//       {nowPlaying.results.map((movie) => {
//         return(
//         <div className='trending-show-div' key = {movie.id}>
//           {movie.poster_path && (<img className = 'trending-shows-img' src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
            
//           />)}
//         </div>
//         )
//       })}
//       </div>
//     </div>
//      </div>

     
//  );
return (
    <>
    <Header/>
    <p>Now Playing</p>
    <NowPlaying/>
    <p>Popular</p>
     <Popular/> 
    </>

);
}
