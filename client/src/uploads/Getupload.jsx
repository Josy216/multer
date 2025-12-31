import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';

function Getupload() {
  const [images, setImages] =useState([]);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch('http://localhost:3003/images');
        const data = await response.json();
        setImages(data); 
      } catch (error) {
        console.error('Error fetching images:', error);
      }
    };
    fetchImages();

  },[])

  return (
    <div>
      <h2>Uploaded Images</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', borderRadius: '8px' }}>
        {images.map((img) => ( 
          <img key={img.id} src={`http://localhost:3003${img.image_path}`} width={200} />
        ))}
      </div>
    </div>
  )
}

export default Getupload
