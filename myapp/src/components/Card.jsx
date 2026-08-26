import React from 'react'

const Card = (data) => {
  return (
    <div>
        
    <div className='card'>
        <img src={data.img} alt="" srcset="" />
          <h1>{data.user}</h1>
          <p>
            {data.bio}
          </p>

          <button>Follow</button>
      </div>

    </div>
  )
}

export default Card