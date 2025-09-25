import { useState } from "react"
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './Card.jsx'
import { GrCubes } from "react-icons/gr";

function App() {

  return (
    <>
      <h1>Olá, Mundo</h1>
      <GrCubes />
      <Card texto="Som de Chuva"/>
      <Card texto="Som de Vento"/>
      <Card texto="Som de Fogueira"/>

      {/* <div className="card">
        <p>Som de Chuva</p>
      </div>
      
      <div className="card">
        <p>Som de Vento</p>
      </div>
      
      <div className="card">
        Som da Fogueira
      </div> */}
    </>
  )
}

export default App
