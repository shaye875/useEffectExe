import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Operator from './operator/operator'
import Fruties from './fruties/fruties'
import Timer from './timer/timer'
import Name from './name/name'

function App() {
 

  return (
    <>
      <Operator />
      <Fruties />
      <Timer />
      <Name />
    </>
  )
}

export default App
