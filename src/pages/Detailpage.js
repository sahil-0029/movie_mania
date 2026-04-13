import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'
import '../components/App.css';
import Video from '../components/video';

function Detailpage() {
  const params = useParams();
  const imageUrl = useSelector(state => state.movieData.imageUrl);

  const [data, setData] = useState({});
  const [cast, setCast] = useState({ crew: [] });
  const [showTrailer, setShowTrailer] = useState(false); // toggle modal

  // Fetch movie/tv details
  const fetchmoviedetail = async () => {
    try {
      const response = await axios.get(`/${params.explore}/${params.id}`);
      setData(response.data);
    } catch (error) {
      console.error("Error fetching details:", error);
    }
  };

  // Fetch cast & crew data
  const fetchcastdata = async () => {
    try {
      const castdata = await axios.get(`/${params.explore}/${params.id}/credits`);
      setCast(castdata.data);
    } catch (error) {
      console.error("Error fetching cast:", error);
    }
  };

  useEffect(() => {
    fetchmoviedetail();
    fetchcastdata();
    setShowTrailer(false); // hide trailer when changing movie/tv
  }, [params]);

  // Extract director & writer
  const director = cast.crew?.find(c => c.job === "Director");
  const writer = cast.crew?.find(c => c.job === "Writer" || c.job === "Screenplay");

  return (
    <div id='detailcontainer'>
      {/* Background backdrop */}
      <div 
        className="backdrop" 
        style={{ backgroundImage: `url(${imageUrl + data.backdrop_path})` }}
      ></div>

      <h3 id='detailheading'>{params.explore} details</h3>

      <div id='secdetail'>
        {/* Poster */}
        <div>
          <img src={imageUrl + data?.poster_path} id='posterimage' alt="poster"/>
          <button 
            id='trailerbutton' 
            onClick={() => setShowTrailer(true)}
          >
            Watch Trailer
          </button>
        </div>

        {/* Detail Box */}
        <div id='detailbox'>
          <div className="title">{data.original_title || data.name}</div>
          <div className="tagline">{data.tagline}</div>

          <div className="meta">
            <span>Rating:</span> {data.vote_average}
            <span>Views:</span> {data.vote_count}
            <span>Duration:</span> {data.runtime} min
          </div>

          <div className="overview">{data.overview}</div>

          <div className="meta">
            <span>Status:</span> {data.status}
            <span>Release:</span> {data.release_date || data.first_air_date}
            <span>Revenue:</span> ${data.revenue?.toLocaleString()}
          </div>

          <div className="credits">
            <div><span>Director:</span> {director?.name || "N/A"}</div>
            <div><span>Writer:</span> {writer?.name || "N/A"}</div>
          </div>
        </div>
      </div>

      {/* 🎬 Trailer Modal */}
      {showTrailer && (
        <div className="trailer-modal">
          <div className="trailer-content">
            <button className="close-btn" onClick={() => setShowTrailer(false)}>✖</button>
            <Video explore={params.explore} id={params.id} />
          </div>
        </div>
      )}
    </div>
  )
}

export default Detailpage;
