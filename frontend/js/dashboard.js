const welcomeTitle = document.getElementById("welcomeTitle");
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profileStudentId = document.getElementById("profileStudentId");
const profileDepartment = document.getElementById("profileDepartment");
const courseTableBody = document.getElementById("courseTableBody");
const enrollmentTableBody = document.getElementById("enrollmentTableBody");
const courseCount = document.getElementById("courseCount");
const enrollmentCount = document.getElementById("enrollmentCount");
const adminPanel = document.getElementById("adminPanel");
const courseForm = document.getElementById("courseForm");
const refreshBtn = document.getElementById("refreshBtn");
const logoutBtn = document.getElementById("logoutBtn");
const messageBox = document.getElementById("messageBox");

let courses = [];
let enrollments = [];

const showMessage = (text, type = "") => {
  messageBox.textContent = text;
  messageBox.className = `message ${type}`.trim();
};

const requireAuth = () => {
  const user = getCurrentUser();
  const token = getToken();

  if (!user || !token) {
    window.location.href = "./login.html";
    return null;
  }

  return user;
};

const renderProfile = (user) => {
  welcomeTitle.textContent = `Welcome, ${user.fullName}`;
  profileName.textContent = user.fullName;
  profileEmail.textContent = user.email;
  profileStudentId.textContent = user.studentId;
  profileDepartment.textContent = user.department;

  if (user.role === "admin") {
    adminPanel.classList.remove("hidden");
  }
};

const renderCourses = (user) => {
  if (!courses.length) {
    courseTableBody.innerHTML = '<tr><td colspan="7">No courses available.</td></tr>';
    courseCount.textContent = "0 courses";
    return;
  }

  const activeCourseIds = new Set(
    enrollments.filter((item) => item.status === "enrolled").map((item) => item.course?._id)
  );

  courseTableBody.innerHTML = courses
    .map((course) => {
      const alreadyEnrolled = activeCourseIds.has(course._id);
      const full = course.seatsRemaining <= 0;
      const disableEnroll = alreadyEnrolled || full;
      const enrollLabel = alreadyEnrolled ? "Enrolled" : full ? "Full" : "Enroll";

      let actionButtons = `
        <button class="btn btn-ghost enroll-btn" data-id="${course._id}" ${disableEnroll ? "disabled" : ""}>${enrollLabel}</button>
      `;

      if (user.role === "admin") {
        actionButtons += ` <button class="btn btn-ghost delete-course-btn" data-id="${course._id}">Delete</button>`;
      }

      return `
        <tr>
          <td>${course.code}</td>
          <td>${course.title}</td>
          <td>${course.credits}</td>
          <td>${course.instructor}</td>
          <td>${course.semester}</td>
          <td>${course.seatsRemaining}</td>
          <td>${actionButtons}</td>
        </tr>
      `;
    })
    .join("");

  courseCount.textContent = `${courses.length} courses`;
};

const renderEnrollments = () => {
  if (!enrollments.length) {
    enrollmentTableBody.innerHTML = '<tr><td colspan="5">No enrollments yet.</td></tr>';
    enrollmentCount.textContent = "0 items";
    return;
  }

  enrollmentTableBody.innerHTML = enrollments
    .map((item) => {
      const disabled = item.status !== "enrolled";
      return `
        <tr>
          <td>${item.course?.code || "-"}</td>
          <td>${item.course?.title || "-"}</td>
          <td>${item.course?.credits || "-"}</td>
          <td>${item.status}</td>
          <td>
            <button class="btn btn-ghost drop-btn" data-id="${item._id}" ${disabled ? "disabled" : ""}>Drop</button>
          </td>
        </tr>
      `;
    })
    .join("");

  enrollmentCount.textContent = `${enrollments.length} items`;
};

const fetchAll = async () => {
  const user = requireAuth();
  if (!user) return;

  try {
    const [courseData, enrollmentData] = await Promise.all([
      apiRequest("/courses", "GET"),
      apiRequest("/enrollments/my", "GET", null, true)
    ]);

    courses = courseData;
    enrollments = enrollmentData;

    renderProfile(user);
    renderCourses(user);
    renderEnrollments();
  } catch (error) {
    if (error.status === 401) {
      clearSession();
      window.location.href = "./login.html";
      return;
    }

    showMessage(error.message || "Failed to load dashboard data", "error");
  }
};

courseTableBody?.addEventListener("click", async (event) => {
  const target = event.target;

  if (target.classList.contains("enroll-btn")) {
    try {
      const courseId = target.dataset.id;
      await apiRequest("/enrollments", "POST", { courseId }, true);
      showMessage("Enrollment successful", "success");
      await fetchAll();
    } catch (error) {
      showMessage(error.message || "Could not enroll", "error");
    }
  }

  if (target.classList.contains("delete-course-btn")) {
    try {
      const courseId = target.dataset.id;
      await apiRequest(`/courses/${courseId}`, "DELETE", null, true);
      showMessage("Course deleted", "success");
      await fetchAll();
    } catch (error) {
      showMessage(error.message || "Could not delete course", "error");
    }
  }
});

enrollmentTableBody?.addEventListener("click", async (event) => {
  const target = event.target;

  if (!target.classList.contains("drop-btn")) return;

  try {
    await apiRequest(`/enrollments/${target.dataset.id}`, "DELETE", null, true);
    showMessage("Course dropped", "success");
    await fetchAll();
  } catch (error) {
    showMessage(error.message || "Could not drop course", "error");
  }
});

courseForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    code: document.getElementById("courseCode").value.trim(),
    title: document.getElementById("courseTitle").value.trim(),
    credits: Number(document.getElementById("courseCredits").value),
    instructor: document.getElementById("courseInstructor").value.trim(),
    capacity: Number(document.getElementById("courseCapacity").value),
    semester: document.getElementById("courseSemester").value.trim(),
    description: document.getElementById("courseDescription").value.trim()
  };

  if (!payload.code || !payload.title || !payload.credits || !payload.instructor || !payload.capacity || !payload.semester) {
    showMessage("Please complete all required course fields.", "error");
    return;
  }

  try {
    await apiRequest("/courses", "POST", payload, true);
    courseForm.reset();
    showMessage("Course created", "success");
    await fetchAll();
  } catch (error) {
    showMessage(error.message || "Course creation failed", "error");
  }
});

refreshBtn?.addEventListener("click", fetchAll);
logoutBtn?.addEventListener("click", () => {
  clearSession();
  window.location.href = "./login.html";
});

fetchAll();
