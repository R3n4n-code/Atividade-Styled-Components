import styled from "styled-components";

export const Botao = styled.button `
border-radius: 0.3rem;
background-color: ${(props) => 
props.adicionado ? "#198754" : "#6c757d"
};
border: none;
cursor: pointer;
height: 2rem;
`
export const P = styled.p `
color: green;
font-weight: bold;
`


export const Card = styled.div `
display: flex;
gap: 2rem;
justify-content: center;

`

export const Card2 = styled.div `
padding: 1rem;
border-radius: 1rem;
box-shadow: 10px 10px 15px 5px rgba(0, 0, 0, 0.56);
`