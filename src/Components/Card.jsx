import React from 'react'
import "./Card.css"

const Card = ({image,title,desc}) => {
    return (
        <>
        <div className='card-container'>
           <div className='img-dev'> <img className='card-img' src={image} alt="image" /></div>
            <h3>{title}</h3>
            <p>{desc}</p>
        </div>

        
       
         </>
    )
}

export default Card
