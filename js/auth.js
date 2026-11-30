function login(username, password) {
  const accounts = {
    admin: { password: "admin123", role: "admin" },
    staff: { password: "staff123", role: "staff" },
    student: { password: "student123", role: "student" }
  };
  const account = accounts[username];

  if (!account || password !== account.password) {
    return null;
  }

  const session = { username: username, role: account.role };
  sessionStorage.setItem("session", JSON.stringify(session));
  return session;
}

function getSession() {
  const savedSession = sessionStorage.getItem("session");
  if (!savedSession) {
    return null;
  }

  try {
    const session = JSON.parse(savedSession);
    if (session && ["admin", "staff", "student"].includes(session.role)) {
      return session;
    }
  } catch {
    // If the saved text isn't valid JSON, treat it as signed out.
  }

  return null;
}

function requireRole(role) {
  const session = getSession();
  if (!session) {
    window.location.href = "../index.html";
  } else if (session.role !== role) {
    const dashboards = {
      admin: "admin-dashboard.html",
      staff: "staff-dashboard.html",
      student: "student-dashboard.html"
    };
    window.location.href = dashboards[session.role];
  }
}

function logout() {
  sessionStorage.removeItem("session");
  window.location.href = "../index.html";
}
