// ---------- LOGIN ----------
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById("email")?.value.trim();
  const password = document.getElementById("password")?.value.trim();

  if (email && password) {
    localStorage.setItem("userName", email.split("@")[0]);
    window.location.href = "home.html";
  } else {
    alert("Please enter email and password to continue");
  }
}

// ---------- LOGOUT ----------
function logout() {
  localStorage.removeItem("userName");
  localStorage.removeItem("bookingData");
  window.location.href = "index.html";
}

// ---------- BOOKING ----------
function handleBooking(e) {
  e.preventDefault();
  const station = document.getElementById("station").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const msg = document.getElementById("bookingMessage");

  if (!station || !date || !time) {
    msg.textContent = "Please fill all fields.";
    msg.style.color = "#ff4d4d";
    return;
  }

  const booking = { station, date, time, startCharge: true };
  localStorage.setItem("bookingData", JSON.stringify(booking));

  msg.textContent = "Booking confirmed! Redirecting to charging status...";
  msg.style.color = "#00ff88";

  setTimeout(() => {
    window.location.href = "status.html";
  }, 1200);
}

// ---------- STATUS ----------
document.addEventListener("DOMContentLoaded", () => {
  const booking = JSON.parse(localStorage.getItem("bookingData"));
  const percentDisplay = document.getElementById("chargePercent");
  const info = document.getElementById("chargeInfo");

  if (percentDisplay && info) {
    if (booking && booking.startCharge) {
      let percent = 0;
      info.innerHTML = `
        <p><strong>${booking.station}</strong></p>
        <p class="small">${booking.date} • ${booking.time}</p>
        <p class="small" style="margin-top:5px;">Charging in progress ⚡</p>
      `;

      const timer = setInterval(() => {
        percent += 2;
        percentDisplay.textContent = percent + "%";

        if (percent >= 100) {
          clearInterval(timer);
          percentDisplay.textContent = "100%";
          info.innerHTML = `<p><strong>Fully Charged ✅</strong></p>`;
          booking.startCharge = false;
          localStorage.setItem("bookingData", JSON.stringify(booking));
        }
      }, 400);
    } else {
      info.textContent = "No active charging session found.";
      percentDisplay.textContent = "0%";
    }
  }
});
