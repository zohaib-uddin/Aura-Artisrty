import React from 'react';

// ─── Video Imports ─────────────────────────────────────────────────────────────
import videoMain from '../assets/videos/showcase-main.mp4';
import video01 from '../assets/videos/showcase-01.mp4';
import video02 from '../assets/videos/showcase-02.mp4';
import video03 from '../assets/videos/showcase-03.mp4';
import video04 from '../assets/videos/showcase-04.mp4';

export const VideoShowcaseSection: React.FC = () => {
  return (
    <section className="relative w-full z-10 py-16 sm:py-20">
      <div className="max-w-[1400px] mx-auto px-2 sm:px-4">
        
        {/* ─── Video Grid: 1 Big Left + 4 Small Right ─────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-3">
          
          {/* LEFT: Big Main Video */}
          <div className="relative w-full aspect-video lg:aspect-auto lg:h-full overflow-hidden bg-black">
            <video
              src={videoMain}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          </div>

          {/* RIGHT: 2x2 Grid of 4 Videos */}
          <div className="grid grid-cols-2 grid-rows-2 gap-2 sm:gap-3">
            
            {/* Top-Left */}
            <div className="relative w-full aspect-video overflow-hidden bg-black">
              <video
                src={video01}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            {/* Top-Right */}
            <div className="relative w-full aspect-video overflow-hidden bg-black">
              <video
                src={video02}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            {/* Bottom-Left */}
            <div className="relative w-full aspect-video overflow-hidden bg-black">
              <video
                src={video03}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            {/* Bottom-Right */}
            <div className="relative w-full aspect-video overflow-hidden bg-black">
              <video
                src={video04}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};