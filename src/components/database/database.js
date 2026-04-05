import { doc,setDoc,deleteDoc,getDocs, collection,getDoc } from "firebase/firestore";
import { db ,auth} from "../../firebase";

export const addToFavorite = async (movie)=>{

    const user = auth.currentUser;

    if(user){
     await setDoc(doc(db,"users",user.uid,"Favorites",movie.id.toString()),{
        id:movie.id,
        title:movie.original_title,
        poster:movie.poster_path,
     });

}
}
export const deleteFavorite = async (movie)=>{
    const user = auth.currentUser;
    await deleteDoc(doc(db,"users",user.uid,"Favorites",movie.id.toString()))
}
export const readFavorite = async ()=>{
    const user = auth.currentUser;
    if(user){
    const a = await getDocs(collection(db,"users",user.uid,"Favorites"));
    console.log(a);
    }
    else return[]

}
export const checkFavorite = async (movieId)=>{
    const user = auth.currentUser;
    if(!user) return false;
    const ref = doc(db,"users",user.uid,"Favorites",movieId.toString())
    const snap = await getDoc(ref);
    return snap.exists();

}