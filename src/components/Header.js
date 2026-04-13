import React, { useEffect, useState } from 'react';
import './App.css';
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

function Header() {
  const location = useLocation();
  const navigate = useNavigate();

  // Get initial search value from URL query parameter 'q'
  const params = new URLSearchParams(location.search);
  const [searchinput, setSearchinput] = useState(params.get("q") || "");

  // Navigate only when user types (ignore empty input on load)
  useEffect(() => {
    if (searchinput) {
      navigate(`/search?q=${encodeURIComponent(searchinput)}`);
    }
  }, [searchinput, navigate]);

  const navigation = [
    { label: "tv", href: "/tv" },
    { label: "movie", href: "/movie" }
  ];

  return (
    <div 
      id='navbar2'
      style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        zIndex: 50,
        backgroundColor: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(5px)',
        padding: '10px 20px'
      }}
    >
      {/* Title Link */}
      <Link 
        id='title' 
        to={'/'} 
        style={{ color: 'white', fontWeight: 'bold', fontSize: 'xx-larger' }}
      >
        MM
      </Link>   

      <nav className='flex items-center gap-10' id='navtools'> 
        {/* Navigation items */}
        {navigation.map((nav) => (
          <NavLink 
            key={nav.label} 
            to={nav.href} 
            style={{ color: 'white', textTransform: 'capitalize' }}
          >
            {nav.label}
          </NavLink>
        ))}

        {/* Search bar */}
        <form 
          className="form-inline my-2 my-lg-0" 
          id='searchbar' 
          onSubmit={(e) => e.preventDefault()}
        >
          <input 
            className="form-control mr-sm-2" 
            type="search" 
            placeholder="Search" 
            aria-label="Search" 
            value={searchinput}
            onChange={(e) => setSearchinput(e.target.value)}
          />
          <button 
            className="btn btn-outline-success my-2 my-sm-0" 
            type="submit"
          >
            Search
          </button>
        </form>
      </nav>
    </div>
  );
}

export default Header;
