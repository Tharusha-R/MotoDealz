import React from 'react'

const BlurCircle = ({top = "auto", left = "auto", right = "auto", bottom = "auto"}) => {
  return (
    <div className=' absolute -z-10 h-60 w-60 aspect-square rounded-full bg-blue-300 blur-3xl'
    style={{top: top, left: left, right: right, bottom: bottom}}>

    </div>
  )
}

export default BlurCircle;