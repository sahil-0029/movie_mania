import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import './App.css';

const Card = ({ data, explore }) => {
  const imageUrl = useSelector(state => state.movieData.imageUrl);

  return (
    <div>
      {/* Link to Detailpage with both params */}
     <Link
            to={`/${explore || data.media_type || 'movie'}/${data.id}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >

        <div id='card'>
          <img
            id='cardimg'
            src={imageUrl + data?.poster_path}
            alt={data.title || data.name}
          />
          <div id='cardtitle'>
            {data.title || data.name}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Card;
