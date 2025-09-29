import React from 'react';
import logo from './logo.svg';
import './App.css';
import WeatherCard from './components/weather-card';
import Header from './components/header';

function App() {
  return (
    <div className="App">
      <Header />
      <WeatherCard />
    </div>
  );
}

export default App;
