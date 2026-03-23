const form = document.getElementById("venueForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: form.name.value,
    location: form.location.value,
    pricePerHour: Number(form.pricePerHour.value),
    capacity: Number(form.capacity.value),
    description: form.description.value,
    amenities: [],
    images: []
  };

  console.log("Sending data:", data);

  const res = await fetch("http://localhost:5000/api/venues", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  const result = await res.json();
  console.log(result);
});