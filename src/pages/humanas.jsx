/* Gerado a partir de humanas.html (marcado original, sem alterações de conteúdo). */
import { useState } from 'react';

export default function Page() {
  const [mediaPosGuerra, setMediaPosGuerra] = useState("pdf");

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
        <a href={"humanas.html"} className={"active"}>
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
        <a href={"linguagens.html"}>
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
          {" / área 1"}
        </div>
        {" "}
        <h1 className={"reveal"}>
          {"Ciências Humanas e suas Tecnologias"}
        </h1>
        {" "}
        <p className={"reveal"}>
          {"Investigar pessoas, territórios, sistemas e ideias que moldam o mundo."}
        </p>
        {" "}
        <div className={"disciplines-row"}>
          <span className={"chip"}>
            {"História"}
          </span>
          {" "}
          <span className={"chip"}>
            {"Geografia"}
          </span>
          {" "}
          <span className={"chip"}>
            {"Filosofia"}
          </span>
          {" "}
          <span className={"chip"}>
            {"Sociologia"}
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
              <img src={"ATVHMNS.png"} alt={"Jornal Histórico — imagem da atividade"} />
            </div>
            {" "}
            <div className={"content"}>
              <h3>
                {"Jornal Histórico"}
              </h3>
              {" "}
              <p>
                {"A atividade consiste na criação da capa de um jornal inspirado no início do século XX..."}
              </p>
              {" "}
              <button className={"open-popup"} aria-expanded={"false"}>
                {"Habilidades"}
              </button>
              {" "}
              <div className={"popup"} role={"dialog"} aria-hidden={"true"}>
                <div className={"popup-body"}>
                  <p>
                    {"C3 - H15, H16, H20 - C6 - H39"}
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
              <img src={"ATVHMNS2.png"} alt={"Neocolonialismo — imagem da atividade"} />
            </div>
            {" "}
            <div className={"content"}>
              <h3>
                {"Neocolonialismo"}
              </h3>
              {" "}
              <p>
                {"A atividade relaciona a Segunda Revolução Industrial ao imperialismo..."}
              </p>
              {" "}
              <button className={"open-popup"} aria-expanded={"false"}>
                {"Habilidades"}
              </button>
              {" "}
              <div className={"popup"} role={"dialog"} aria-hidden={"true"}>
                <div className={"popup-body"}>
                  <p>
                    {"C2 - H8, H10, H12"}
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
              <div className={"google-docs-wrapper"}>
                <iframe className={"google-docs-frame"} loading={"lazy"} src={"https://docs.google.com/document/d/SEU_ID_DO_DOCUMENTO_AQUI/preview"} title={"Documento Google Docs - Países"} />
              </div>
            </div>
            {" "}
            <div className={"content"}>
              <h3>
                {"Países"}
              </h3>
              {" "}
              <p>
                {"A atividade introduz a geopolítica de forma dinâmica com jogos e explicações iniciais..."}
              </p>
              {" "}
              <button className={"open-popup"} aria-expanded={"false"}>
                {"Habilidades"}
              </button>
              {" "}
              <div className={"popup"} role={"dialog"} aria-hidden={"true"}>
                <div className={"popup-body"}>
                  <p>
                    {"C1 – H1, H2, H3, H4, H5"}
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
              <iframe src={"https://gamma.app/embed/45jj3w69pa2l63c"} style={{ "width": "100%", "maxWidth": "100%", "height": "450px" }} allow={"fullscreen"} title={"Desigualdade Social: Raízes, Realidades e Responsabilidades"} />
            </div>
            {" "}
            <div className={"content"}>
              <h3>
                {"Sociedade e Política"}
              </h3>
              {" "}
              <p>
                {"Montamos uma apresentação oral sobre um tema de sociedade e política, adotando uma postura crítica e usando suporte visual de quatro slides. Relacionamos o assunto às habilidades do trabalho, analisando a formação, o papel e a evolução das instituições e políticas públicas."}
              </p>
              {" "}
              <button className={"open-popup"} aria-expanded={"false"}>
                {"Habilidades"}
              </button>
              {" "}
              <div className={"popup"} role={"dialog"} aria-hidden={"true"}>
                <div className={"popup-body"}>
                  <p>
                    {"H30 – Analisar as lutas sociais e conquistas obtidas no que se refere às mudanças nas legislações ou nas políticas  públicas. "}
                    <br />
                    {"\nH39 – Relacionar o papel das instituições sociais às soluções para problemas políticos, econômicos, sociais e  ambientais no contexto da sociedade brasileira e do mundo. "}
                    <br />
                    {"\nH40 – Analisar o processo de formação das instituições sociais e políticas, compreendendo seu papel na sociedade."}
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
        {" "}
        <div className={"activities"}>
          <article className={"activity reveal"}>
            <div className={"image"} aria-hidden={"true"}>
              <iframe className={"aifreime"} src={"https://drive.google.com/file/d/1ZUHaW79d0xpaxNKZNyHCjIVCvfJ2VDaQ/preview"} />
            </div>
            {" "}
            <div className={"content"}>
              <h3>
                {"Holocausto e Desumanização"}
              </h3>
              {" "}
              <p>
                {"Analisamos o conceito de desumanização de Primo Levi em É Isto um Homem? e o aplicamos à realidade de um grupo marginalizado contemporâneo. A partir disso, realizamos uma pesquisa documental com dados estatísticos e fontes acadêmicas para mapear o preconceito e a perda de dignidade sofridos por esse grupo."}
              </p>
              {" "}
              <button className={"open-popup"} aria-expanded={"false"}>
                {"Habilidades"}
              </button>
              {" "}
              <div className={"popup"} role={"dialog"} aria-hidden={"true"}>
                <div className={"popup-body"}>
                  <p>
                    {"H27 - Analisar hipóteses e questões ambientais, sociais, econômicas, políticas e culturais, a partir de leituras e debates. "}
                    <br />
                    {"\nH26 - Comparar pontos de vista e ações sobre práticas do indivíduo ou grupo social em diferentes contextos "}
                    <br />
                    {"\nH22 - Analisar, na perspectiva humana e social, as principais características e dinâmicas dos fluxos da sociedade. "}
                    <br />
                    {"\nH10 - Compreender as transformações no mundo do trabalho, geradas por mudanças na ordem econômica."}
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
        {" "}
        <div className={"activities"}>
          <article className={"activity reveal"}>
            <div className={"image"} aria-hidden={"true"}>
              <iframe className={"aifreime"} src={"https://drive.google.com/file/d/1pf6HUEiHv2FOF_Ja8WjgQloVNlBXnXIw/preview"} />
            </div>
            {" "}
            <div className={"content"}>
              <h3>
                {"Dossiê Histórico"}
              </h3>
              {" "}
              <p>
                {"Nós produzimos um Dossiê Histórico sobre um tema da Segunda Guerra Mundial, analisando seu contexto, líderes e consequências. Além da pesquisa, selecionamos uma fonte primária da época (como fotos ou discursos) e preenchemos uma ficha de análise crítica."}
              </p>
              {" "}
              <button className={"open-popup"} aria-expanded={"false"}>
                {"Habilidades"}
              </button>
              {" "}
              <div className={"popup"} role={"dialog"} aria-hidden={"true"}>
                <div className={"popup-body"}>
                  <p>
                    {"H27 - Analisar hipóteses e questões ambientais, sociais, econômicas, políticas e culturais, a partir de leituras e debates. "}
                    <br />
                    {"\nH26 - Comparar pontos de vista e ações sobre práticas do indivíduo ou grupo social em diferentes contextos "}
                    <br />
                    {"\nH22 - Analisar, na perspectiva humana e social, as principais características e dinâmicas dos fluxos da sociedade. "}
                    <br />
                    {"\nH10 - Compreender as transformações no mundo do trabalho, geradas por mudanças na ordem econômica."}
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
          <article className={"activity reveal"}>
            <div className={"media-selector"}>
              <div className={"media-stage"}>
                <div className={"media-frame pdf"} aria-hidden={"true"}>
                  <div className={"media-badge"}>documento</div>
                  <iframe
                    src={"JURI SIMULADO.pdf"}
                    title={"Júri simulado — documento"}
                    loading={"lazy"}
                  />
                </div>
              </div>
            </div>
            {" "}
            <div className={"content"}>
              <h3>
                {"Júri simulado"}
              </h3>
              {" "}
              <p>
                {"Participei de um júri simulado sobre a Era Vargas, debatendo os impactos de suas decisões políticas e econômicas. Foram discutidos temas como industrialização, direitos trabalhistas, propaganda, censura e repressão política, com argumentos de defesa e acusação para chegar a um veredito final."}
              </p>
              {" "}
              <button className={"open-popup"} aria-expanded={"false"}>
                {"Habilidades"}
              </button>
              {" "}
              <div className={"popup"} role={"dialog"} aria-hidden={"true"}>
                <div className={"popup-body"}>
                  <p>
                    {"H30 - Analisar as lutas sociais e conquistas obtidas no que se refere às mudanças nas legislações ou nas políticas públicas. "}
                    <br />
                    {"\nH27 - Analisar hipóteses e questões ambientais, sociais, econômicas, políticas e culturais, a partir de leituras e debates. "}
                    <br />
                    {"\nH26 - Comparar pontos de vista e ações sobre práticas do indivíduo ou grupo social em diferentes contextos."}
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
                {mediaPosGuerra === "pdf" ? (
                  <div className={"media-frame pdf"} aria-hidden={"true"}>
                    <div className={"media-badge"}>relatório</div>
                    <iframe
                      src={"relatorio_bretton_woods.pdf"}
                      title={"Mundo Pós-Guerra — relatório"}
                      loading={"lazy"}
                    />
                  </div>
                ) : (
                  <div className={"media-frame file"}>
                    <div className={"media-badge"}>apresentação</div>
                    <div className={"file-card"}>
                      <div className={"file-icon"}>
                        {"PPTX"}
                      </div>
                      <p className={"file-title"}>
                        {"Bretton Woods"}
                      </p>
                      <span className={"file-meta"}>
                        {"PowerPoint · 9 slides"}
                      </span>
                      <a
                        className={"file-open"}
                        href={"apresentacao_bretton_woods.pptx"}
                        download={"apresentacao_bretton_woods.pptx"}
                      >
                        {"Abrir apresentação"}
                      </a>
                    </div>
                  </div>
                )}
              </div>
              <div className={"media-picker-wrap"}>
                <div className={"media-buttons"}>
                  <button
                    type={"button"}
                    className={"media-btn " + (mediaPosGuerra === "pdf" ? "active" : "")}
                    onClick={() => setMediaPosGuerra("pdf")}
                    aria-pressed={mediaPosGuerra === "pdf"}
                  >
                    {"1"}
                  </button>
                  <button
                    type={"button"}
                    className={"media-btn " + (mediaPosGuerra === "pptx" ? "active" : "")}
                    onClick={() => setMediaPosGuerra("pptx")}
                    aria-pressed={mediaPosGuerra === "pptx"}
                  >
                    {"2"}
                  </button>
                </div>
              </div>
            </div>
            {" "}
            <div className={"content"}>
              <h3>
                {"Mundo Pós-Guerra"}
              </h3>
              {" "}
              <p>
                {"Realizei uma pesquisa sobre a reorganização do mundo após a Segunda Guerra Mundial, analisando as mudanças políticas, econômicas e geopolíticas. Também desenvolvi argumentos sobre instituições como a ONU, o FMI e o Banco Mundial, relacionando os acontecimentos de 1945 com o cenário mundial atual."}
              </p>
              {" "}
              <button className={"open-popup"} aria-expanded={"false"}>
                {"Habilidades"}
              </button>
              {" "}
              <div className={"popup"} role={"dialog"} aria-hidden={"true"}>
                <div className={"popup-body"}>
                  <p>
                    {"C2 - H10"}
                    <br />
                    {"\nC4 - H22, H26, H27"}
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
                <div className={"media-frame file"}>
                  <div className={"media-badge"}>apresentação</div>
                  <div className={"file-card"}>
                    <div className={"file-icon"}>
                      {"PPTX"}
                    </div>
                    <p className={"file-title"}>
                      {"Brasil Anos 50"}
                    </p>
                    <span className={"file-meta"}>
                      {"PowerPoint · 18 slides"}
                    </span>
                    <a
                      className={"file-open"}
                      href={"brasil_anos_50.pptx"}
                      download={"brasil_anos_50.pptx"}
                    >
                      {"Abrir apresentação"}
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {" "}
            <div className={"content"}>
              <h3>
                {"Brasil Anos 50"}
              </h3>
              {" "}
              <p>
                {"Elaborei uma apresentação sobre o Brasil na década de 1950, mostrando as principais mudanças na economia, política, sociedade e cultura. Também apresentei os presidentes que governaram o país nesse período e trouxe imagens que ilustram como era a vida naquela época."}
              </p>
              {" "}
              <button className={"open-popup"} aria-expanded={"false"}>
                {"Habilidades"}
              </button>
              {" "}
              <div className={"popup"} role={"dialog"} aria-hidden={"true"}>
                <div className={"popup-body"}>
                  <p>
                    {"H36 – Propor interpretações e soluções para problemas identificados no contexto social brasileiro. "}
                    <br />
                    {"\nH39 – Relacionar o papel das instituições sociais às soluções para problemas políticos, econômicos, sociais e ambientais no contexto da sociedade brasileira. "}
                    <br />
                    {"\nH40 – Analisar o processo de formação das instituições sociais e políticas, compreendendo seu papel na sociedade."}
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
        {"© 2026 · Portfólio acadêmico"}
      </div>
      {" "}
      <div>
        {"área · humanas"}
      </div>
    </footer>
    </>
  );
}
