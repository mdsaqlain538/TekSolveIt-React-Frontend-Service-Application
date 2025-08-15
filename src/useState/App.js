import './App.css';
import React, { useState } from 'react';

function useStateExample() {

  const [car, setCar] = useState({
    model: 'Honda Accord',
    year: '2007',
    color: 'Grey'
  });

  const updateCar = () => {
    setCar({
      model: 'Civic',
      year: '2020',
      color: 'Blue'
    });
  }

  const updateColor = () => {
    setCar(prevCar => ({
      ...prevCar,
      color: 'Red'
    }))
  }


  return(
    <>
    <p>Car Details : {car.color}</p>
    <button onClick={updateCar}>Update Car </button>
    <button onClick={updateColor}>Update Color</button>
    </>
  )

}

export default useStateExample;
