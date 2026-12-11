const API_URL = "/api/students";

const form = document.getElementById("student-form");
const formTitle = document.getElementById("form-title");
const studentIdInput = document.getElementById("student-id");
const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const courseInput = document.getElementById("course");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const refreshBtn = document.getElementById("refresh-btn");
const statusMessage = document.getElementById("status-message");
const studentsTbody = document.getElementById("students-tbody");

const searchInput = document.getElementById("search-input");
const quickAddTopBtn = document.getElementById("quick-add-top-btn");
const tileAddStudent = document.getElementById("tile-add-student");
const tileViewAll = document.getElementById("tile-view-all");
const tileClearSearch = document.getElementById("tile-clear-search");
const tileRefreshData = document.getElementById("tile-refresh-data");

const kpiTotalStudents = document.getElementById("kpi-total-students");
const kpiTotalCourses = document.getElementById("kpi-total-courses");
const kpiFilteredCount = document.getElementById("kpi-filtered-count");
const kpiLatestId = document.getElementById("kpi-latest-id");
const courseChart = document.getElementById("course-chart");
const calendarMonthYear = document.getElementById("calendar-month-year");
const calendarDays = document.getElementById("calendar-days");
const navItems = Array.from(document.querySelectorAll(".nav-item"));

let allStudents = [];

function setStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.className = `status-message ${isError ? "status-error" : "status-success"}`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function scrollToSection(id, activeButton = null) {
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (activeButton) {
    navItems.forEach((btn) => btn.classList.remove("active"));
    activeButton.classList.add("active");
  }
}

function resetForm() {
  studentIdInput.value = "";
  form.reset();
  formTitle.textContent = "Add New Student";
  submitBtn.textContent = "Save Student";
  cancelBtn.classList.add("hidden");
}

function focusNewStudentForm() {
  resetForm();
  scrollToSection("form-section");
  firstNameInput.focus();
}

function startEdit(student) {
  studentIdInput.value = student.id;
  firstNameInput.value = student.firstName ?? "";
  lastNameInput.value = student.lastName ?? "";
  emailInput.value = student.email ?? "";
  phoneInput.value = student.phone ?? "";
  courseInput.value = student.course ?? "";

  formTitle.textContent = `Edit Student #${student.id}`;
  submitBtn.textContent = "Update Student";
  cancelBtn.classList.remove("hidden");
  scrollToSection("form-section");
  firstNameInput.focus();
}

function getFilteredStudents() {
  const query = (searchInput?.value ?? "").trim().toLowerCase();
  if (!query) return allStudents;

  return allStudents.filter((student) => {
    const haystack = [
      student.id,
      student.firstName,
      student.lastName,
      student.email,
      student.phone,
      student.course,
    ]
      .filter((v) => v !== null && v !== undefined)
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });
}

function updateKpis(filteredCount) {
  const uniqueCourses = new Set(
    allStudents
      .map((s) => (s.course ?? "").trim())
      .filter(Boolean)
      .map((c) => c.toLowerCase())
  );

  const maxId = allStudents.reduce((highest, s) => {
    const num = Number(s.id);
    return Number.isFinite(num) && num > highest ? num : highest;
  }, 0);

  kpiTotalStudents.textContent = String(allStudents.length);
  kpiTotalCourses.textContent = String(uniqueCourses.size);
  kpiFilteredCount.textContent = String(filteredCount);
  kpiLatestId.textContent = maxId > 0 ? `#${maxId}` : "—";
}

function renderCourseChart() {
  if (!allStudents.length) {
    courseChart.innerHTML = `<p class="empty-state">No course data yet.</p>`;
    return;
  }

  const counts = new Map();
  for (const student of allStudents) {
    const label = (student.course ?? "").trim() || "Unspecified";
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }

  const entries = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  const maxCount = Math.max(...entries.map(([, count]) => count), 1);

  courseChart.innerHTML = entries
    .slice(0, 6)
    .map(([courseName, count]) => {
      const widthPercent = Math.round((count / maxCount) * 100);
      return `
        <div class="bar-row">
          <div class="bar-meta">
            <span>${escapeHtml(courseName)}</span>
            <span>${count}</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${widthPercent}%;"></div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderCalendar() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();

  calendarMonthYear.textContent = now.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDayOfMonth; i += 1) {
    cells.push(`<span class="calendar-day" aria-hidden="true"></span>`);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const isToday = day === today ? " today" : "";
    cells.push(`<span class="calendar-day${isToday}">${day}</span>`);
  }

  calendarDays.innerHTML = cells.join("");
}

function renderStudents(students) {
  updateKpis(students.length);
  renderCourseChart();

  if (!Array.isArray(students) || students.length === 0) {
    const hasFilter = Boolean((searchInput?.value ?? "").trim());
    studentsTbody.innerHTML = `
      <tr>
        <td colspan="7" class="empty-state">
          ${
            hasFilter
              ? "No students match your search filter."
              : "No students found. Add one using the form above."
          }
        </td>
      </tr>
    `;
    return;
  }

  studentsTbody.innerHTML = students
    .map(
      (student) => `
      <tr>
        <td>${escapeHtml(student.id)}</td>
        <td>${escapeHtml(student.firstName)}</td>
        <td>${escapeHtml(student.lastName)}</td>
        <td>${escapeHtml(student.email)}</td>
        <td>${escapeHtml(student.phone)}</td>
        <td>${escapeHtml(student.course)}</td>
        <td class="actions-cell">
          <button type="button" class="btn btn-edit" data-action="edit" data-id="${escapeHtml(student.id)}">Edit</button>
          <button type="button" class="btn btn-delete" data-action="delete" data-id="${escapeHtml(student.id)}">Delete</button>
        </td>
      </tr>
    `
    )
    .join("");

  students.forEach((student) => {
    const row = studentsTbody.querySelector(`button[data-id="${student.id}"]`)?.closest("tr");
    if (!row) return;

    row.querySelector('[data-action="edit"]').addEventListener("click", () => startEdit(student));
    row.querySelector('[data-action="delete"]').addEventListener("click", () => deleteStudent(student.id));
  });
}

async function loadStudents() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch students (HTTP ${response.status})`);
    }
    const data = await response.json();
    allStudents = Array.isArray(data) ? data : [];
    renderStudents(getFilteredStudents());
  } catch (error) {
    allStudents = [];
    updateKpis(0);
    renderCourseChart();
    studentsTbody.innerHTML = `
      <tr>
        <td colspan="7" class="empty-state">Could not load students. Check that the backend is running.</td>
      </tr>
    `;
    setStatus(error.message, true);
  }
}

async function deleteStudent(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!response.ok && response.status !== 204) {
      throw new Error(`Failed to delete student #${id} (HTTP ${response.status})`);
    }
    if (String(studentIdInput.value) === String(id)) {
      resetForm();
    }
    setStatus(`Deleted student #${id}.`);
    await loadStudents();
  } catch (error) {
    setStatus(error.message, true);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    firstName: firstNameInput.value.trim(),
    lastName: lastNameInput.value.trim(),
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim(),
    course: courseInput.value.trim(),
  };

  const id = studentIdInput.value.trim();
  const isEditing = Boolean(id);
  const url = isEditing ? `${API_URL}/${id}` : API_URL;
  const method = isEditing ? "PUT" : "POST";

  try {
    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Failed to ${isEditing ? "update" : "create"} student (HTTP ${response.status})`);
    }

    resetForm();
    setStatus(isEditing ? `Updated student #${id}.` : "New student saved to database.");
    await loadStudents();
  } catch (error) {
    setStatus(error.message, true);
  }
});

cancelBtn.addEventListener("click", () => {
  resetForm();
  setStatus("Edit cancelled.");
});

refreshBtn.addEventListener("click", async () => {
  await loadStudents();
  setStatus("Student list refreshed.");
});

searchInput?.addEventListener("input", () => {
  renderStudents(getFilteredStudents());
});

quickAddTopBtn?.addEventListener("click", focusNewStudentForm);
tileAddStudent?.addEventListener("click", focusNewStudentForm);
tileViewAll?.addEventListener("click", () => scrollToSection("directory-section"));
tileClearSearch?.addEventListener("click", () => {
  if (searchInput) {
    searchInput.value = "";
  }
  renderStudents(getFilteredStudents());
  setStatus("Search filter cleared.");
});
tileRefreshData?.addEventListener("click", async () => {
  await loadStudents();
  setStatus("Synced with MySQL database.");
});

navItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    scrollToSection(btn.dataset.target, btn);
  });
});

renderCalendar();
loadStudents();