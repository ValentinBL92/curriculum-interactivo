const modeToggle = document.querySelector('#mode-toggle');
const filterButtons = document.querySelectorAll('.filter-btn');
const skillCards = document.querySelectorAll('.skill-card');
const projectCards = document.querySelectorAll('.project-card');
const projectOutput = document.querySelector('#project-output');

modeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove('is-active'));
    button.classList.add('is-active');

    skillCards.forEach((card) => {
      const shouldShow = selected === 'all' || card.dataset.type === selected;
      card.classList.toggle('is-hidden', !shouldShow);
    });
  });
});

projectCards.forEach((card) => {
  const showProjectDetails = () => {
    const projectName = card.dataset.project;
    const projectDetail = card.dataset.detail || 'Proyecto con enfoque en usabilidad, rendimiento y mantenimiento.';
    const detailParts = projectDetail
      .split('. ')
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => (part.endsWith('.') ? part : `${part}.`));

    const [summary, ...highlights] = detailParts;

    projectOutput.innerHTML = '';

    const title = document.createElement('p');
    title.className = 'project-output-title';
    title.textContent = `Proyecto seleccionado: ${projectName}`;

    const summaryText = document.createElement('p');
    summaryText.className = 'project-output-summary';
    summaryText.textContent = summary || 'Proyecto con enfoque en usabilidad y mantenimiento.';

    projectOutput.append(title, summaryText);

    if (highlights.length > 0) {
      const highlightsList = document.createElement('ul');
      highlightsList.className = 'project-output-list';

      highlights.forEach((item) => {
        const bullet = document.createElement('li');
        bullet.textContent = item;
        highlightsList.appendChild(bullet);
      });

      projectOutput.appendChild(highlightsList);
    }
  };

  card.addEventListener('click', showProjectDetails);
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      showProjectDetails();
    }
  });
});
