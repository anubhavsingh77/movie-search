import axios from 'axios';
export const getData = async () => {
    const {data} = await axios.get('https://api.themoviedb.org/3/trending/all/day?language=en-US',{
        headers: {
             Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
        }
    });
    return data;

};

export const getMovies = async (genre) => {
    const {data} = await axios.get(`https://api.themoviedb.org/3/movie/${genre}`,{
        headers: {
             Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
        }
    });
    return data;

};
export const getDetails = async(id)=>{
    const {data} = await axios.get(`https://api.themoviedb.org/3/movie/${id}`,{
        headers:{
            Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
        }
    });
    return data;
}
export const getAccountDetails = async()=>{
    const {data} = await axios.get('https://api.themoviedb.org/3/account/22672881',{
        headers:{
        Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`
        }
    });
    return data;
}