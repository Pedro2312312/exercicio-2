const ProdutoComprado = (props) => {
  return (
    <div>
        <p>Nome:</p> {props.Nome}
        <p>Preço:</p> {props.Preco}
        <p>Data de compra:</p> {props.DataCompra}
    </div>
  )
}
export default ProdutoComprado;