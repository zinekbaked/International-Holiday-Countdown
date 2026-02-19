const buttons = document.querySelectorAll(".country-btn");
const nameEl = document.getElementById("holidayName");
const dateEl = document.getElementById("holidayDate");
const cdEl = document.getElementById("cdText");

let interval = null;

function loadHoliday(code) {

  if (interval) clearInterval(interval);

  fetch("https://date.nager.at/api/v3/NextPublicHolidays/" + code)
    .then(res => res.json())
    .then(data => {

      const holiday = data[0];

      const holidayDate = new Date(holiday.date + "T00:00:00");

      nameEl.textContent = holiday.localName || holiday.name;
      dateEl.textContent = holidayDate.toLocaleDateString();

      function update() {

        const now = new Date();
        const diff = holidayDate - now;

        if (diff <= 0) {
          cdEl.textContent = "00 : 00 : 00 : 00";
          return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
        const minutes = Math.floor(diff / (1000 * 60)) % 60;
        const seconds = Math.floor(diff / 1000) % 60;

        cdEl.textContent =
          days + " : " +
          hours + " : " +
          minutes + " : " +
          seconds;
      }

      update();
      interval = setInterval(update, 1000);
    });
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => {

    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    loadHoliday(btn.dataset.code);
  });
});

loadHoliday("CZ");
