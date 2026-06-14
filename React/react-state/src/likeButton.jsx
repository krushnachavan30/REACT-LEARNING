import { useState } from "react";


export default function LikeButton(){
let [isLike, setLike]= useState(false);
    function toggleLike(){
         
        setLike(!isLike);
    }
    return(
        <>
        <p onClick={toggleLike}>  

            {
            isLike ? (<i className="fa-regular fa-heart"></i>):(<i className="fa-solid fa-heart"></i>)
            }
            </p>
        </>
        
    );
    
}