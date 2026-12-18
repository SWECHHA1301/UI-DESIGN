import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  console.log(props.users)
  return (
    <div id='right' className="h-full w-2/3 p-6 gap-10 flex flex-nowrap overflow-x-auto ">
    {props.users.map(function(user, index){
      return <RightCard id={index} color={user.color} img={user.img} intro={user.intro} tag={user.tag} />
    })}
    </div>
  )
}

export default RightContent
