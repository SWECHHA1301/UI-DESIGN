import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
        <h2 className="text-xl font-semibold bg-white rounded-full h-12 w-12 flex justify-center items-center">{props.id + 1}</h2> 
        <div>
            <p className='text-white mb-14 text-xl leading-relaxed'>Motivated professional with strong problem-solving skills, a learning mindset, and a passion for technology, collaboration, and continuous growth.
            </p>
            <div className="flex justify-between"> 
                <button style={{backgroundColor: props.color}} className=" text-white px-8 py-3 rounded-full font-medium">{props.tag}</button>
                <button style={{backgroundColor: props.color}} className=" text-white px-4 py-3 rounded-full font-medium"><i className="ri-arrow-right-line" /></button>
            </div>
        </div>
       </div>
  )
}

export default RightCardContent
