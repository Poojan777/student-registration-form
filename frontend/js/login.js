const loginForm = document.getElementById("loginForm");
const messageBox = document.getElementById("messageBox");

const setMessage = (text, type = "") => {
  messageBox.textContent = text;
  messageBox.className = `message ${type}`.trim();
};

loginForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || password.length < 6) {
    setMessage("Please enter a valid email and password.", "error");
    return;
  }

  try {
    const data = await apiRequest("/auth/login", "POST", { email, password });
    saveSession(data.token, data.user);

    setMessage("Login successful. Redirecting...", "success");
    setTimeout(() => {
      window.location.href = "./dashboard.html";
    }, 600);
  } catch (error) {
    setMessage(error.message || "Login failed.", "error");
  }
});
