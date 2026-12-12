const pages = [...document.querySelectorAll(".page")];
const navLinks = [...document.querySelectorAll("[data-view]")];
const pageName = document.getElementById("pageName");
const sidebar = document.getElementById("sidebar");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function navigate(view) {
  pages.forEach(page => page.classList.toggle("active-page", page.id === view));
  navLinks.forEach(link => link.classList.toggle("active", link.dataset.view === view));
  const active = navLinks.find(link => link.dataset.view === view);
  pageName.textContent = active ? active.textContent.trim() : "Overview";
  sidebar.classList.remove("open");
  window.scrollTo({top: 0, behavior: "smooth"});
}
navLinks.forEach(link => link.addEventListener("click", () => navigate(link.dataset.view)));
document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => navigate(button.dataset.go)));
document.getElementById("menuButton").addEventListener("click", () => sidebar.classList.toggle("open"));
document.getElementById("accessibilityQuick").addEventListener("click", () => navigate("settings"));

const today = new Date();
document.getElementById("medStart").value = today.toISOString().slice(0,10);
document.getElementById("appointmentDate").min = today.toISOString().slice(0,10);

const medicationForm = document.getElementById("medicationForm");
medicationForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("medName").value.trim();
  const quantity = Number(document.getElementById("medQuantity").value);
  const daily = Number(document.getElementById("medDaily").value);
  const start = new Date(document.getElementById("medStart").value + "T00:00:00");
  if (!name || quantity <= 0 || daily <= 0 || Number.isNaN(start.getTime())) return;
  const elapsed = Math.max(0, Math.floor((new Date().setHours(0,0,0,0) - start.getTime()) / 86400000));
  const used = elapsed * daily;
  const remaining = Math.max(0, quantity - used);
  const days = Math.ceil(remaining / daily);
  document.getElementById("supplyDays").innerHTML = `${days}<small>days estimated</small>`;
  document.getElementById("supplyMessage").textContent = `${name} · Estimate based on the details you entered.`;
  document.getElementById("supplyQuantity").textContent = `${remaining.toFixed(remaining % 1 ? 1 : 0)} units estimated`;
  document.getElementById("supplyProgress").style.width = `${Math.min(100, remaining / quantity * 100)}%`;
  document.getElementById("medFeedback").textContent = "Medication details calculated for this demo. Connect a secure database before using real patient information.";
  showToast("Medication estimate updated");
});

const appointmentForm = document.getElementById("appointmentForm");
appointmentForm.addEventListener("submit", event => {
  event.preventDefault();
  const facility = document.getElementById("facilityName").value.trim();
  const date = document.getElementById("appointmentDate").value;
  const time = document.getElementById("appointmentTime").value;
  const notes = document.getElementById("appointmentNotes").value.trim();
  if (!facility || !date) return;
  const item = document.createElement("div");
  item.className = "appointment-item";
  const title = document.createElement("strong");
  title.textContent = facility;
  const details = document.createElement("p");
  details.textContent = `${date}${time ? " · " + time : ""}${notes ? " · " + notes : ""}`;
  item.append(title, details);
  const list = document.getElementById("appointmentList");
  if (list.classList.contains("list-empty")) { list.textContent = ""; list.classList.remove("list-empty"); }
  list.prepend(item);
  appointmentForm.reset();
  showToast("Appointment saved in this demo");
  document.getElementById("appointmentFeedback").textContent = "Saved locally for this demo. It has not been sent to a clinic.";
});

document.getElementById("largeText").addEventListener("change", event => {
  document.body.classList.toggle("large-text", event.target.checked);
});
document.getElementById("highContrast").addEventListener("change", event => {
  document.body.classList.toggle("high-contrast", event.target.checked);
});
document.getElementById("readPage").addEventListener("click", () => {
  if (!("speechSynthesis" in window)) return showToast("Read-aloud is not supported by this browser.");
  window.speechSynthesis.cancel();
  const text = document.querySelector(".active-page").innerText;
  const utterance = new SpeechSynthesisUtterance(text.slice(0, 1800));
  utterance.lang = "en";
  window.speechSynthesis.speak(utterance);
});
document.getElementById("discreet").addEventListener("change", event => {
  showToast(event.target.checked ? "Discreet reminder preference selected" : "Detailed reminder preference selected");
});

// Connectivity indicator: the app shell remains usable, but real offline data
// persistence and sync must be implemented before handling real patient data.
function updateConnection() {
  const online = navigator.onLine;
  document.getElementById("connectionText").textContent = online ? "You're online" : "Offline mode";
  document.querySelector(".connection i").style.background = online ? "#36b58c" : "#e5a04f";
}
window.addEventListener("online", updateConnection);
window.addEventListener("offline", updateConnection);
updateConnection();

// Supabase will be connected in the next development step.
// Keep credentials in js/config.js only as the public anon/publishable key.
// Enforce Row Level Security (RLS) in Supabase before storing any real health data.
