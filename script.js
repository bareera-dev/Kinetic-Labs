const sessions = [
  {
    id: 101,
    day: "MON",
    time: "06:30 AM",
    duration: "45 MIN",
    level: "conditioning",
    tag: "METABOLIC HIIT",
    title: "Engine 45: Turf & Sled Intervals",
    coach: "Coach Tariq",
    spots: 6,
    price: 22.00
  },
  {
    id: 102,
    day: "MON",
    time: "05:30 PM",
    duration: "60 MIN",
    level: "strength",
    tag: "STRENGTH & POWER",
    title: "Barbell Club: Heavy Deadlift & Squat",
    coach: "Coach Nadia",
    spots: 4,
    price: 25.00
  },
  {
    id: 103,
    day: "WED",
    time: "07:00 AM",
    duration: "45 MIN",
    level: "strength",
    tag: "STRENGTH & POWER",
    title: "Upper Body Push / Pull Hypertrophy",
    coach: "Coach Nadia",
    spots: 8,
    price: 24.00
  },
  {
    id: 104,
    day: "WED",
    time: "06:30 PM",
    duration: "45 MIN",
    level: "recovery",
    tag: "MOBILITY & BREATH",
    title: "Thoracic Mobility & Contrast Plunge",
    coach: "Coach Omar",
    spots: 5,
    price: 18.00
  },
  {
    id: 105,
    day: "FRI",
    time: "07:30 AM",
    duration: "45 MIN",
    level: "conditioning",
    tag: "METABOLIC HIIT",
    title: "Row, Ski & Kettlebell Threshold",
    coach: "Coach Tariq",
    spots: 7,
    price: 22.00
  },
  {
    id: 106,
    day: "SAT",
    time: "10:00 AM",
    duration: "60 MIN",
    level: "conditioning",
    tag: "METABOLIC HIIT",
    title: "Saturday Team Relay & Plunge",
    coach: "All Coaches",
    spots: 9,
    price: 26.00
  }
];

let selectedDay = "MON";
let selectedLevel = "all";
let bookedPasses = [];

const classList = document.getElementById("class-list");
const dayBtns = document.querySelectorAll(".day-btn");
const levelChips = document.querySelectorAll(".level-chip");
const passDrawer = document.getElementById("pass-drawer");
const bookedList = document.getElementById("booked-list");
const passCount = document.getElementById("pass-count");
const passTotal = document.getElementById("pass-total");
const toast = document.getElementById("toast");

// Render Schedule Rows
function renderClasses() {
  const filtered = sessions.filter(item => {
    const matchDay = item.day === selectedDay;
    const matchLevel = selectedLevel === "all" || item.level === selectedLevel;
    return matchDay && matchLevel;
  });

  if (filtered.length === 0) {
    classList.innerHTML = `<p class="empty-state">No sessions scheduled under this filter for ${selectedDay}.</p>`;
    return;
  }

  classList.innerHTML = filtered.map(item => `
    <div class="class-row">
      <div class="class-time-col">
        <div class="class-time">${item.time}</div>
        <div class="class-duration">${item.duration} &bull; ${item.day}</div>
      </div>

      <div class="class-info-col">
        <span class="class-discipline">${item.tag}</span>
        <h3>${item.title}</h3>
        <p>Led by ${item.coach}</p>
      </div>

      <div class="class-action-col">
        <span class="spots-text"><strong>${item.spots}</strong> spots left &bull; $${item.price.toFixed(2)}</span>
        <button class="book-btn" onclick="reserveSpot(${item.id})">+ Reserve Spot</button>
      </div>
    </div>
  `).join("");
}

// Day Tab Events
dayBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    dayBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedDay = btn.dataset.day;
    renderClasses();
  });
});

// Intensity Chip Events
levelChips.forEach(chip => {
  chip.addEventListener("click", () => {
    levelChips.forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    selectedLevel = chip.dataset.level;
    renderClasses();
  });
});

// Booking Logic
function reserveSpot(id) {
  const session = sessions.find(s => s.id === id);
  if (!session || session.spots <= 0) return;

  const alreadyBooked = bookedPasses.find(p => p.id === id);
  if (alreadyBooked) {
    showToast("You already reserved this session!");
    return;
  }

  session.spots -= 1;
  bookedPasses.push({ ...session });
  renderClasses();
  updatePassUI();
  showToast(`${session.title} added to passes`);
}

function removePass(id) {
  const session = sessions.find(s => s.id === id);
  if (session) session.spots += 1;

  bookedPasses = bookedPasses.filter(p => p.id !== id);
  renderClasses();
  updatePassUI();
}

function updatePassUI() {
  const totalPrice = bookedPasses.reduce((sum, item) => sum + item.price, 0);
  passCount.textContent = bookedPasses.length;
  passTotal.textContent = `$${totalPrice.toFixed(2)}`;

  if (bookedPasses.length === 0) {
    bookedList.innerHTML = `<p class="empty-state">No training sessions reserved yet.</p>`;
    return;
  }

  bookedList.innerHTML = bookedPasses.map(item => `
    <div class="booked-item">
      <div>
        <div class="booked-name">${item.title}</div>
        <div class="booked-meta">${item.day} &bull; ${item.time} &bull; $${item.price.toFixed(2)}</div>
      </div>
      <button class="cancel-btn" onclick="removePass(${item.id})">Remove</button>
    </div>
  `).join("");
}

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 2200);
}

// Drawer Controls
document.getElementById("open-pass-btn").addEventListener("click", () => {
  passDrawer.classList.remove("hidden");
});

document.getElementById("close-pass-btn").addEventListener("click", () => {
  passDrawer.classList.add("hidden");
});

document.getElementById("pass-backdrop").addEventListener("click", () => {
  passDrawer.classList.add("hidden");
});

document.getElementById("confirm-booking-btn").addEventListener("click", () => {
  if (bookedPasses.length === 0) return;
  bookedPasses = [];
  updatePassUI();
  passDrawer.classList.add("hidden");
  showToast("Passes confirmed! QR check-in ready.");
});

// Initialize
renderClasses();
updatePassUI();
