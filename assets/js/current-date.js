function updateCurrentDate() {
  const dateElements = document.querySelectorAll("[data-current-date]");
  const yearElements = document.querySelectorAll("[data-current-year]");
  const now = new Date();
  const formatter = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  dateElements.forEach((element) => {
    element.textContent = formatter.format(now);
  });

  yearElements.forEach((element) => {
    element.textContent = String(now.getFullYear());
  });

  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  window.setTimeout(updateCurrentDate, tomorrow.getTime() - now.getTime());
}

updateCurrentDate();
