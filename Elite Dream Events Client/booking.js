

const token = localStorage.getItem("token");

if(!token){
    window.location.href = "login_Signup.html";
}



bookingForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const formData = new FormData(bookingForm);
    const data = Object.fromEntries(formData.entries());

    // Convert date + time to ISO string if needed
    const hour = parseInt(data.hour);
    const minute = parseInt(data.minute);
    const isPM = data.ampm === "PM";

    let dateObj = new Date(data.date);
    if (isPM && hour < 12) dateObj.setHours(hour + 12, minute);
    else dateObj.setHours(hour, minute);

    data.startDateTime = dateObj.toISOString();
    data.endDateTime = new Date(dateObj.getTime() + 2 * 60 * 60 * 1000).toISOString(); // example 2 hours event

    try {
        const res = await fetch("http://localhost:5000/api/bookings", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                // Add authorization header later if using login
                //"Authorization": "Bearer <token>"
            },
            body: JSON.stringify(data)
        });

        const result = await res.json();

        bookingMessage.style.display = "block";
        bookingMessage.textContent = result.message || "Booking submitted!";

        if (result.success) bookingForm.reset();

        setTimeout(() => bookingMessage.style.display = "none", 5000);
    } catch (err) {
        bookingMessage.style.display = "block";
        bookingMessage.textContent = "Error submitting booking.";
        console.error(err);
    }
});