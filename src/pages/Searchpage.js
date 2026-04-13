import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import axios from 'axios'
import Card from '../components/Card'
import '../components/App.css'

function Searchpage() {
  const location = useLocation()
  const [data, setData] = useState([])

  // Extract query from URL
  const params = new URLSearchParams(location.search)
  const query = params.get('q')

  // Fetch data whenever query changes
  useEffect(() => {
    const fetchData = async () => {
      if (!query) {
        setData([]) // Clear results if query is empty
        return
      }

      try {
                  const response = await axios.get('/search/multi', {
              params: { page: 1, query }
        })
        setData(response.data.results)
      } catch (error) {
        console.error("Error fetching data:", error)
      }
    }

    fetchData()
  }, [query])

  return (
    <div id='searchcontainer'>
      <div id='searchheadingcontainer'>
        <h3 id='searchheading'>
          {query ? `Search results for "${query}"` : "Search result"}
        </h3>
      </div>
      <div id='searchcarditem'>
            {data.map((item, index) => (
              <Card
                key={item.id || index}
                data={item}
                explore={item.media_type || 'movie'}   // 👈 Add this line
              />
            ))}
          </div>

    </div>
  )
}

export default Searchpage
