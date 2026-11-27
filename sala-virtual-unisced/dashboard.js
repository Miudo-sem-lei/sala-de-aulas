/* ================================================================
   1. FONTE DE DADOS LOCAL
   Cada objeto representa uma disciplina e o respetivo progresso.
   ================================================================ */
const courses = [
  { name: "Tecnologias Web", progress: 72 },
  { name: "Bases de Dados I", progress: 58 },
  { name: "Eletrónica Digital", progress: 84 },
  { name: "Programação II", progress: 46 },
  { name: "Redes de Computadores", progress: 31 },
  { name: "Sistemas Operativos", progress: 65 }
];

/* ================================================================
   2. REFERÊNCIAS AOS ELEMENTOS DO DOM
   Guardar as referências evita pesquisar o mesmo elemento várias vezes.
   ================================================================ */
const grid = document.getElementById("grid");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");
const feedback = document.getElementById("feedback");
const searchForm = document.getElementById("searchForm");
const menuButton = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
const modal = document.getElementById("modal");
const playButton = document.getElementById("play");
const closeButton = document.getElementById("close");

/* ================================================================
   3. PESQUISA, ORDENAÇÃO E DESENHO DOS CARTÕES
   ================================================================ */
function renderCourses() {
  /* Normaliza o texto pesquisado para comparar sem diferença entre maiúsculas e minúsculas. */
  const searchTerm = searchInput.value.trim().toLowerCase();

  /* Mantém apenas as disciplinas cujo nome contém o texto pesquisado. */
  const filteredCourses = courses.filter(function (course) {
    return course.name.toLowerCase().includes(searchTerm);
  });

  /* Cria uma cópia para ordenar sem modificar a fonte de dados original. */
  const orderedCourses = [...filteredCourses];

  if (sortSelect.value === "nome") {
    /* Ordena alfabeticamente usando as regras do idioma. */
    orderedCourses.sort(function (a, b) {
      return a.name.localeCompare(b.name, "pt");
    });
  } else {
    /* Coloca primeiro as disciplinas com maior progresso. */
    orderedCourses.sort(function (a, b) {
      return b.progress - a.progress;
    });
  }

  /* Transforma os objetos em cartões HTML e insere o resultado na grelha. */
  grid.innerHTML = orderedCourses.map(function (course) {
    return `
      <article class="card">
        <small>Engenharia Informática</small>
        <h3>${course.name}</h3>
        <p>Progresso: ${course.progress}%</p>
        <div class="progress" aria-label="Progresso de ${course.progress}%">
          <span style="width: ${course.progress}%"></span>
        </div>
      </article>
    `;
  }).join("");

  /* Informa a quantidade de resultados, inclusive quando não há correspondência. */
  feedback.textContent = orderedCourses.length
    ? `${orderedCourses.length} disciplina(s) encontrada(s).`
    : "Nenhuma disciplina encontrada.";
}

/* ================================================================
   4. EVENTOS DE PESQUISA E ORDENAÇÃO
   ================================================================ */
searchForm.addEventListener("submit", function (event) {
  /* Evita o recarregamento tradicional do formulário. */
  event.preventDefault();
  renderCourses();

  /* Leva o utilizador até à lista de resultados. */
  document.getElementById("disciplinas").scrollIntoView({ behavior: "smooth" });
});

/* Atualiza os resultados enquanto o utilizador escreve. */
searchInput.addEventListener("input", renderCourses);

/* Reordena a lista quando a opção do select muda. */
sortSelect.addEventListener("change", renderCourses);

/* ================================================================
   5. MENU RESPONSIVO
   ================================================================ */
menuButton.addEventListener("click", function () {
  const menuIsOpen = menu.classList.toggle("open");

  /* Comunica o estado do menu às tecnologias assistivas. */
  menuButton.setAttribute("aria-expanded", String(menuIsOpen));
});

/* ================================================================
   6. MODAL DO VÍDEO
   ================================================================ */
playButton.addEventListener("click", function () {
  modal.classList.remove("hidden");
});

closeButton.addEventListener("click", function () {
  modal.classList.add("hidden");
});

/* Fecha o modal ao clicar no fundo escuro, mas não no conteúdo do vídeo. */
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.classList.add("hidden");
  }
});

/* Permite fechar o vídeo com a tecla Escape. */
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    modal.classList.add("hidden");
  }
});

/* ================================================================
   7. CAMINHO DE ACESSO DEMONSTRATIVO
   Lê provider=email, telefone, linkedin ou facebook na URL.
   ================================================================ */
const queryParameters = new URLSearchParams(window.location.search);
const selectedProvider = queryParameters.get("provider");

if (selectedProvider) {
  /* Guarda a escolha apenas durante a sessão atual do navegador. */
  sessionStorage.setItem("demoProvider", selectedProvider);
}

/* Desenha a lista inicial assim que o ficheiro JavaScript termina de carregar. */
renderCourses();
