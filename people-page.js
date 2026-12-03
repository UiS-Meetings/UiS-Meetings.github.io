// This script runs only on the People page. Edit profiles in people.js.
const groupsContainer = document.querySelector("#people-groups");
const defaultPortrait = "assets/person-placeholder.png";

function textElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

for (const group of peopleGroups) {
  const section = document.createElement("section");
  section.className = "people-section";
  section.id = group.id;
  const heading = textElement("h2", "people-heading", group.title);
  heading.id = `${group.id}-heading`;
  section.setAttribute("aria-labelledby", heading.id);
  section.append(heading);
  if (group.description) {
    section.append(textElement("p", "people-description", group.description));
  }

  const grid = document.createElement("div");
  grid.className = "people-grid";
  for (const person of group.people) {
    const card = document.createElement("article");
    card.className = "person-card";
    const photo = document.createElement("img");
    photo.className = "person-photo";
    photo.src = person.photo || defaultPortrait;
    photo.alt = person.photo ? `Portrait of ${person.name}` : "";
    photo.width = 400;
    photo.height = 300;
    photo.loading = "lazy";
    photo.addEventListener("error", () => {
      photo.alt = "";
      photo.src = defaultPortrait;
    }, { once: true });

    const content = document.createElement("div");
    content.className = "person-content";
    content.append(textElement("p", "person-role", person.role));
    content.append(textElement("h3", "person-name", person.name));
    if (person.affiliation) {
      content.append(textElement("p", "person-affiliation", person.affiliation));
    }
    if (person.period) {
      content.append(textElement("p", "person-period", person.period));
    }
    if (person.bio) {
      content.append(textElement("p", "person-bio", person.bio));
    }
    if (person.website) {
      try {
        const url = new URL(person.website);
        if (["https:", "http:"].includes(url.protocol)) {
          const link = textElement("a", "text-link", "View profile");
          link.href = url.href;
          content.append(link);
        }
      } catch {
        // Leave malformed profile addresses out of the page.
      }
    }
    card.append(photo, content);
    grid.append(card);
  }
  if (!group.people.length) {
    grid.append(textElement("p", "people-description", "No people listed yet."));
  }
  section.append(grid);
  groupsContainer.append(section);
}
