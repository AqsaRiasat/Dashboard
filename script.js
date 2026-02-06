// Global Configuration for Chart.js
Chart.defaults.color = '#9ca3af';
Chart.defaults.font.family = "'Inter', sans-serif";

// Helper function for common charts options
const getCommonOptions = (title) => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: 'bottom',
      labels: {
        boxWidth: 10,
        padding: 15,
        font: { size: 11 }
      }
    }
  }
});

// 1. Line Chart
const lineCtx = document.getElementById('lineChart');
new Chart(lineCtx, {
  type: 'line',
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Steps Walked',
      data: [8200, 9400, 10240, 7800, 11500, 13000, 9000],
      borderColor: '#4f8ef7',
      backgroundColor: 'rgba(79, 142, 247, 0.1)',
      fill: true,
      borderWidth: 2,
      tension: 0.4,
      pointRadius: 3
    }]
  },
  options: {
    ...getCommonOptions(),
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: '#333' },
        ticks: { font: { size: 10 } }
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 10 } }
      }
    }
  }
});

// 2. Bar Chart Setup 
const barCtx = document.getElementById('barChart');
new Chart(barCtx, {
  type: 'bar',
  data: {
    labels: ['Cardio', 'Strength', 'Yoga', 'HIIT'],
    datasets: [{
      label: 'Minutes',
      data: [150, 120, 90, 60],
      backgroundColor: '#a855f7',
      borderRadius: 6,
      barThickness: 20
    }]
  },
  options: {
    ...getCommonOptions(),
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: '#333' },
        ticks: { font: { size: 10 } }
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 10 } }
      }
    }
  }
});

// 3. Doughnut Chart
const doughnutCtx = document.getElementById('doughnutChart');
new Chart(doughnutCtx, {
  type: 'doughnut',
  data: {
    labels: ['Protein', 'Carbs', 'Fats', 'Fiber'],
    datasets: [{
      data: [30, 45, 20, 5],
      backgroundColor: ['#4f8ef7', '#a855f7', '#22c55e', '#f59e0b'],
      borderWidth: 0,
      hoverOffset: 15
    }]
  },
  options: {
    ...getCommonOptions(),
    cutout: '70%',
    onClick: (event, elements) => {
      if (elements.length > 0) {
        const index = elements[0].index;
        const label = ['Protein', 'Carbs', 'Fats', 'Fiber'][index];

        filterTableByChart(label);
      }
    }
  }
});


//Table filter
function filterTableByChart(category) {
  const tableBody = document.querySelector('.table-body');
  const rows = tableBody.querySelectorAll('tr');

  rows.forEach(row => {
    const exerciseText = row.cells[0].textContent;

    if (exerciseText.toLowerCase().includes(category.toLowerCase())) {
      row.style.display = "";
      row.style.backgroundColor = "rgba(79, 142, 247, 0.1)";
    } else {
      row.style.display = "none";
    }
  });
}

// 4. Radar Char
const radarCtx = document.getElementById("radarChart");
new Chart(radarCtx, {
  type: "radar",
  data: {
    labels: ["Strength", "Stamina", "Recovery", "Flexibility", "Agility"],
    datasets: [{
      label: "Performance Score",
      data: [85, 78, 92, 70, 80],
      backgroundColor: "rgba(34, 197, 94, 0.2)",
      borderColor: "#22c55e",
      pointBackgroundColor: "#22c55e",
      borderWidth: 2
    }]
  },
  options: {
    ...getCommonOptions(),
    scales: {
      r: {
        angleLines: { color: "#333" },
        grid: { color: "#333" },
        pointLabels: { font: { size: 9 }, color: "#aaa" },
        ticks: { display: false }
      }
    }
  }
});

// Dynamic Statistics Simulation 
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const stepsEl = document.querySelector(".stat-users");
const caloriesEl = document.querySelector(".stat-requests");
const sleepEl = document.querySelector(".stat-accuracy");
const heartRateEl = document.querySelector(".stat-response");

stepsEl.textContent = getRandomNumber(8000, 12000).toLocaleString();
caloriesEl.textContent = getRandomNumber(1800, 3000) + " kcal";
sleepEl.textContent = getRandomNumber(75, 98) + "%";
heartRateEl.textContent = getRandomNumber(60, 85) + " bpm";
const table = document.querySelector(".table-body"); //
const exerciseData = [
  { name: "Running", cat: "Carbs" },
  { name: "Weightlifting", cat: "Protein" },
  { name: "Yoga", cat: "Fiber" },
  { name: "Cycling", cat: "Carbs" },
  { name: "Swimming", cat: "Fats" },
  { name: "HIIT", cat: "Fats" },
  { name: "Pilates", cat: "Fiber" }
];

const durations = ["30 min", "45 min", "60 min", "20 min", "15 min"];

for (let i = 0; i < 6; i++) {
  const tr = document.createElement("tr");

  const tdExercise = document.createElement("td");
  const tdDuration = document.createElement("td");
  const tdIntensity = document.createElement("td");

  const randomData = exerciseData[Math.floor(Math.random() * exerciseData.length)];
  const randomDuration = durations[Math.floor(Math.random() * durations.length)];

  tdExercise.innerHTML = `<div style="display:flex; align-items:center; gap:10px;">
                        <i class="ri-run-line" style="color:#f59e0b"></i> ${randomData.name}
                      </div>`;

  tdDuration.textContent = randomDuration;

  let badgeClass = "";
  if (randomData.cat === "Fiber") badgeClass = "badge-success";
  else if (randomData.cat === "Carbs" || randomData.cat === "Fats") badgeClass = "badge-warning";
  else badgeClass = "badge-danger";

  tdIntensity.innerHTML = `<span class="status-badge ${badgeClass}">${randomData.cat}</span>`;

  tr.setAttribute("data-category", randomData.cat);

  tr.append(tdExercise, tdDuration, tdIntensity);
  table.appendChild(tr);
}

// Function to filter table rows based on Chart click
function filterTableByChart(category) {
  const rows = document.querySelectorAll('.table-body tr'); //

  rows.forEach(row => {
    const rowCat = row.getAttribute("data-category");

    if (rowCat === category) {
      row.style.display = "";
      row.style.backgroundColor = "rgba(245, 158, 11, 0.1)";
    } else {
      row.style.display = "none";
    }
  });
}

// Real-Time Data Updates (Live Health Simulation)
function updateLiveStats() {
  let currentCalories = parseInt(caloriesEl.textContent.replace(' kcal', '').replace(',', ''));
  let increment = getRandomNumber(1, 3);
  let newTotal = currentCalories + increment;

  caloriesEl.textContent = newTotal.toLocaleString() + " kcal";
}

setInterval(updateLiveStats, 3000);

function updateHeartRate() {
  let newHeartRate = getRandomNumber(68, 82);
  heartRateEl.textContent = newHeartRate + " bpm";
}


setInterval(updateHeartRate, 3000);

// Sidebar Navigation Logic
const navItems = document.querySelectorAll('.sidebar-nav ul li');

navItems.forEach(item => {
  item.addEventListener('click', function () {
    navItems.forEach(nav => nav.classList.remove('active'));
    this.classList.add('active');

    const pageTitle = this.innerText.trim();
    const titleEl = document.querySelector('.topNavbar-left h1');

    if (titleEl) {
      titleEl.textContent = pageTitle;
    }
  });
});
// Live Activity Log
const logs = [
  "Heart rate stabilized at 72 bpm.",
  "Step goal 80% completed.",
  "Deep sleep cycle detected.",
  "Hydration reminder: Drink water!",
  "Alert: Elevated heart rate detected!",
  "Workout 'Running' successfully logged.",
  "Blood oxygen levels: 98% (Normal)",
  "Calorie burn goal reached!"
];
const logList = document.getElementById("logList");

function addLog() {
  const li = document.createElement("li");
  const randomLog = logs[Math.floor(Math.random() * logs.length)];
  const isAlert = randomLog.includes("Alert");
  if (typeof showNotification === 'function') {
    showNotification(randomLog, isAlert);
  }

  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  li.innerHTML = `<span style="color:#666; font-size: 0.7rem;">${time}</span><br>${randomLog}`;
  li.style.fontSize = "0.8rem";

  logList.prepend(li);
  if (logList.children.length > 4) {
    logList.removeChild(logList.lastChild);
  }

  let nextLogTime = Math.floor(Math.random() * 4000) + 2000;
  setTimeout(addLog, nextLogTime);
}
addLog();

// Notification toast System
function showNotification(message, isAlert = false) {
  const container = document.getElementById('notification-container'); //
  const toast = document.createElement('div');
  toast.className = `toast ${isAlert ? 'toast-alert' : ''}`;

  const icon = isAlert ? 'ri-heart-pulse-fill' : 'ri-checkbox-circle-line';
  toast.innerHTML = `<i class="${icon}"></i> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "fadeOut 0.5s forwards";
    setTimeout(() => toast.remove(), 500);
  }, 4000);
}

// Search Functionality
const searchInput = document.getElementById('tableSearch'); //

searchInput.addEventListener('keyup', function () {
  const searchTerm = searchInput.value.toLowerCase();
  const tableRows = document.querySelectorAll('.table-body tr'); //

  tableRows.forEach(row => {
    const workoutData = row.innerText.toLowerCase();

    if (workoutData.includes(searchTerm)) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
});

// Reset Health Dashboard Filters and Table View
function resetDashboard() {
  searchInput.value = "";
  const rows = document.querySelectorAll('.table-body tr'); //
  rows.forEach(row => {
    row.style.display = "";
    row.style.backgroundColor = "";
  });
}

// Sidebar Navigation Toggle (Mobile & Desktop)
const menuBtn = document.getElementById("menuOpen");
const closeBtn = document.getElementById("menuClose");
const sidebar = document.getElementById("sidebar");


if (menuBtn && sidebar) {
  menuBtn.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
      sidebar.classList.toggle("active");
    } else {
      sidebar.classList.toggle("collapsed");
    }
  });
}

if (closeBtn && sidebar) {
  closeBtn.addEventListener("click", () => {
    sidebar.classList.remove("active");
  });
}