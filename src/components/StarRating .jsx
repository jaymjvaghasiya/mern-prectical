import React from 'react'

export const StarRating = ({rating}) => {
     const totalStars = 5;

    return (
        <div className="star-rating">
            {
                [...Array(totalStars)].map((_, index) => {
                    if(rating >= index + 1) {
                        return <i class="fa-solid fa-star" style={{color: "#ffd701"}}></i>
                    } else if(rating >= index + 1 - 0.5) {
                        return <i class="fa-solid fa-star-half-stroke" style={{color: "#ffd701"}}></i>
                    } else {
                        return <i class="fa-regular fa-star" style={{color: "#ffd701"}}></i>
                    }
                })
            }
        </div>
    )
}
