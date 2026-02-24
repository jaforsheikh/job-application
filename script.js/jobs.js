// Machine helper
function get(id) {
  return document.getElementById(id);
}

// setup job section
function setupJob(key) {
  const interviewBtn = get("interview_" + key);
  const rejectedBtn = get("rejected_" + key);
  const deleteBtn = get("deleted_" + key);
  const statusBtn = get("status_" + key);
  const card = get("job_card_" + key);

  if (!interviewBtn || !rejectedBtn || !deleteBtn || !statusBtn || !card)
    return;

  interviewBtn.onclick = function () {
    statusBtn.textContent = "Interview";
    updateCounts();
  };

  rejectedBtn.onclick = function () {
    statusBtn.textContent = "Rejected";
    updateCounts();
  };

  deleteBtn.onclick = function () {
    card.remove();
    updateCounts();
    filterJobs(activeTab);
  };
}

// counts update section
function updateCounts() {
  const allCards = document.querySelectorAll("[id^='job_card_']");
  const total = allCards.length;

  let interview = 0;
  let rejected = 0;

  allCards.forEach((card) => {
    const statusBtn = card.querySelector("button[id^='status_']");
    if (!statusBtn) return;

    if (statusBtn.textContent === "Interview") interview++;
    if (statusBtn.textContent === "Rejected") rejected++;
  });

  get("jobNumber").textContent = total;
  get("jobInterview").textContent = interview;
  get("jobRejected").textContent = rejected;

  // total=0
  if (total === 0) {
    get("emptySection").classList.remove("hidden");
  } else {
    get("emptySection").classList.add("hidden");
  }
}

let activeTab = "all";

// filter type
function filterJobs(type) {
  activeTab = type;

  const allCards = document.querySelectorAll("[id^='job_card_']");
  let visibleCount = 0;

  allCards.forEach((card) => {
    const statusBtn = card.querySelector("button[id^='status_']");
    if (!statusBtn) return;

    const status = statusBtn.textContent;

    if (type === "all") {
      card.style.display = "block";
      visibleCount++;
    } else if (type === "interview") {
      if (status === "Interview") {
        card.style.display = "block";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    } else if (type === "rejected") {
      if (status === "Rejected") {
        card.style.display = "block";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    }
  });

  // Empty section show
  if (visibleCount === 0) {
    get("emptySection").classList.remove("hidden");
  } else {
    get("emptySection").classList.add("hidden");
  }
}

// tab buttons section
document.querySelectorAll("[data-tab]").forEach((btn) => {
  btn.addEventListener("click", function () {
    const type = this.getAttribute("data-tab");
    filterJobs(type);
  });
});

// setup all 8 jobs section
setupJob("one");
setupJob("two");
setupJob("three");
setupJob("four");
setupJob("five");
setupJob("six");
setupJob("seven");
setupJob("eight");

// load section
updateCounts();
filterJobs("all");
