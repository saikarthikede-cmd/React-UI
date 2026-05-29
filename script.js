const events = [];
let editIndex = -1;

const input = document.getElementById("eventInput");
const list = document.getElementById("eventList");
const message = document.getElementById("message");
const button = document.getElementById("addBtn");

button.onclick = function () {
  const value = input.value.trim();
  if (!value) {
    message.textContent = "Enter event name";
    return;
  }
  if (editIndex === -1) {
    events.push(value);
  } else {
    events[editIndex] = value;
    editIndex = -1;
    button.textContent = "Add Event";
  }
  input.value = "";
  message.textContent = "";
  showEvents();
};

function showEvents() {
  list.innerHTML = "";
  for (let i = 0; i < events.length; i++) {
    list.innerHTML += `<li>${events[i]} <button onclick="editEvent(${i})">Edit</button> <button onclick="deleteEvent(${i})">Delete</button></li>`;
  }
}

function editEvent(index) {
  input.value = events[index];
  editIndex = index;
  button.textContent = "Update Event";
}

function deleteEvent(index) {
  events.splice(index, 1);
  showEvents();
}
