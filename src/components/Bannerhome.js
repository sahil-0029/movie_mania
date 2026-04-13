import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom'; // added

function Bannerhome() {
  const bannerData = useSelector(state => state.movieData.movies);
  const imageUrl = useSelector(state => state.movieData.imageUrl);

  return (
    <div className='w-full'>
      <section className="w-full flex flex-row overflow-x-auto snap-x snap-mandatory">
        {bannerData.map((data, index) => (
          <Link 
            key={index} 
            // Use media_type if available, fallback to "movie"
            to={`/${data.media_type || 'movie'}/${data.id}`} 
            className="flex-shrink-0 w-screen h-screen relative snap-start"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            {/* Banner image */}
            <img 
              src={imageUrl && data?.backdrop_path ? imageUrl + data.backdrop_path : ""} 
              alt={data.title || data.name} 
              className="w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute bottom-8 w-full pl-6 text-white text-3xl font-bold drop-shadow-lg">
              {data.title || data.name}
              <p className="w-2/5 text-xl pt-6 text-white drop-shadow-lg font-semibold">
                {data.overview || "No description available."}
              </p>
              <div className="flex">
                <p className="pt-3 text-xl">
                  RATING : {data.vote_average ? Number(data.vote_average).toFixed(1) : "N/A"}/10 
                  ({data.vote_count ? Number(data.vote_count / 1000).toFixed(2) : "0"}K votes)
                </p>
                <button className="btn btn-primary ml-6 max-h-10 mt-2 bg-yellow-600 text-black font-semibold">
                  Play Now
                </button>
              </div>
            </div>
          </Link>
        ))}
      </section>
    </div>
  )
}

export default Bannerhome;
