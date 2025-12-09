import "../src/CSS/global.css";
import Header from "./COMPONENTS/Header";
import Pageinicio from "./COMPONENTS/Pageinicio";
import Pageprodutos from "./COMPONENTS/Pageprodutos";
import PageSobre from "./COMPONENTS/PageSobre";
import PageContato from "./COMPONENTS/PageContato";
import Footer from "./COMPONENTS/Footer";
function APP() {
  return (
    <div>
      <div>
        <Header />
      </div>
      <Pageinicio />
      <Pageprodutos />
      <PageSobre />
      <PageContato />

      <div>
        <Footer />
      </div>
    </div>
  );
}

export default APP;
