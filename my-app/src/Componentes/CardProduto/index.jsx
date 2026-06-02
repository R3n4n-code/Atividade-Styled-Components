import { Botao, Card, Card2, P } from "./styles"
import { useState } from "react"
function CardProduto({nome, preco, }) {
    
    const [bt, setBt] = useState(true);
function funcaoBt({nome,preco}) {
    
    setBt(!bt)
}
    
    return (
       <Card2>
        <h1>{nome}</h1>
        <P>R$ {preco}</P>
        <Botao onClick={funcaoBt} adicionado = {bt}>
        Adicionar ao Carrinho
        </Botao>
       </Card2>
    )
}
export default CardProduto
 