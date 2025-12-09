import CardProduto from "./CardProduto";
import "/src/CSS/pageproduto.css";
function Pageprodutos() {
  return (
    <div id="produtos" className="page-container">
      <h2 className="section-title-center">Catálogo de produtos</h2>
      <div className="card-list-container">
        <CardProduto />
        <CardProduto />
        <CardProduto />
        <CardProduto />
      </div>
    </div>
  );
}

export default Pageprodutos;
