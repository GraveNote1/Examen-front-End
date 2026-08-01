import { useState } from 'react'
import Header from './Header'
import Body from './Body'
import Counter from './Counter'
import LetterCounter from './LetterCounter'

function App(){
  const [texto, setTexto] = useState("")
  const [excluirEspacios, setExcluirEspacios] = useState(false)
  const [limitarCaracteres, setLimitarCaracteres] = useState(false)
  

  return (
    <div >
      <Header />
      <main>
        <Body 
          texto={texto} 
          setTexto={setTexto} 
          excluirEspacios={excluirEspacios} 
          setExcluirEspacios={setExcluirEspacios}
          limitarCaracteres={limitarCaracteres} 
          setLimitarCaracteres={setLimitarCaracteres}
        />
        <Counter 
          texto={texto} 
          excluirEspacios={excluirEspacios} 
        />
        <LetterCounter texto={texto} />
      </main>
    </div>
  )
}

export default App
