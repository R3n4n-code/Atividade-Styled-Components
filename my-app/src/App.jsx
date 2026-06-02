import CardProduto from "./Componentes/CardProduto/index.jsx"
import styled from "styled-components"
import { Card } from "./Componentes/CardProduto/styles.js"



function App() {
  

  return (
    <Card>
    <CardProduto
  nome="Mouse Gamer"
  preco="150,00"
 />

<CardProduto
  nome="Cadeira gamer"
  preco="999,99"
/>

<CardProduto
  nome="PC Gamer"
  preco="2500,00"
  />
    
   </Card>   
  )
}

export default App
