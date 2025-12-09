import "/src/CSS/pagesobre.css";
function PageSobre() {
  return (
    <div>
      <section id="sobre" className="section-card-container">
        <h2 className="section-title-center">Nossa equipe</h2>
        <p className="about-paragraph">
          conheça os profissionais por trás da nossa empresa
        </p>
        <ul className="about-list">
          <li>julio césar CEO</li>
          <li>Samuel Melo CTO</li>
          <li>Humberto Theodoro CFO</li>
          <li>Ricardo Nunes CPO</li>
          <li>Pedro Cascardo diretor marketing</li>
        </ul>
      </section>
    </div>
  );
}

export default PageSobre;
