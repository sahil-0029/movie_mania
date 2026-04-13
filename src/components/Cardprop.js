import React from 'react';
import Card from '../components/Card';
import './App.css';

function Cardprop(props) {
    let data = props.val;

  return (
       <div>
              <div id="container1">
                <h2 id='heading'>{props.title}</h2>
                    <div id="cardssection">
                      {data.map((item) => (
                        // Pass explore/type to Card to avoid undefined
                        <Card key={item.id} data={item} explore={props.type || 'movie'} /> 
                      ))}
                    </div>
              </div>
    </div>
  )
}

export default Cardprop;
