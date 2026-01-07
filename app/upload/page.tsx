"use client";
import { CldUploadWidget, CldImage } from 'next-cloudinary'
import React, { useState } from 'react'

interface CloudanaryID {
  public_id : string
}
const UploadPage = () => {
  const [publicId,setPublicId] = useState("");
  return (
    <>
    {publicId && <CldImage src={publicId} alt="uploaded image" width='270' height='180' />}
    <CldUploadWidget uploadPreset='nyImages' onSuccess={(result)=>{
      if(result.event !== "success") return;
      const info = result.info as CloudanaryID;
      setPublicId(info.public_id)
    }
    
    }
    options={{
      sources:['local'],
      cropping: true
    }}
    >
        {
            ({open})=><button className='btn btn-primary' onClick={() => open()}>Upload</button>
        }

    </CldUploadWidget>
    </>
  )
}

export default UploadPage