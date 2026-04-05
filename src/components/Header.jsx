import { NavLink } from 'react-router-dom';
import './Header.css';
// import userIcon from '../assets/icons/user.png';
export function Header({user}){
    return(
        <>
            <div className="header-container">
                <div className='categories-container'>
                    <NavLink className="moveis-link" to="/movies">
                        <div className='category'>Movies</div>
                    </NavLink>
                    <div className='category'>TV Shows</div>
                    <div className='category'>Categories</div>
                </div>
                <div className='icon-container'>
                    <i className ="fa-solid fa-magnifying-glass"></i>
                    {user ? (
                        <NavLink to="/account">
                            <i className ="fa-solid fa-user"></i>
                        </NavLink>
                        ) 
                        :
                        (<NavLink to="/signup">
                            <span>Sign Up</span>
                        </NavLink>
                    )}
                    


                </div>
            </div>
        </>
    )
}