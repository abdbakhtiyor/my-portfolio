const sectionFiles = {
  experience: "../data/experience.json",
  projects: "../data/projects.json",
  skills: "../data/skills.json",
  achievements: "../data/achievements.json",
  certifications: "../data/certifications.json",
};

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function addList(parent, values) {
  const list = element("ul");
  values.forEach((value) => list.append(element("li", "", value)));
  parent.append(list);
}

function renderExperience(items) {
  const mount = document.querySelector("#experience-list");
  items.forEach((item) => {
    const row = element("div", "exp-row");
    row.append(element("div", "date", item.date));
    const body = element("div");
    body.append(element("h3", "", item.title));
    body.append(element("div", "org", item.organization));
    body.append(element("div", "dept", item.department));
    addList(body, item.highlights);
    if (item.skills?.length) {
      const tags = element("div", "tags");
      item.skills.forEach((skill) => tags.append(element("span", "", skill)));
      body.append(tags);
    }
    row.append(body);
    mount.append(row);
  });
}

function renderProjects(items) {
  const mount = document.querySelector("#project-list");
  items.forEach((item) => {
    const card = element("article", "proj");
    card.append(element("div", "num", item.number));
    card.append(element("h3", "", item.title));
    card.append(element("p", "pitch", item.description));
    const details = element("dl", "table");
    item.details.forEach(({ label, value }) => {
      details.append(element("dt", "", label), element("dd", "", value));
    });
    card.append(details);
    const stack = element("div", "stack");
    item.stack.forEach((tech) => stack.append(element("span", "", tech)));
    card.append(stack);
    mount.append(card);
  });
}

function renderSkills(items) {
  const mount = document.querySelector("#skill-list");
  items.forEach((item) => {
    const row = element("div", "skill-row");
    row.append(element("span", "name", item.name));
    row.append(element("span", "lvl", item.level));
    mount.append(row);
  });
}

function renderAchievements(items) {
  const mount = document.querySelector("#achievement-list");
  items.forEach((item) => {
    const card = element("div", "card");
    card.append(element("div", "badge", item.icon));
    card.append(element("h4", "", item.title));
    card.append(element("p", "", item.description));
    card.append(element("div", "src", item.source));
    mount.append(card);
  });
}

function renderCertifications(data) {
  const education = document.querySelector("#education-list");
  data.education.forEach((item) => {
    const block = element("div", "edu-block");
    block.append(element("h3", "", item.title));
    block.append(element("div", "org", item.organization));
    const list = element("ul");
    item.items.forEach((text) => {
      const li = element("li");
      const years = text.match(/(\d{4}(?:\s*[—–→-]\s*\d{4})?\+?|\d{4}\s*→|Запланировано на \d{4}|Профильные курсы|Финальный проект)$/u);
      if (years) {
        li.append(document.createTextNode(text.slice(0, years.index).trimEnd() + " "));
        li.append(element("span", "y", years[0]));
      } else {
        li.textContent = text;
      }
      list.append(li);
    });
    block.append(list);
    education.append(block);
  });

  const documents = document.querySelector("#certification-list");
  data.documents.forEach((item) => {
    const card = element("div", "doc-card");
    card.append(element("div", "doc-category", item.category));
    card.append(element("h3", "", item.title));
    card.append(element("p", "", item.description));
    const actions = element("div", "doc-actions");
    const link = element("a", "doc-btn", item.action);
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    actions.append(link);
    card.append(actions);
    documents.append(card);
  });
}

function enableAnimations() {
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll("section.block, .hero h1, .hero .lede, .facts, .exp-row, .proj, .skill-row, .card, .edu-block, .doc-card")
    .forEach((node) => {
      node.classList.add("fade");
      observer.observe(node);
    });
}

async function loadPortfolio() {
  try {
    const entries = await Promise.all(Object.entries(sectionFiles).map(async ([key, path]) => {
      const response = await fetch(new URL(path, import.meta.url));
      if (!response.ok) throw new Error(`Could not load ${path}: ${response.status}`);
      return [key, await response.json()];
    }));
    const content = Object.fromEntries(entries);
    renderExperience(content.experience);
    renderProjects(content.projects);
    renderSkills(content.skills);
    renderAchievements(content.achievements);
    renderCertifications(content.certifications);
    enableAnimations();
  } catch (error) {
    console.error("Portfolio content could not be loaded.", error);
    document.querySelectorAll("[aria-live='polite']").forEach((mount) => {
      mount.textContent = "Не удалось загрузить раздел. Пожалуйста, обновите страницу позже.";
    });
  }
}

loadPortfolio();
