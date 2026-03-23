const role = localStorage.getItem("role");

if (!role || role.toLowerCase() !== "admin") {
    window.location.href = "login_Signup.html";
}

const tableBody = document.getElementById("bookingTableBody");

// Load all bookings from backend
async function loadBookings() {
  tableBody.innerHTML = "";

  const res = await fetch("http://localhost:5000/api/bookings", {
    headers: { "Content-Type": "application/json" }
  });
  const data = await res.json();

  if (!data.success) {
    tableBody.innerHTML = "<tr><td colspan='7'>Failed to load bookings</td></tr>";
    return;
  }

  data.data.forEach(booking => {
    const row = document.createElement("tr");

    const statusClass = booking.status.toLowerCase(); // pending, approved, rejected
    const start = new Date(booking.startDateTime).toLocaleString();
    const end = new Date(booking.endDateTime).toLocaleString();

    row.innerHTML = `
      <td>${booking.userName || "Unknown"}</td>
      <td>${booking.venueName || "Unknown"}</td>
      <td>${start} - ${end}</td>
      <td>${booking.guestCount}</td>
      <td>${booking.eventType || "-"}</td>
      <td><span class="status ${statusClass}">${booking.status}</span></td>
      <td>
        ${booking.status === "Pending" ? `
          <button onclick="window.updateStatus('${booking._id}', 'Approved')">Approve</button>
          <button onclick="window.updateStatus('${booking._id}', 'Rejected')">Reject</button>
        ` : "-"}
      </td>
    `;

    tableBody.appendChild(row);
  });
}

// Approve / Reject booking
window.updateStatus = async function(id, newStatus) {
  await fetch(`http://localhost:5000/api/bookings/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: newStatus })
  });

  loadBookings(); // refresh table after update
};

loadBookings();


