# CoreQCD — local preview

A small, dark website made with plain HTML, CSS, and JavaScript. No packages,
build step, account, database, or paid service is needed. Placeholder images
are stored locally. The sample programme is fictional.

## Open the website

Open a terminal in this folder and run:

```sh
bash start.sh
```

Then open **http://127.0.0.1:8000** in your browser. Keep the terminal running
while viewing the website. Press **Ctrl+C** to stop it. Run the same command
again after restarting your computer.

To stop it, press **Ctrl+C in the terminal that started the server**. If you
ran the script again and it said the website was already running, return to
the original terminal; the second command does not control that server.

Python 3 must be installed. If this website is already running, the script
prints its address and exits; simply open that address. You do not need a
second server, and saving edits still updates the existing preview on refresh.

If another service is using port 8000, choose a different port:

```sh
bash start.sh 8001
```

Then open http://127.0.0.1:8001. The preview is only available on your own computer. For public hosting later,
these same static website files can be uploaded to a static hosting service.

## Add or edit an event

1. Open **events.js** in your text editor.
2. Copy one complete event, including its `{ }`, inside the `events` list.
3. Separate events with a comma. Give the new event a unique `id`.
4. Change its title, speaker, dates, location, summary, and abstract.
5. Save the file and refresh your browser. No restart or build is needed.

For example:

```js
{
  id: "my-new-seminar",
  type: "Seminar",
  title: "My new seminar",
  speaker: "Speaker name",
  affiliation: "Department or university",
  start: "2026-12-17T14:00:00+01:00",
  end: "2026-12-17T15:00:00+01:00",
  location: "Building · Room",
  summary: "A short introduction.",
  abstract: "The full description.\n\nA second paragraph.",
  links: []
}
```

- Use `Seminar`, `Presentation`, or `Guest lecture` for the type. You can add
  other formats by updating the dropdown in `index.html` as well.
- Dates use `YYYY-MM-DDTHH:MM:SS`, followed by Norway's UTC offset: `+01:00`
  during winter time or `+02:00` during summer time. The page always displays
  times in **Europe/Oslo**, regardless of a visitor's time zone.
- Keep the end later than the start. The end time controls when an event moves
  to the archive. Ongoing events remain in Upcoming until they finish.
- The earliest upcoming event automatically appears in the featured section.
- Use `\n\n` for paragraph breaks. Use `\"` for a quotation mark inside text.
- Keep old events in the file. The website groups them by year automatically.
- A browser refresh updates file changes. Status refreshes once a minute while
  the page is open; there is no background service to maintain.

## Live events and optional meeting links

The featured event's badge changes automatically based on its start and end:

- **UP NEXT** with a gold dot before the event starts.
- **NOW** with a green dot while it is running, if there is no meeting link.
- **LIVE NOW** with a green dot while it is running, if there is a meeting link.
  Clicking the badge opens the meeting in a new tab.

For Zoom, Teams, Google Meet, or another online platform, add this optional
field to the event in `events.js` using the actual meeting's full web address:

```js
meetingLink: "https://your-meeting-url",
```

Leave it out or use `meetingLink: ""` for an in-person event. Use a full
`https://` (or `http://`) address. Invalid links are ignored. A meeting link
does not mark a future event as live before its start time. The page checks
status once a minute, and immediately when opened or refreshed. After the end
time, the event moves to the archive and the next event is featured.

## Add an optional speaker photo

Place the photo in **assets/speakers/** (create the folder if needed), then add
this line to that event in `events.js`, for example below `speaker`:

```js
photo: "assets/speakers/ingrid.jpg",
```

The photo appears beside the speaker's name in the event list, and larger in
the event details. A square JPG, PNG, or WebP works well; it is displayed as a
circle. Leave out `photo`, or use `photo: ""`, to keep the existing text-only
layout. Missing image files also fall back to the text-only layout.

## Add slides or a recording

Place documents inside **materials/** and add links to the relevant event:

```js
links: [
  { label: "Download slides", url: "materials/my-slides.pdf" },
  { label: "Watch recording", url: "https://your-video-address.example/" }
]
```

Replace the example video address with the actual address. Use `links: []`
when there are no materials. Links appear in the event details.

## Change the design

| File | Purpose |
| --- | --- |
| `events.js` | All event information — the file you will edit most often |
| `index.html` | Page headings, navigation, introductory text, and footer |
| `styles.css` | Colours, fonts, spacing, and mobile layout |
| `script.js` | Filtering, automatic archive, event details, and optional speaker photos |
| `assets/` | Default research image, portrait placeholder, and your own images |
| `materials/` | Slides and other event attachments |
| `start.sh` | Starts the local preview |

The colours are collected at the top of `styles.css`. The website uses dark
mode throughout. There is no light-mode toggle, tracking, or sign-in.

After replacing the sample programme, update the example labels in
`index.html` (`sample-label` and footer) and `script.js` (`dialog-example`).

## If something goes wrong

- **The address does not open:** start `bash start.sh` and keep that terminal open.
- **Events disappear after editing:** check commas, quotation marks, and braces
  in `events.js`. If Node.js is installed, `node --check events.js` checks syntax.
- **A change does not appear:** refresh the page; use Ctrl+Shift+R for a full refresh.
- **An event appears in the wrong list:** check its end date, time, and UTC offset.

Keep a backup of the folder before making larger changes. There are no software
dependencies to update for normal editing.

## People page

Open `people.html` to view the separate People page. Edit **people.js** to add
project members, previous guest researchers, and collaborators. Each group has
a title, description, and a list of people. Copy a person or an entire group
to add more entries or sections. Empty groups show a short empty-state message.

Each person has `name`, `role`, and `bio`. Optional fields are `affiliation`,
`period`, `photo`, and `website`. Use a full https:// address for a profile link.
Omit `photo` or leave it blank to use `assets/person-placeholder.png`.
After replacing the example profiles, remove the example notices in `people.html`.

## Default images

- `assets/research-placeholder.png` is the abstract image beside the featured event.
- `assets/person-placeholder.png` is the neutral portrait used on the People page.

To update the featured image, change the image path and its description (`alt`)
in `script.js`. To give a person their own portrait, set their `photo` field in
`people.js`. Change the default portrait path in `people-page.js` if needed.
Speaker photos for seminars are set separately in `events.js`.

## Upload to GitHub Pages

Upload `index.html`, `people.html`, `styles.css`, `events.js`, `script.js`,
`people.js`, `people-page.js`, `assets/`, and `materials/`. Keep the HTML and
JavaScript files together at the repository root. All links use relative paths,
so both a username.github.io site and a project site are supported.
