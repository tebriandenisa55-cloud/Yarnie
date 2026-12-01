const projects = [
  {
    id: 1,
    title: "Coquette pillow",
    category: "cozy",
    image: "https://i.postimg.cc/mrvt33wm/30499845451f6113870956897b88cd54-edit-1946328203752272.jpg",
    youtubeId: "nuzKjZKT2SM"
  }
];

const projectsGrid = document.getElementById('projectsGrid');
const searchInput = document.getElementById('searchInput');
const categoryButtons = document.querySelectorAll('.category-btn');

const videoModal = document.getElementById('videoModal');
const modalOverlay = document.getElementById('modalOverlay');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalTitle = document.getElementById('modalTitle');
const youtubeIframe = document.getElementById('youtubeIframe');

let activeCategory = 'all';
let searchQuery = '';

function renderProjects() {
  projectsGrid.innerHTML = '';

  const filteredProjects = projects.filter(project => {
    const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filteredProjects.length === 0) {
    projectsGrid.innerHTML = `<p style="text-align: center; grid-column: 1 / -1; color: #b84a72; font-size: 18px; margin-top: 30px;">Nu am găsit niciun proiect ♡</p>`;
    return;
  }

  filteredProjects.forEach(project => {
    const card = document.createElement('div');
    card.className = `project-card category-${project.category}`;
    card.innerHTML = `
      <div class="card-img-wrapper">
        <img src="${project.image}" alt="${project.title}" loading="lazy">
      </div>
      <div class="card-info">
        <h3 class="card-title">${project.title}</h3>
      </div>
    `;

    card.addEventListener('click', () => {
      openVideoModal(project.title, project.youtubeId);
    });

    projectsGrid.appendChild(card);
  });
}

function openVideoModal(title, youtubeId) {
  modalTitle.textContent = title;
  youtubeIframe.src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1`;
  videoModal.classList.add('active');
}

function closeVideoModal() {
  videoModal.classList.remove('active');
  youtubeIframe.src = '';
}

closeModalBtn.addEventListener('click', closeVideoModal);
modalOverlay.addEventListener('click', closeVideoModal);

categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    categoryButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    activeCategory = button.dataset.category;
    renderProjects();
  });
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.trim();
  renderProjects();
});

renderProjects();
