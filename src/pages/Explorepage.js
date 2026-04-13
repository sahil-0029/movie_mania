import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Card from '../components/Card';
import '../components/App.css';

function Explorepage() {
  const { explore } = useParams(); // "tv" or "movie"
  const [pageno, setPageno] = useState(1);
  const [data, setData] = useState([]);
  const [totalpage, setTotalpage] = useState(0);

  // Fetch data from API
  const fetchData = async () => {
    try {
      const response = await axios.get(`/discover/${explore}`, {
        params: { page: pageno }
      });

      setData(prev => [...prev, ...response.data.results]);
      setTotalpage(response.data.total_pages);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // Infinite scroll handler
  const handleScroll = useCallback(() => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2 && pageno < totalpage) {
      setPageno(prev => prev + 1);
    }
  }, [pageno, totalpage]);

  // Fetch data when page number or explore changes
  useEffect(() => {
    fetchData();
  }, [pageno, explore]);

  // Reset data when explore param changes
  useEffect(() => {
    setData([]);
    setPageno(1);
  }, [explore]);

  // Attach scroll listener
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <div>
      <h3 id='tvshowheading'>Popular {explore} Shows</h3>
      <div id='tvcarditem'>
      {data.map((item, index) => (
          <Card key={item.id} data={item} explore={explore} />

        ))}
      </div>
    </div>
  );
}

export default Explorepage;
