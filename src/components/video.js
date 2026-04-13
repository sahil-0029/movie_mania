import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function Video({ explore, id }) {
  const [videoKey, setVideoKey] = useState(null);

  const fetchVideo = async () => {
    try {
      const response = await axios.get(`/${explore}/${id}/videos`);
      const trailers = response.data.results?.filter(
        (v) => v.type === "Trailer" && v.site === "YouTube"
      );
      if (trailers?.length > 0) {
        setVideoKey(trailers[0].key);
      }
    } catch (error) {
      console.error("Error fetching video:", error);
    }
  };

  useEffect(() => {
    fetchVideo();
  }, [explore, id]);

  if (!videoKey) return null; // no trailer available

  return (
    <div id='videosection'>
      <h3 className='videotitle' id='videobut'>Watch Trailer</h3>
      <iframe
        width="100%"
        height="400"
        src={`https://www.youtube.com/embed/${videoKey}`}
        title="YouTube trailer"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
}

export default Video;
