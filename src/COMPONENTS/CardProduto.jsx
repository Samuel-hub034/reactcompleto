import "/src/CSS/cardproduto.css";
function CardProduto() {
  return (
    <div className="card-product">
      <img
        src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTmKFLRao4BRvAt_yA7-Hse1REUn27MjxOCkp7WVRzuPFySH12FLtrOVEG7A46TELSm7xEPvd0TlsKk6Vc4Xsde_uu-B0O8TjrizpUBXTUZZzb_hc9yhzWRVmBtpZeNh3AyGvAn3prN_q0&usqp=CAc"
        alt=""
        className="card-image"
      />
      <h3 className="card-title">Produtos Selecionados</h3>
      <span className="card-price">R$ 199,90</span>
      <button className="card-button">Comprar</button>
    </div>
  );
}

export default CardProduto;
