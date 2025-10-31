import React, { useRef, useState } from "react";
import rtu1 from "./images/rtu1.jpg"
import rtu2 from "./images/rtu2.jpg"
import rtu3 from "./images/rtu3.jpg"
import rtu4 from "./images/rtu4.jpg"
import rtu5 from "./images/rtu5.jpg"
import rtu6 from "./images/rtu6.jpg"


export default function InfiniteRoad() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const images = [
    rtu1.src,
    rtu2.src,
    rtu3.src,
    rtu4.src,
    rtu5.src,
    rtu6.src,
  ];

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true));
    }
  };

  return (
    <>
    <div className="perspective relative overflow-hidden cursor-pointer" onClick={toggleMusic}>
    <audio ref={audioRef} loop>
        <source src="https://res.cloudinary.com/de0ghhr8k/video/upload/v1749660484/uploads/musics/bat_coc_con_tim.mp3" type="audio/mpeg" />
      </audio>
      {/* Hành lang */}
      <div className="slider cursor-pointer">
        {images.map((_, i) => (
          <div className="corridor cursor-pointer" key={i}>
            <div className="wall left-wall">
              <img className="wall-img" src={images[2]} />
              <img className="wall-img" src={images[4]} />
              <img className="wall-img" src={images[3]} />

            </div>

            <div className="wall-down">
              <img
                className="wall-iii"
                src="https://png.pngtree.com/png-clipart/20250109/original/pngtree-red-carpet-png-image_19854010.png"
              />
            </div>

            <div className="wall right-wall">
              <img className="wall-img" src={images[1]} />
              <img className="wall-img" src={images[0]} />
              <img className="wall-img" src={images[5]} />
    
            </div>

            <div className="wall"></div>
            <div className="end-frame cursor-pointer" >
              <img 
                className="rounded-full w-20 h-20"
                src="https://pbs.twimg.com/profile_images/1912582510631858176/-Xbw2AcT_400x400.jpg"
                alt="End of corridor"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}
