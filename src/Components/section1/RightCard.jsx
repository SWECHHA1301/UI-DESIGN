import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className="h-full shrink-0 w-80 rounded-4xl overflow-hidden relative">
      <img src={props.img} alt="Card Image" className="h-full w-full object-cover rounded-4xl" />
       <RightCardContent id={props.id} color={props.color} intro={props.intro} tag={props.tag} />
    </div>
   
  )
}

export default RightCard
