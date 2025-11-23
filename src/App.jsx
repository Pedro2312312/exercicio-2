import Titulo from "./components/titulo";
import Produto from "./components/produto";
import ProdutoComprado from "./components/produtocomprado";
const App = () => {
  return (
    <div>

      <Titulo texto="Produtos Disponíveis" />
      <Produto Nome="Camisa" Preco="R$50,00" />
      <Produto Nome="Calça" Preco="R$80,00" />

      <Titulo texto="Carrinho" />
      <Produto Nome="Boné" Preco="R$30,00" />
      <Produto Nome="Cinto" Preco="R$25,00" />

      <Titulo texto="Histórico de Compras" />
      <ProdutoComprado 
        Nome="Tênis" 
        Preco="R$120,00" 
        DataCompra="01/06/2024" 
      />
      <ProdutoComprado 
        Nome="Mochila" 
        Preco="R$90,00" 
        DataCompra="15/05/2024" 
      />

    </div>
  )
}

export default App;