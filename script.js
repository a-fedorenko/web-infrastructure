// Розділи та уроки описані у sections.js

const navigationList = document.querySelector('.navigation-list');
const sidebarList = document.querySelector('.sidebar-list');
const sidebarTitle = document.querySelector('.sidebar-title');
const content = document.querySelector('.content-lab');

let currentSection = null;

function renderNavigation() {
    sections.forEach((section, index) => {
        const li = document.createElement('li');
        li.textContent = section.nav;
        li.title = section.title;
        li.dataset.index = index;
        li.classList.add('navigation-item');
        navigationList.appendChild(li);
    });
}

function setActive(selector, element) {
    document.querySelectorAll(selector).forEach((item) => item.classList.remove('active'));
    element.classList.add('active');
}

function openSection(element) {
    currentSection = sections[element.dataset.index];
    sidebarTitle.textContent = currentSection.title;
    sidebarList.innerHTML = '';

    Object.keys(currentSection.lessons).forEach((label) => {
        const li = document.createElement('li');
        li.textContent = label;
        li.classList.add('sidebar-item');
        sidebarList.appendChild(li);
    });

    setActive('.navigation-item', element);
    openLesson(sidebarList.querySelector('.sidebar-item'));
}

function openLesson(element) {
    const src = currentSection.lessons[element.textContent];
    content.innerHTML = `<iframe src="${src}" frameborder="0"></iframe>`;
    setActive('.sidebar-item', element);
}

navigationList.addEventListener('click', (e) => {
    if (e.target.classList.contains('navigation-item')) {
        openSection(e.target);
    }
});

sidebarList.addEventListener('click', (e) => {
    if (e.target.classList.contains('sidebar-item')) {
        openLesson(e.target);
    }
});

renderNavigation();
openSection(navigationList.querySelector('.navigation-item'));
