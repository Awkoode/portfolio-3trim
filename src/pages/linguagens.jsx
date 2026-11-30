/* Gerado a partir de linguagens.html (marcado original, sem alterações de conteúdo). */
import { useState } from 'react';

export default function Page() {
  const [mediaSecos, setMediaSecos] = useState("sangue");
  const [mediaRedacao, setMediaRedacao] = useState("redacao1");

  return (
    <>
    <div className={"curtain"} aria-hidden={"true"}>
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
    </div>
    <div className={"scroll-progress"} aria-hidden={"true"} />
    <div className={"cursor-glow"} aria-hidden={"true"} />
    <header className={"site-header top-bar"} id={"header"}>
      <a href={"index.html"} className={"brand"}>
        <span className={"owner"}>
          {"Arthur Wolf"}
        </span>
      </a>
      {" "}
      <nav className={"nav"} id={"nav"} aria-label={"Navegação"}>
        <a href={"index.html"}>
          {"início"}
        </a>
        {" "}
        <a href={"humanas.html"}>
          {"humanas"}
        </a>
        {" "}
        <a href={"natureza.html"}>
          {"natureza"}
        </a>
        {" "}
        <a href={"matematica.html"}>
          {"matemática"}
        </a>
        {" "}
        <a href={"linguagens.html"} className={"active"}>
          {"linguagens"}
        </a>
        {" "}
        <a href={"ads.html"}>
          {"A.D.S."}
        </a>
        {" "}
        <a href={"index.html#sec-redes"}>
          {"redes"}
        </a>
        {" "}
        <a href={"index.html#sec-config"}>
          {"config"}
        </a>
      </nav>
    </header>
    <main>
      <section className={"page-banner"}>
        <div id={"globe-container"} aria-hidden={"true"} />
        {" "}
        <div className={"crumb reveal"}>
          <a href={"index.html"}>
            {"início"}
          </a>
          {" / área 4"}
        </div>
        {" "}
        <h1 className={"reveal"}>
          {"Linguagens e suas Tecnologias"}
        </h1>
        {" "}
        <p className={"reveal"}>
          {"Ler o mundo, narrar experiências e traduzir sensibilidades entre códigos."}
        </p>
        {" "}
        <div className={"disciplines-row"}>
          <span className={"chip"}>
            {"Português"}
          </span>
          {" "}
          <span className={"chip"}>
            {"Literatura"}
          </span>
          {" "}
          <span className={"chip"}>
            {"Inglês"}
          </span>
          {" "}
          <span className={"chip"}>
            {"Artes"}
          </span>
        </div>
      </section>
      {" "}
      <section className={"trimester-filter reveal"}>
        <div className={"trimester-buttons"}>
          <button type={"button"} className={"trimester-tab active"} data-trimester={"1"}>
            {"1º Trimestre"}
          </button>
          {" "}
          <button type={"button"} className={"trimester-tab"} data-trimester={"2"}>
            {"2º Trimestre"}
          </button>
          {" "}
          <button type={"button"} className={"trimester-tab"} data-trimester={"3"}>
            {"3º Trimestre"}
          </button>
        </div>
      </section>
      {" "}
      <section className={"trimestre reveal trimester-section active"} data-trimester={"1"}>
        <div className={"activities"}>
          <article className={"activity reveal"}>
            <div className={"image"} aria-hidden={"true"}>
              <div style={{ "position": "relative", "width": "100%", "height": "0", "paddingTop": "56.2500%", "paddingBottom": "0", "boxShadow": "0 2px 8px 0 rgba(63,69,81,0.16)", "marginTop": "1.6em", "marginBottom": "0.9em", "overflow": "hidden", "borderRadius": "8px", "willChange": "transform" }}>
                <iframe loading={"lazy"} style={{ "position": "absolute", "width": "100%", "height": "100%", "top": "0", "left": "0", "border": "none", "padding": "0", "margin": "0" }} src={"https://www.canva.com/design/DAHFDvu7zyI/RlZ_A1n83_f1PqyLoy_n2A/view?embed"} allowFullScreen={"allowfullscreen"} allow={"fullscreen"} />
              </div>
              {" "}
              <a href={"https://www.canva.com/design/DAHFDvu7zyI/RlZ_A1n83_f1PqyLoy_n2A/view?utm_content=DAHFDvu7zyI&utm_campaign=designshare&utm_medium=embeds&utm_source=link"} target={"_blank"} rel={"noopener"} />
            </div>
            {" "}
            <div className={"content"}>
              <h3>
                {"A Paixão Segundo G.H"}
              </h3>
              {" "}
              <p>
                {"O trabalho propõe analisar a experiência de G.H. sob diferentes áreas (ciência, psicologia, sociologia e filosofia), questionando se ela pode ser explicada pelo corpo ou pela sociedade.\nCada grupo investiga um eixo teórico e relaciona conceitos à obra A Paixão Segundo G.H., apresentando uma mini aula.\nO objetivo é compreender os limites entre biologia, cultura, linguagem e existência na interpretação da experiência vivida pela personagem."}
              </p>
              {" "}
              <button className={"open-popup"} aria-expanded={"false"}>
                {"Habilidades"}
              </button>
              {" "}
              <div className={"popup"} role={"dialog"} aria-hidden={"true"}>
                <div className={"popup-body"}>
                  <h2>
                    {"Habilidades Desenvolvidas"}
                  </h2>
                  {" "}
                  <p>
                    {"H4 - Reconhecer a pluralidade de manifestações artísticas e culturais como forma de integração entre pessoas e entre diferentes grupos sociais e étnicos. "}
                    <br />
                    {"\n\nH22 - Produzir textos técnicos de acordo com uma estrutura estabelecida."}
                  </p>
                  {" "}
                  <button className={"close-popup"}>
                    {"Fechar"}
                  </button>
                </div>
              </div>
            </div>
          </article>
          {" "}
          <article className={"activity reveal"}>
            <div className={"image"} aria-hidden={"true"}>
              <iframe className={"aifreime"} style={{ "maxWidth": "100%" }} src={"https://wordwall.net/pt/embed/102fe62b23f84fe6ab008b71c630f10e?themeId=1&templateId=5&fontStackId=0"} width={"500"} height={"380"} frameBorder={"0"} allowFullScreen={true} />
              {" "}
              <a href={"https://www.canva.com/design/DAHFDvu7zyI/RlZ_A1n83_f1PqyLoy_n2A/view?utm_content=DAHFDvu7zyI&utm_campaign=designshare&utm_medium=embeds&utm_source=link"} target={"_blank"} rel={"noopener"} />
            </div>
            {" "}
            <div className={"content"}>
              <h3>
                {"Quiz Literário"}
              </h3>
              {" "}
              <p>
                {"A atividade consiste em revisar as escolas literárias brasileiras do Quinhentismo ao Simbolismo por meio da criação de jogos digitais no Wordwall. Em grupos, os alunos pesquisam uma escola, organizam as informações e desenvolvem um jogo com questões, explicações e design temático. O objetivo é reforçar o aprendizado com criatividade, colaboração e uso de ferramentas digitais."}
              </p>
              {" "}
              <button className={"open-popup"} aria-expanded={"false"}>
                {"Habilidades"}
              </button>
              {" "}
              <div className={"popup"} role={"dialog"} aria-hidden={"true"}>
                <div className={"popup-body"}>
                  <h2>
                    {"Habilidades Desenvolvidas"}
                  </h2>
                  {" "}
                  <p>
                    {"H15 - Produzir trabalhos individuais e coletivos, explorando materiais e técnicas ligados ao universo das composições artísticas e de práticas corporais."}
                  </p>
                  {" "}
                  <button className={"close-popup"}>
                    {"Fechar"}
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
      {" "}
      <section className={"trimestre reveal trimester-section"} data-trimester={"2"}>
        <div className={"activities"}>
          <article className={"activity reveal"}>
            <div className={"image"} aria-hidden={"true"}>
              <iframe className={"video"} src={"https://drive.google.com/file/d/1Z_86QCFCjOpo4bgVbDGwIGDXBwLig4IM/preview"} width={"640"} height={"480"} />
            </div>
            {" "}
            <div className={"content"}>
              <h3>
                {"VideoManifesto"}
              </h3>
              {" "}
              <p>
                {"O trabalho analisa os Manifestos Pau-Brasil e Antropófago de Oswald de Andrade, destacando suas críticas à dependência cultural europeia e a defesa da antropofagia para criar uma identidade nacional própria. A análise explora recursos como ironia, metáforas e intertextualidade, destacando a marcante paródia \"Tupi, or not tupi that is the question\"."}
              </p>
              {" "}
              <button className={"open-popup"} aria-expanded={"false"}>
                {"Habilidades"}
              </button>
              {" "}
              <div className={"popup"} role={"dialog"} aria-hidden={"true"}>
                <div className={"popup-body"}>
                  <h2>
                    {"Habilidades Desenvolvidas"}
                  </h2>
                  {" "}
                  <p>
                    {"H3 - Identificar o tema principal, os subtemas e finalidades dos textos; H24 - Produzir textos escritos de domínio acadêmico e educacional."}
                  </p>
                  {" "}
                  <button className={"close-popup"}>
                    {"Fechar"}
                  </button>
                </div>
              </div>
            </div>
          </article>
          {" "}
          <article className={"activity reveal"}>
            <div className={"image"} aria-hidden={"true"}>
              <iframe className={"aifreime"} src={"https://docs.google.com/document/d/e/2PACX-1vQino8DJnABs9s664TqZphDYNIUOZhNIIPLWqnrTaMI56AMaoYjnj3FABCkwJk_FKoBegKuvJGZW6Gv/pub?embedded=true"} />
            </div>
            {" "}
            <div className={"content"}>
              <h3>
                {"Que tipo de arte você consome?"}
              </h3>
              {" "}
              <p>
                {"Atividade individual de Linguagens para o portfólio sobre artista, filme e música favoritos, explorando biografias, enredos e sentimentos.\nO trabalho exige a escrita do texto em inglês, o uso do Simple Past e a inclusão de imagens ilustrativas. "}
              </p>
              {" "}
              <button className={"open-popup"} aria-expanded={"false"}>
                {"Habilidades"}
              </button>
              {" "}
              <div className={"popup"} role={"dialog"} aria-hidden={"true"}>
                <div className={"popup-body"}>
                  <h2>
                    {"Habilidades Desenvolvidas"}
                  </h2>
                  {" "}
                  <p>
                    {"H25 - Interpretar textos em Língua Estrangeira Moderna (Inglês)."}
                  </p>
                  {" "}
                  <button className={"close-popup"}>
                    {"Fechar"}
                  </button>
                </div>
              </div>
            </div>
          </article>
          {" "}
          <article className={"activity reveal"}>
            <div className={"image"} aria-hidden={"true"}>
              <img src={"ATVLNGS.png"} alt={"NOTA RED1000"} />
            </div>
            {" "}
            <div className={"content"}>
              <h3>
                {"Red1000"}
              </h3>
              {" "}
              <p>
                {"Aqui está a nota  da redação feita na plataforma Red1000, que visa avaliar a produção textual dos alunos. "}
              </p>
              {" "}
              <button className={"open-popup"} aria-expanded={"false"}>
                {"Habilidades"}
              </button>
              {" "}
              <div className={"popup"} role={"dialog"} aria-hidden={"true"}>
                <div className={"popup-body"}>
                  <h2>
                    {"Habilidades Desenvolvidas"}
                  </h2>
                  {" "}
                  <p>
                    {"H22 - Produzir textos técnicos de acordo com uma estrutura estabelecida."}
                  </p>
                  {" "}
                  <button className={"close-popup"}>
                    {"Fechar"}
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
      {" "}
      <section className={"trimestre reveal trimester-section"} data-trimester={"3"}>
        <div className={"activities"}>
          <article className={"activity reveal activity--gallery"}>
            <div className={"media-selector"}>
              <div className={"media-stage"}>
                {mediaSecos === "sangue" ? (
                  <div className={"media-frame video"} aria-hidden={"true"}>
                    <div className={"media-badge"}>site</div>
                    <iframe
                      src={"https://sanguelatino.netlify.app/"}
                      title={"Sangue Latino"}
                      loading={"lazy"}
                    />
                  </div>
                ) : (
                  <div className={"media-frame image"} aria-hidden={"true"}>
                    <div className={"media-badge"}>imagem</div>
                    <img src={"ATIVIDADELING 3trim1.jpg"} alt={"Secos e Molhados — atividade 1"} />
                  </div>
                )}
              </div>
              <div className={"media-picker-wrap"}>
                <div className={"media-buttons"}>
                  <button
                    type={"button"}
                    className={"media-btn " + (mediaSecos === "sangue" ? "active" : "")}
                    onClick={() => setMediaSecos("sangue")}
                    aria-pressed={mediaSecos === "sangue"}
                  >
                    {"1"}
                  </button>
                  <button
                    type={"button"}
                    className={"media-btn " + (mediaSecos === "atividade1" ? "active" : "")}
                    onClick={() => setMediaSecos("atividade1")}
                    aria-pressed={mediaSecos === "atividade1"}
                  >
                    {"2"}
                  </button>
                </div>
              </div>
            </div>
            {" "}
            <div className={"content"}>
              <h3>
                {"Secos e Molhados"}
              </h3>
              {" "}
              <p>
                {"Realizei a atividade de criação de narrativas com projetos web sobre Secos e Molhados e produzi redações na plataforma Imagine, explorando diferentes formas de expressão e comunicação. Durante as atividades, desenvolvi minha criatividade, capacidade de análise crítica e produção textual, aprimorando minhas habilidades de escrita e interpretação."}
              </p>
              {" "}
              <button className={"open-popup"} aria-expanded={"false"}>
                {"Habilidades"}
              </button>
              {" "}
              <div className={"popup"} role={"dialog"} aria-hidden={"true"}>
                <div className={"popup-body"}>
                  <p>
                    {"C3 - Articular aspectos das identidades em textos e manifestações artísticas e culturais, considerando as práticas sociais e as linguagens utilizadas."}
                    {" "}
                    <br />
                    {" "}
                    {"H15 - Produzir trabalhos individuais e coletivos, explorando materiais e técnicas ligados ao universo das composições artísticas e de práticas corporais."}
                  </p>
                  {" "}
                  <button className={"close-popup"}>
                    {"Fechar"}
                  </button>
                </div>
              </div>
            </div>
          </article>
          {" "}
          <article className={"activity reveal"}>
            <div className={"media-selector"}>
              <div className={"media-stage"}>
                {mediaRedacao === "redacao1" ? (
                  <div className={"media-frame image"} aria-hidden={"true"}>
                    <div className={"media-badge"}>imagem</div>
                    <img src={"ATIVIDADELING 3trim2.jpg"} alt={"Redação ENEM — mídia 1"} />
                  </div>
                ) : (
                  <div className={"media-frame image"} aria-hidden={"true"}>
                    <div className={"media-badge"}>imagem</div>
                    <img src={"ATIVIDADELING 3trim2 2md.jpg"} alt={"Redação ENEM — mídia 2"} />
                  </div>
                )}
              </div>
              <div className={"media-picker-wrap"}>
                <div className={"media-buttons"}>
                  <button
                    type={"button"}
                    className={"media-btn " + (mediaRedacao === "redacao1" ? "active" : "")}
                    onClick={() => setMediaRedacao("redacao1")}
                    aria-pressed={mediaRedacao === "redacao1"}
                  >
                    {"1"}
                  </button>
                  <button
                    type={"button"}
                    className={"media-btn " + (mediaRedacao === "redacao2" ? "active" : "")}
                    onClick={() => setMediaRedacao("redacao2")}
                    aria-pressed={mediaRedacao === "redacao2"}
                  >
                    {"2"}
                  </button>
                </div>
              </div>
            </div>
            {" "}
            <div className={"content"}>
              <h3>
                {"Redação ENEM"}
              </h3>
              {" "}
              <p>
                {"Produzi redações na plataforma Imagine, trabalhando a organização de ideias, a interpretação de temas e a construção de argumentos. A atividade contribuiu para aprimorar minha escrita, criatividade e capacidade de comunicação por meio de textos estruturados."}
              </p>
              {" "}
              <button className={"open-popup"} aria-expanded={"false"}>
                {"Habilidades"}
              </button>
              {" "}
              <div className={"popup"} role={"dialog"} aria-hidden={"true"}>
                <div className={"popup-body"}>
                  <p>
                    {"C4 - Produzir textos orais e escritos, utilizando-os como meio de acesso e permanência no mundo do trabalho, respondendo aos diferentes propósitos da comunicação."}
                    {" "}
                    <br />
                    {" "}
                    {"H22 - Produzir textos técnicos de acordo com uma estrutura estabelecida."}
                  </p>
                  {" "}
                  <button className={"close-popup"}>
                    {"Fechar"}
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
    <footer className={"site-footer"}>
      <div>
        {"© 2026 · Arthur Wolf Kologeski"}
      </div>
      {" "}
      <div>
        {"Todos os direitos reservados"}
      </div>
    </footer>
    </>
  );
}
