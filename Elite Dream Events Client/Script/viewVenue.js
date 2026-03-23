const container = document.getElementById("venues");

async function loadVenues() {
  container.innerHTML = ""; // clear old content

  const res = await fetch("http://localhost:5000/api/venues");
  const result = await res.json();

  result.data.forEach(venue => {
    const div = document.createElement("div");
    div.className = "venue-card";
    div.innerHTML = `
      <h3>${venue.name}</h3>
      <p><strong>Location:</strong> ${venue.location}</p>
      <p><strong>Capacity:</strong> ${venue.capacity} people</p>
      <p><strong>Price:</strong> $${venue.pricePerHour} / hour</p>
      <button onclick="window.deleteVenue('${venue._id}')">Delete Venue</button>
    `;
    container.appendChild(div);
  });
}

// Attach to window
window.deleteVenue = async function(id) {
  const confirmed = confirm("Are you sure you want to delete this venue?");
  if (!confirmed) return;

  await fetch(`http://localhost:5000/api/venues/${id}`, { method: "DELETE" });
  loadVenues(); // refresh list without reloading page
};

loadVenues();