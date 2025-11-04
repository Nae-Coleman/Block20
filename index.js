// --- STATE VARIABLES ---
let events = []; // All events from the API
let selectedEvent = null; // The event currently clicked by the user

const APIUrl = `https://fsa-crud-2aa9294fe819.herokuapp.com/api/2510-ftb-et-web-ft/recipes`;

async function getAllEvents() {
  try {
    const response = await fetch(APIUrl);
    const result = await response.json();
    events = result.data; // API returns an object with "data" array
  } catch (error) {
    console.error("Error fetching events:", error);
  }
}

async function getEventById(id) {
  try {
    const response = await fetch(`${APIUrl}/${id}`);
    const result = await response.json();
    selectedEvent = result.data;
  } catch (error) {
    console.error("Error fetching event:", error);
  }
}

function EventList(events) {
  const $section = document.createElement("section");
  $section.classList.add("event-list");

  const $title = document.createElement("h2");
  $title.textContent = "Upcoming Events";
  $section.appendChild($title);

  const $ul = document.createElement("ul");

  for (const event of events) {
    const $li = document.createElement("li");
    $li.classList.add("event-item");
    $li.textContent = event.name;

    $li.addEventListener("click", async () => {
      await getEventById(event.id);
      render(); // re-render with new selected event
    });

    $ul.appendChild($li);
  }

  $section.appendChild($ul);
  return $section;
}

function EventDetails(event) {
  const $section = document.createElement("section");
  $section.classList.add("event-details");

  if (!event) {
    $section.innerHTML = `<p>Please select an event to view details.</p>`;
    return $section;
  }

  $section.innerHTML = `
    <h2>${event.name}</h2>
    <p><strong>ID:</strong> ${event.id}</p>
    <p><strong>Date:</strong> ${new Date(event.date).toLocaleString()}</p>
    <p><strong>Location:</strong> ${event.location}</p>
    <p><strong>Description:</strong> ${event.description}</p>
  `;

  return $section;
}

function render() {
  const $app = document.querySelector("#app");

  $app.innerHTML = `
      <h1>Fullstack Convention Center</h1>
      <div class="container">
        <EventList></EventList>
        <EventDetails></EventDetails>
      </div>
  `;

  $app.querySelector("EventList").replaceWith(EventList(events));
  $app.querySelector("EventDetails").replaceWith(EventDetails(selectedEvent));
}

async function init() {
  await getAllEvents();
  render();
}

init();
