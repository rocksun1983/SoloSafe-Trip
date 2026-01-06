const STORAGE_KEY = "solosafe_trips";
const CONTACTS_KEY = "solosafe_contacts";


function loadTrips() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveTrips(trips) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
}

function loadContacts() {
  return JSON.parse(localStorage.getItem(CONTACTS_KEY)) || [];
}

function saveContacts(contacts) {
  localStorage.setItem(CONTACTS_KEY, JSON.stringify(contacts));
}


function updateDashboard() {
  const trips = loadTrips();
  const contacts = loadContacts();

  const activeTrips = trips.filter(t => t.status === "active");
  const activeTripCount = activeTrips.length;
  const savedContactCount = contacts.length;

 
  document.getElementById("activeTrip").textContent = activeTripCount;


  const statusCard = document.querySelector(".status");
  const statusIcon = statusCard.querySelector(".card-icon");
  const statusDot = statusCard.querySelector(".status-dot");

  if (activeTripCount > 0) {
    statusCard.querySelector("h3").textContent = "On Trip";
    statusDot.style.background = "#22c55e";
    if (statusIcon) {
      statusIcon.style.color = "#22c55e";
      statusIcon.classList.add("pulse");
    }
  } else {
    statusCard.querySelector("h3").textContent = "No Trip";
    statusDot.style.background = "#94a3b8";
    if (statusIcon) {
      statusIcon.style.color = "#94a3b8";
      statusIcon.classList.remove("pulse");
    }
  }

 
  const activeTripCardIcon = document.querySelector(".card:nth-child(1) .card-icon");
  if (activeTripCardIcon) {
    activeTripCardIcon.style.color = activeTripCount > 0 ? "#2563eb" : "#94a3b8";
  }

 
  const savedContactCardIcon = document.querySelector(".card:nth-child(2) .card-icon");
  const savedContactCountElem = document.querySelector(".card:nth-child(2) h2");
  if (savedContactCardIcon && savedContactCountElem) {
    savedContactCountElem.textContent = savedContactCount;
    savedContactCardIcon.style.color = savedContactCount > 0 ? "#2563eb" : "#94a3b8";

   
    if (savedContactCount > 0) {
      savedContactCardIcon.classList.add("pulse");
      setTimeout(() => savedContactCardIcon.classList.remove("pulse"), 1200);
    }
  }


  const noTripBox = document.querySelector(".no-trip");
  if (noTripBox) {
    noTripBox.style.display = activeTripCount > 0 ? "none" : "block";
  }


  renderTripList(trips);
  renderContactList(contacts);
}


const tripModal = document.getElementById("tripModal");
const tripForm = document.getElementById("tripForm");
const closeTripModal = document.getElementById("closeModal");

const contactModal = document.getElementById("contactModal");
const contactForm = document.getElementById("contactForm");
const closeContactModal = document.getElementById("closeContactModal");


document.querySelectorAll(".create-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    tripModal.style.display = "flex";
  });
});

document.getElementById("addContactBtnHeader").addEventListener("click", () => {
  contactModal.style.display = "flex";
});


closeTripModal.addEventListener("click", () => {
  tripModal.style.display = "none";
});

closeContactModal.addEventListener("click", () => {
  contactModal.style.display = "none";
});


tripForm.addEventListener("submit", e => {
  e.preventDefault();

  const tripName = document.getElementById("tripName").value.trim();
  const destination = document.getElementById("destination").value.trim();
  const startDate = document.getElementById("startDate").value;

  if (!tripName || !destination || !startDate) return;

  const trips = loadTrips();

  if (trips.filter(t => t.status === "active").length >= 3) {
    alert("You can only have 3 active trips at a time.");
    return;
  }

  const newTrip = {
    id: Date.now(),
    name: tripName,
    destination,
    startDate,
    status: "active",
    createdAt: new Date().toISOString()
  };

  trips.push(newTrip);
  saveTrips(trips);

  tripForm.reset();
  tripModal.style.display = "none";
  updateDashboard();
});


contactForm.addEventListener("submit", e => {
  e.preventDefault();

  const contactNameInput = document.getElementById("contactName");
  const name = contactNameInput.value.trim();
  if (!name) return;

  const contacts = loadContacts();
  contacts.push({ id: Date.now(), name });
  saveContacts(contacts);

  contactNameInput.value = "";
  contactModal.style.display = "none";
  updateDashboard();
});


function renderTripList(trips) {
  let container = document.getElementById("tripList");
  if (!container) {
    container = document.createElement("div");
    container.id = "tripList";
    container.style.marginTop = "20px";
    document.body.appendChild(container);
  }

  container.innerHTML = "";

  trips.forEach(trip => {
    const tripDiv = document.createElement("div");
    tripDiv.className = "trip-item";
    tripDiv.style.padding = "10px";
    tripDiv.style.marginBottom = "8px";
    tripDiv.style.background = "#fff";
    tripDiv.style.borderRadius = "10px";
    tripDiv.style.boxShadow = "0 2px 6px rgba(0,0,0,0.1)";
    tripDiv.innerHTML = `
      <strong>${trip.name}</strong> - ${trip.destination} (${trip.startDate})
      <button style="float:right; background:#ef4444;color:white;border:none;border-radius:6px;padding:4px 8px;cursor:pointer;">
        Delete
      </button>
    `;
    tripDiv.querySelector("button").addEventListener("click", () => deleteTrip(trip.id));
    container.appendChild(tripDiv);
  });
}

function deleteTrip(id) {
  let trips = loadTrips();
  trips = trips.filter(t => t.id !== id);
  saveTrips(trips);
  updateDashboard();
}


function renderContactList(contacts) {
  const container = document.getElementById("contactList");
  container.innerHTML = "";

  contacts.forEach(contact => {
    const div = document.createElement("div");
    div.className = "contact-item";
    div.innerHTML = `
      <span>${contact.name}</span>
      <button>Delete</button>
    `;
    div.querySelector("button").addEventListener("click", () => deleteContact(contact.id));
    container.appendChild(div);
  });
}

function deleteContact(id) {
  let contacts = loadContacts();
  contacts = contacts.filter(c => c.id !== id);
  saveContacts(contacts);
  updateDashboard();
}


updateDashboard();

