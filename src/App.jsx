import React from 'react'
import Saludo from './components/Saludo.jsx'
import Listado from './components/Listado.jsx'

const App = () => {
  console.log('App component rendered')
  return (
    <div>
      {/* <Saludo name="Mildreddddddddd" edad={25} /> */}
      <Listado />
    </div>
  )
}

export default App