import React, { useEffect } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setMovies, setImageUrl } from './store/movieSlice'
import { Outlet } from 'react-router-dom';

function App() {
  const dispatch = useDispatch();

  // fetching API data
  const fetchtrendingdata = async () => {
    try {
      const response = await axios.get('https://api.themoviedb.org/3/trending/all/week', {
        headers: {
          Authorization: `Bearer ${process.env.REACT_APP_ACCESS_TOKEN}`
        }
      })
      dispatch(setMovies(response.data.results))
    } catch (error) {
      console.log("error", error)
    }
  }

  const fetchConfiguration = async () => {
       try {
           const response = await axios.get("/configuration")
           dispatch(setImageUrl(response.data.images.secure_base_url + "original"))
       } catch (error) {
          console.log("error", error)
       }
  }

  useEffect(() => {
    fetchtrendingdata();
    fetchConfiguration();
  }, [])

  return (
    <div>
      <Header />
      <Outlet />   {/* renders Home, Explorepage, Detailpage, Searchpage */}
      <Footer />
    </div>
  );
}

export default App
