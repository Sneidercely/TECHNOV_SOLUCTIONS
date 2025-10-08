// Hardcoded demo users
const users = [
  { username: "admin@example.com", password: "1234", role: "admin" },
  { username: "user@example.com", password: "asdf", role: "user" }
];
// Handle login form
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
      // Save login state
      localStorage.setItem("loggedInUser", JSON.stringify(user));

      // Redirect to homepage
      window.location.href = "index.html";
    } else {
      document.getElementById("error-msg").classList.remove("d-none");
    }
  });
}

// Logout function
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
}

// Protect pages
if (!window.location.pathname.includes("login.html")) {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedInUser) {
    window.location.href = "login.html";
  } else {
    // Show admin control panel if user's lore is admin
    const adminPanelLink = document.getElementById("adminPanelLink");
    if (adminPanelLink && loggedInUser.role === "admin") {
      adminPanelLink.style.display = "block";
    }
    // Protect Adming pages
    const adminPages = ["bill.html", "service.html", "reports.html"];
    const currentPage = window.location.pathname.split("/").pop();

    if (adminPages.includes(currentPage) && loggedInUser.role !== "admin") {
      window.location.href = "index.html";
    }
  }
}
