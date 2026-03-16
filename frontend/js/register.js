const registerForm = document.getElementById("registerForm");
const messageBox = document.getElementById("messageBox");

const setMessage = (text, type = "") => {
  messageBox.textContent = text;
  messageBox.className = `message ${type}`.trim();
};

registerForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const studentId = document.getElementById("studentId").value.trim();
  const department = document.getElementById("department").value.trim();
  const password = document.getElementById("password").value;

  if (!fullName || !email || !studentId || !department || password.length < 6) {
    setMessage("Please fill all fields correctly (password minimum 6 chars).", "error");
    return;
  }

  try {
    const data = await apiRequest("/auth/register", "POST", {
      fullName,
      email,
      studentId,
      department,
      password
    });

    saveSession(data.token, data.user);
    setMessage("Registration successful. Redirecting to dashboard...", "success");

    setTimeout(() => {
      window.location.href = "./dashboard.html";
    }, 700);
  } catch (error) {
    setMessage(error.message || "Registration failed.", "error");
  }
});
