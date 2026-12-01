// The page uses only browser features. No framework, build step, or database.
const timeZone = "Europe/Oslo";
const list = document.querySelector("#event-list");
const search = document.querySelector("#search");
const format = document.querySelector("#format");
const dialog = document.querySelector("#event-dialog");
let currentView = location.hash === "#archive" ? "archive" : "upcoming";

const iconPaths = {
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin: '<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>'
};

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
}

// Treat event text as text, even if it contains characters such as < or &.
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function dateText(date, options) {
  return new Intl.DateTimeFormat("en-GB", { timeZone, ...options }).format(new Date(date));
}

function timeRange(event) {
  const options = { hour: "2-digit", minute: "2-digit", hour12: false };
  const startTime = dateText(event.start, options);
  const endTime = dateText(event.end, options);
  // Include the ending date for events that run past midnight.
  const sameDay = dateText(event.start, { dateStyle: "short" }) === dateText(event.end, { dateStyle: "short" });
  return `${startTime}–${sameDay ? "" : dateText(event.end, { day: "numeric", month: "short" }) + ", "}${endTime}`;
}

function isPast(event) {
  return new Date(event.end).getTime() <= Date.now();
}

function speakerPhoto(event) {
  if (!event.photo) return "";
  return `<img class="speaker-photo" src="${escapeHtml(event.photo)}" alt="Portrait of ${escapeHtml(event.speaker)}" width="72" height="72" loading="lazy">`;
}

function getMeetingLink(event) {
  if (!event.meetingLink) return "";
  try {
    const url = new URL(event.meetingLink);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function renderFeatured() {
  const event = events.filter(event => !isPast(event)).sort((a, b) => new Date(a.start) - new Date(b.start))[0];
  const featured = document.querySelector("#featured");

  if (!event) {
    featured.innerHTML = '<div class="featured-empty"><h2>More conversations to come.</h2><p>New events will appear here when announced. In the meantime, explore the archive.</p><a class="text-link" href="#archive">Explore past events <span aria-hidden="true">→</span></a></div>';
    return;
  }

  const live = new Date(event.start).getTime() <= Date.now();
  const meetingLink = getMeetingLink(event);
  const label = live ? (meetingLink ? "LIVE NOW" : "NOW") : "UP NEXT";
  const badge = live && meetingLink
    ? `<a class="next-label is-live" href="${escapeHtml(meetingLink)}" target="_blank" rel="noopener">${label}<span class="sr-only"> — join online (opens in a new tab)</span></a>`
    : `<span class="next-label${live ? " is-live" : ""}">${label}</span>`;

  featured.innerHTML = `
    <article class="featured">
      <div class="featured-content">
        <div class="featured-topline">${badge}<span class="featured-type">${escapeHtml(event.type)}</span></div>
        <h2>${escapeHtml(event.title)}</h2>
        <p class="featured-summary">${escapeHtml(event.summary)}</p>
        <div class="featured-meta">
          <span class="meta-item">${icon("calendar")}<time datetime="${escapeHtml(event.start)}">${dateText(event.start, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</time></span>
          <span class="meta-item">${icon("clock")}${timeRange(event)}</span>
        </div>
        <button class="primary-button" type="button" data-event="${escapeHtml(event.id)}">View seminar <span aria-hidden="true">→</span></button>
      </div>
      <figure class="featured-image">
        <img src="assets/uis-campus.jpg" alt="University building and trees at the Ullandhaug campus in Stavanger" width="650" height="488" fetchpriority="high">
        <figcaption>${icon("pin")}Ullandhaug campus, Stavanger</figcaption>
      </figure>
    </article>`;
  // The next event can be a presentation or guest lecture, too.
  featured.querySelector("button").firstChild.textContent = `View ${event.type.toLowerCase()} `;
}

function eventCard(event) {
  return `
    <article class="event-card">
      <div class="card-top">
        <time class="date-block" datetime="${escapeHtml(event.start)}" aria-label="${dateText(event.start, { dateStyle: "full" })}">
          <span class="date-day">${dateText(event.start, { day: "2-digit" })}</span>
          <span class="date-month">${dateText(event.start, { month: "short" }).toUpperCase()}</span>
          <span class="date-year">${dateText(event.start, { year: "numeric" })}</span>
        </time>
        <div class="card-content">
          <span class="card-type" data-type="${escapeHtml(event.type)}">${escapeHtml(event.type)}</span>
          <h3><button type="button" class="event-button" data-event="${escapeHtml(event.id)}">${escapeHtml(event.title)}</button></h3>
          <p class="card-speaker">${speakerPhoto(event)}${escapeHtml(event.speaker)}</p>
        </div>
      </div>
      <div class="card-footer">
        <span class="meta-item">${icon("clock")}${timeRange(event)}</span>
        <span class="meta-item card-location">${icon("pin")}<span>${escapeHtml(event.location)}</span></span>
        <span class="card-arrow" aria-hidden="true">↗</span>
      </div>
    </article>`;
}

function renderEvents() {
  const past = currentView === "archive";
  const query = search.value.trim().toLocaleLowerCase();
  const matching = events.filter(event =>
    isPast(event) === past &&
    (format.value === "all" || event.type === format.value) &&
    [event.title, event.speaker, event.affiliation, event.summary, event.location, event.type]
      .join(" ").toLocaleLowerCase().includes(query)
  ).sort((a, b) => past ? new Date(b.start) - new Date(a.start) : new Date(a.start) - new Date(b.start));

  document.querySelector("#upcoming-count").textContent = events.filter(event => !isPast(event)).length;
  document.querySelector("#archive-count").textContent = events.filter(isPast).length;
  document.querySelector("#results-label").textContent = `${matching.length} ${matching.length === 1 ? "event" : "events"}${query || format.value !== "all" ? " found" : ""}`;

  document.querySelectorAll("[data-view]").forEach(button => {
    const active = button.dataset.view === currentView;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-nav]").forEach(link => {
    if (link.dataset.nav === currentView) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  if (!matching.length) {
    const filtered = query || format.value !== "all";
    list.innerHTML = `<div class="empty-state"><h3>${filtered ? "No matching events" : past ? "The archive is waiting for its first event" : "More conversations to come"}</h3><p>${filtered ? "Try another topic or speaker, or clear the filters." : past ? "Events will appear here after they finish." : "Check back for the next seminar or presentation."}</p>${filtered ? '<button class="primary-button" type="button" id="clear-filters">Clear filters</button>' : ""}</div>`;
    document.querySelector("#clear-filters")?.addEventListener("click", () => {
      search.value = "";
      format.value = "all";
      renderEvents();
      search.focus();
    });
    return;
  }

  if (!past) {
    list.innerHTML = `<div class="event-grid">${matching.map(eventCard).join("")}</div>`;
    return;
  }

  // Keep the archive grouped by year, newest first.
  const years = [...new Set(matching.map(event => dateText(event.start, { year: "numeric" })))];
  list.innerHTML = years.map(year => `<h3 class="archive-year">${year}</h3><div class="event-grid">${matching.filter(event => dateText(event.start, { year: "numeric" }) === year).map(eventCard).join("")}</div>`).join("");
}

function showEvent(id) {
  const event = events.find(event => event.id === id);
  if (!event) return;
  // Local files and normal web links are supported; executable URL schemes are not.
  const materials = (event.links || []).filter(link => {
    try { return ["http:", "https:", "file:"].includes(new URL(link.url, location.href).protocol); }
    catch { return false; }
  }).map(link => `<a class="material-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener">${escapeHtml(link.label)} ↗<span class="sr-only"> (opens in a new tab)</span></a>`).join("");
  const resources = materials || (isPast(event) ? '<p class="materials-note">No slides or recording have been added yet.</p>' : "");

  document.querySelector("#dialog-content").innerHTML = `
    <span class="card-type" data-type="${escapeHtml(event.type)}">${escapeHtml(event.type)}${isPast(event) ? " · Past event" : ""}</span>
    <h2 id="dialog-title">${escapeHtml(event.title)}</h2>
    <div class="dialog-speaker">${speakerPhoto(event)}<p>${escapeHtml(event.speaker)}<span>${escapeHtml(event.affiliation)}</span></p></div>
    <div class="dialog-meta">
      <span class="meta-item">${icon("calendar")}${dateText(event.start, { dateStyle: "full" })}</span>
      <span class="meta-item">${icon("clock")}${timeRange(event)} · Oslo time</span>
      <span class="meta-item">${icon("pin")}${escapeHtml(event.location)}</span>
    </div>
    <h3>About the talk</h3>
    <p class="dialog-abstract">${escapeHtml(event.abstract || event.summary)}</p>
    ${resources ? `<div class="dialog-actions">${resources}</div>` : ""}
    <p class="dialog-example">Example event for this local design preview.</p>`;
  dialog.showModal();
}

// A missing image file falls back to the same text-only speaker layout.
document.addEventListener("error", event => {
  if (event.target instanceof HTMLImageElement && event.target.classList.contains("speaker-photo")) {
    event.target.hidden = true;
  }
}, true);

document.addEventListener("click", event => {
  const eventButton = event.target.closest("[data-event]");
  if (eventButton) showEvent(eventButton.dataset.event);
});

document.querySelectorAll("[data-view]").forEach(button => {
  button.addEventListener("click", () => {
    currentView = button.dataset.view;
    history.replaceState(null, "", `#${currentView}`);
    renderEvents();
  });
});

// Header links and browser back/forward navigation select the matching event list.
function navigateProgramme() {
  if (!["#archive", "#upcoming"].includes(location.hash)) return;
  currentView = location.hash.slice(1);
  renderEvents();
  document.querySelector("#programme").scrollIntoView({ behavior: "instant" });
}
window.addEventListener("hashchange", navigateProgramme);
document.querySelectorAll("[data-nav]").forEach(link => link.addEventListener("click", () => {
  if (link.hash === location.hash) navigateProgramme();
}));
search.addEventListener("input", renderEvents);
format.addEventListener("change", renderEvents);
dialog.querySelector(".close-button").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  // Close only when clicking outside the dialog, not its internal padding.
  const box = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
});

renderFeatured();
renderEvents();
navigateProgramme();

// Update event status even if someone leaves the page open while a talk finishes.
setInterval(() => { renderFeatured(); renderEvents(); }, 60000);
