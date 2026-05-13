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
    projectOutput.textContent = `Proyecto seleccionado: ${projectName}. ${projectDetail}`;
  };

  card.addEventListener('click', showProjectDetails);
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      showProjectDetails();
    }
  });
});
