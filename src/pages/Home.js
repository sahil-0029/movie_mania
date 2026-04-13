import React, { useEffect, useState } from 'react';
import Bannerhome from '../components/Bannerhome';
import { useSelector } from 'react-redux';
import Cardprop from '../components/Cardprop';
import axios from 'axios';

const Home = () => {
  const trendingData = useSelector(state => state.movieData.movies);

  const [nowplaying, setNowplaying] = useState([]);
  const [popular, setPopular] = useState([]);
  const [upcoming, setupcoming] = useState([]);

  const fetchnowplaying = async() => {
    try {
      const response = await axios.get("movie/now_playing");
      setNowplaying(response.data.results);
    } catch (error) {
      console.error(error);
    }
  }

  const fetchpopular = async() => {
    try {
      const response = await axios.get("movie/popular");
      setPopular(response.data.results);
    } catch (error) {
      console.error(error);
    }
  }

  const fetchupcoming = async() => {
    try {
      const response = await axios.get("movie/upcoming");
      setupcoming(response.data.results);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchnowplaying();
    fetchpopular();
    fetchupcoming();
  }, []);

  return (
    <div>
      <Bannerhome />
      <Cardprop title="trending show" val={trendingData} type="movie" />
      <Cardprop title="now playing" val={nowplaying} type="movie" />
      <Cardprop title="popular" val={popular} type="movie" />
      <Cardprop title="upcoming" val={upcoming} type="movie" />
    </div>
  )
}

export default Home;
