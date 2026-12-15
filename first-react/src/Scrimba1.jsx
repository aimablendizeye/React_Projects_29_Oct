

import { useState } from 'react'
import movie from './assets/movie.png'

export default function () {

const [name, setName] =useState ({topTitle:"it's time to watch movie",
                                        
                                         bottomTitle:"Date of release"        
})


    return (

        
        <div>
            
            <p>{name.topTitle}</p>
            <img src={movie} alt="" />
            <p>{name.bottomTitle}</p>

            
        </div>
    )
}