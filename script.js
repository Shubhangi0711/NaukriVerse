const jobs = [
  { title: "Frontend Developer", company: "Google", type: "Internship" },
  { title: "Backend Developer", company: "Amazon", type: "Full-time" },
  { title: "Data Analyst", company: "Microsoft", type: "Internship" },
  { title: "UI Designer", company: "Adobe", type: "Full-time" }
];

let savedJobs = [];

/* NAVIGATION */
function showSection(id) {
  document.querySelectorAll(".section").forEach(sec => {
    sec.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");

  if (id === "saved") renderSaved();
}

/* RENDER JOBS */
function renderJobs(list) {
  const jobList = document.getElementById("jobList");
  jobList.innerHTML = "";

  list.forEach((job, i) => {
    jobList.innerHTML += `
      <div class="job-card">
        <h3>${job.title}</h3>
        <p>${job.company}</p>
        <p>${job.type}</p>

        <p style="color:#D4AF37;">🔥 AI Match: ${70 + i*5}%</p>
        <p style="color:gray;">📡 High Demand Role</p>

        <button class="save-btn" onclick="saveJob(${i})">
          Save Job
        </button>
      </div>
    `;
  });
}

/* FILTER */
function filterJobs() {
  const search = document.getElementById("search").value.toLowerCase();
  const filter = document.getElementById("filter").value;

  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(search) &&
    (filter === "" || job.type === filter)
  );

  renderJobs(filtered);
}

/* SAVE */
function saveJob(i) {
  savedJobs.push(jobs[i]);
  alert("Saved!");
}

/* SHOW SAVED */
function renderSaved() {
  const savedList = document.getElementById("savedList");
  savedList.innerHTML = "";

  savedJobs.forEach(job => {
    savedList.innerHTML += `
      <div class="job-card">
        <h3>${job.title}</h3>
        <p>${job.company}</p>
        <p>${job.type}</p>
      </div>
    `;
  });
}

/* RADAR TEXT */
const texts = [
  "Frontend roles booming 🚀",
  "AI jobs rising 📈",
  "Design roles trending 🎨"
];

let i = 0;
setInterval(() => {
  document.getElementById("radarText").innerText = texts[i];
  i = (i + 1) % texts.length;
}, 2000);

/* INIT */
renderJobs(jobs);