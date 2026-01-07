import React from 'react'
interface props{
    params: {photoId : string}
}
const PhotoDetails = ({params}: props) => {
  return (
    <div>PhotoDetails {params.photoId}</div>
  )
}

export default PhotoDetails