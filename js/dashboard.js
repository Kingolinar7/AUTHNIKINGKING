const portalData = {
  admin: {
    displayName: "admin",
    fullName: "Administrator access",
    eyebrow: "Administrator workspace",
    greeting: "Good day,",
    accent: "Administrator - full access",
    navigation: [
      ["overview", "Overview"],
      ["users", "User management"],
      ["classes", "Classes"],
      ["reports", "Reports"],
      ["settings", "Settings"]
    ]
  },
  staff: {
    displayName: "staff",
    fullName: "Campus staff",
    eyebrow: "Staff workspace",
    greeting: "Welcome,",
    accent: "Staff workspace",
    navigation: [
      ["workspace", "My workspace"],
      ["classes", "Classes"],
      ["attendance", "Attendance"],
      ["messages", "Messages"]
    ]
  },
  student: {
    displayName: "student",
    fullName: "Student",
    eyebrow: "Student portal",
    greeting: "Welcome back,",
    accent: "Student space",
    navigation: [
      ["dashboard", "My dashboard"],
      ["courses", "Courses"],
      ["grades", "Grades"],
      ["schedule", "Schedule"],
      ["resources", "Resources"]
    ]
  }
};

const portalViews = {
  admin: {
    overview: {
      title: "Campus at a glance",
      subtitle: "Manage your campus operations from one place.",
      html: '<div class="section-heading-row"><div></div><span class="access-badge">Administrator - full access</span></div>' +
        '<div class="stat-grid">' +
        statCard("Active students", "1,284", "+ 8.2% this term") +
        statCard("Teaching staff", "86", "All departments") +
        statCard("Active courses", "42", "Across 6 programs") +
        '</div><div class="content-grid">' +
        panel("Recent activity", "Latest updates from across your campus.", '<ul class="activity-list">' +
          activity("＋", "New student enrollment", "Admissions - Today") +
          activity("↗", "Term report is ready", "Academics - Yesterday") +
          activity("✓", "Staff directory updated", "People - Yesterday") +
          '</ul>') +
        panel("System status", "Your campus workspace is up to date.", '<div class="status-banner"><span></span> All services operational</div>') +
        '</div>'
    },
    users: {
      title: "User management",
      subtitle: "Review the accounts and access roles in your campus portal.",
      html: '<div class="panel"><div class="panel-heading"><div><h2>Portal accounts</h2><p>Demo accounts available in this local portal.</p></div>' +
        '<input class="search-input" type="search" placeholder="Search accounts" aria-label="Search accounts" data-search></div>' +
        '<div class="table-wrap"><table><thead><tr><th>Name</th><th>Username</th><th>Role</th><th>Status</th></tr></thead><tbody data-user-rows>' +
        userRow("Administrator", "admin", "Administrator") + userRow("Campus staff", "staff", "Staff") + userRow("Student", "student", "Student") +
        '</tbody></table></div></div>'
    },
    classes: {
      title: "Classes",
      subtitle: "An overview of courses currently running on campus.",
      html: '<div class="course-grid">' +
        courseCard("Web Development", "BSIT - 3A", "24 students", "View class details") +
        courseCard("Database Systems", "BSIT - 3B", "31 students", "View class details") +
        courseCard("Information Security", "BSIT - 4A", "28 students", "View class details") +
        '</div>'
    },
    reports: {
      title: "Campus reports",
      subtitle: "Key academic and operational updates for this term.",
      html: '<div class="stat-grid">' + statCard("Enrollment", "1,284", "Current term") +
        statCard("Attendance rate", "94%", "Across all classes") + statCard("Course completion", "87%", "Current term") +
        '</div><div class="panel"><h2>Term summary</h2><p class="muted-copy">Campus activity is on track. Enrollment is up this term and attendance remains strong across departments.</p>' +
        '<button class="button button-outline" data-action="details" data-title="Term summary" data-description="The term summary is ready to review. Enrollment is up 8.2%, with a 94% attendance rate across all classes.">View report details</button></div>'
    },
    settings: {
      title: "Settings",
      subtitle: "Manage your local portal preferences.",
      html: '<form class="panel settings-form" data-demo-form><label class="form-check"><input type="checkbox" checked> Email me when a new student is enrolled</label>' +
        '<label class="form-check"><input type="checkbox" checked> Show system status on the overview</label>' +
        '<button class="button button-primary" type="submit">Save preferences</button><p class="form-feedback" data-feedback role="status"></p></form>'
    }
  },
  staff: {
    workspace: {
      title: "Your day in focus",
      subtitle: "Keep track of classes, student support, and the work ahead.",
      html: '<div class="stat-grid">' + statCard("Classes today", "3", "Next session at 10:00") +
        statCard("Students to support", "12", "Across your classes") + statCard("Items to review", "8", "Assignments & attendance") +
        '</div><div class="content-grid staff-content-grid">' +
        panel("Priority tasks", "A few things to take care of today.", '<div class="task-list">' +
          taskItem("Review assignment submissions", "Web Development - 6 pending", "To review") +
          taskItem("Confirm class attendance", "Database Systems - Today", "Due today") +
          taskItem("Reply to student messages", "Student support - 2 new", "New") +
          '</div>') +
        panel("Today's schedule", "Upcoming campus sessions.", '<ul class="schedule-list">' +
          scheduleItem("10:00", "Database Systems", "Room 204 - Lecture") +
          scheduleItem("12:00", "Student consultation", "Faculty office") +
          scheduleItem("15:00", "Web Development", "Lab 3 - Practical") +
          '</ul>') +
        '</div>'
    },
    classes: {
      title: "Your classes",
      subtitle: "Quick access to the courses you support.",
      html: '<div class="course-grid">' +
        courseCard("Database Systems", "Today, 10:00 - Room 204", "31 students", "Open class") +
        courseCard("Web Development", "Today, 15:00 - Lab 3", "24 students", "Open class") +
        courseCard("Information Security", "Friday - Room 108", "28 students", "Open class") +
        '</div>'
    },
    attendance: {
      title: "Attendance",
      subtitle: "Mark today's attendance for Database Systems.",
      html: '<div class="panel"><div class="panel-heading"><div><h2>Database Systems - BSIT 3B</h2><p>Today, 10:00 - Room 204</p></div><span class="access-badge">31 enrolled</span></div>' +
        '<div class="attendance-list">' + attendanceRow("Alex Morgan", "2024-001") + attendanceRow("Jamie Rivera", "2024-002") + attendanceRow("Taylor Lee", "2024-003") + '</div>' +
        '<button class="button button-primary" data-action="save-attendance">Save attendance</button><p class="form-feedback" data-attendance-feedback role="status"></p></div>'
    },
    messages: {
      title: "Messages",
      subtitle: "Respond to student questions and requests.",
      html: '<div class="message-list">' +
        messageCard("Jordan M.", "Web Development", "Could you clarify the requirements for the portfolio website?", "Today, 9:14 AM") +
        messageCard("Casey R.", "Database Systems", "I have a question about the case study deadline.", "Yesterday") +
        '</div>'
    }
  },
  student: {
    dashboard: {
      title: "Your learning snapshot",
      subtitle: "Make today count.",
      html: '<div class="student-hero"><p class="eyebrow">Your learning snapshot</p><h2>Make today count.</h2><p>You\'re making great progress this term. Here\'s what\'s happening in your classes.</p></div>' +
        '<div class="stat-grid">' + statCard("Enrolled courses", "7", "Across your program") +
        statCard("Current GPA", "3.8", "Excellent progress") + statCard("Assignments due", "4", "Keep up the momentum") +
        '</div><div class="content-grid student-content-grid">' +
        panel("Your courses", "Pick up where you left off.", '<div class="student-course-list">' +
          studentCourse("W", "Web Development", "Mon & Wed - Lab 3", "78%") +
          studentCourse("D", "Database Systems", "Tue & Thu - Room 204", "55%") +
          studentCourse("I", "Information Security", "Friday - Room 108", "86%") +
          '</div>') +
        panel("Coming up", "Don't miss these upcoming deadlines.", '<ul class="deadline-list">' +
          deadlineItem("Portfolio Website", "Web Development", "Dec 4") +
          deadlineItem("Database Case Study", "Database Systems", "Dec 8") +
          '</ul>') +
        '</div>'
    },
    courses: {
      title: "My courses",
      subtitle: "Course materials and progress for this term.",
      html: '<div class="course-grid">' +
        courseCard("Web Development", "Portfolio Website - Due Dec 4", "78% complete", "View course details") +
        courseCard("Database Systems", "Database Case Study - Due Dec 8", "55% complete", "View course details") +
        courseCard("Information Security", "Course notes and reference materials", "86% complete", "View course details") +
        '</div>'
    },
    grades: {
      title: "Grades",
      subtitle: "Your current academic progress.",
      html: '<div class="stat-grid">' + statCard("Current GPA", "3.8", "Excellent progress") +
        statCard("Courses graded", "5 of 7", "This term") + statCard("Credits earned", "42", "In your program") +
        '</div><div class="panel"><h2>Recent grades</h2><div class="grade-list">' +
        gradeRow("Web Development", "Portfolio checkpoint", "A") + gradeRow("Database Systems", "SQL assessment", "A-") +
        gradeRow("Information Security", "Security principles quiz", "B+") + '</div></div>'
    },
    schedule: {
      title: "My schedule",
      subtitle: "Upcoming classes and important deadlines.",
      html: '<div class="panel"><h2>This week</h2><ul class="schedule-list">' +
        scheduleItem("Mon, 10:00", "Web Development", "Lab 3 - Practical") +
        scheduleItem("Tue, 13:00", "Database Systems", "Room 204 - Lecture") +
        scheduleItem("Wed, 10:00", "Web Development", "Lab 3 - Workshop") +
        scheduleItem("Fri, 09:00", "Information Security", "Room 108 - Seminar") +
        '</ul></div>'
    },
    resources: {
      title: "Learning resources",
      subtitle: "Course materials and upcoming work.",
      html: '<div class="panel resources-panel">' +
        resourceRow("Web Development", "Portfolio Website - Due Dec 4", "Ask your instructor for the latest course files and learning materials.") +
        resourceRow("Database Systems", "Database Case Study - Due Dec 8", "Ask your instructor for the latest course files and learning materials.") +
        resourceRow("Information Security", "Course notes and reference materials", "Ask your instructor for the latest course files and learning materials.") +
        '</div>'
    }
  }
};

function initDashboard() {
  const role = document.body.dataset.role;
  const session = getSession();
  requireRole(role);
  if (!session || session.role !== role) {
    return;
  }

  const config = portalData[role];
  if (!config) {
    window.location.href = "../index.html";
    return;
  }

  document.getElementById("sidebar-username").textContent = session.username === role ? config.fullName : session.username;
  document.getElementById("welcome-heading").innerHTML = config.greeting + " <span>" + escapeHtml(session.username) + "</span>";
  document.getElementById("role-eyebrow").textContent = config.eyebrow;

  const nav = document.getElementById("side-nav");
  nav.innerHTML = config.navigation.map(function (item, index) {
    return '<a class="nav-link' + (index === 0 ? " is-active" : "") + '" href="#' + item[0] + '" data-view="' + item[0] + '">' +
      '<span class="nav-dot"></span>' + item[1] + '</a>';
  }).join("");

  const content = document.getElementById("dashboard-content");
  const initialView = config.navigation[0][0];
  renderPortalView(role, initialView);

  nav.addEventListener("click", function (event) {
    const link = event.target.closest("[data-view]");
    if (!link) return;
    event.preventDefault();
    nav.querySelectorAll(".nav-link").forEach(function (item) {
      item.classList.toggle("is-active", item === link);
    });
    renderPortalView(role, link.dataset.view);
  });

  content.addEventListener("click", function (event) {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;

    if (action === "details") {
      document.getElementById("dialog-title").textContent = button.dataset.title || "Details";
      document.getElementById("dialog-description").textContent = button.dataset.description || "More information will be available here.";
      document.getElementById("detail-dialog").showModal();
    } else if (action === "save-attendance") {
      const checked = content.querySelectorAll("[data-attendance]:checked").length;
      content.querySelector("[data-attendance-feedback]").textContent = "Attendance saved for " + checked + " student" + (checked === 1 ? "" : "s") + ".";
    } else if (action === "mark-done") {
      button.textContent = "Done";
      button.disabled = true;
      button.closest(".task-item").classList.add("is-complete");
    } else if (action === "reply") {
      document.getElementById("dialog-title").textContent = "Reply to " + button.dataset.student;
      document.getElementById("dialog-description").textContent = "This demo portal does not send messages, but the reply action is ready to connect to a messaging service.";
      document.getElementById("detail-dialog").showModal();
    }
  });

  content.addEventListener("input", function (event) {
    if (!event.target.matches("[data-search]")) return;
    const query = event.target.value.toLowerCase();
    content.querySelectorAll("[data-user-row]").forEach(function (row) {
      row.hidden = !row.textContent.toLowerCase().includes(query);
    });
  });

  content.addEventListener("change", function (event) {
    if (!event.target.matches("[data-attendance]")) return;
    event.target.nextElementSibling.textContent = event.target.checked ? "Present" : "Absent";
  });

  content.addEventListener("submit", function (event) {
    if (!event.target.matches("[data-demo-form]")) return;
    event.preventDefault();
    event.target.querySelector("[data-feedback]").textContent = "Your preferences have been saved for this demo.";
  });

  document.querySelectorAll('[data-action="logout"]').forEach(function (button) {
    button.addEventListener("click", logout);
  });

  document.querySelectorAll('[data-action="close-dialog"]').forEach(function (button) {
    button.addEventListener("click", function () {
      document.getElementById("detail-dialog").close();
    });
  });
}

function renderPortalView(role, viewName) {
  const view = portalViews[role][viewName];
  if (!view) return;
  const heading = role === "student" && viewName === "dashboard" ? "" :
    '<div class="view-heading"><h2>' + view.title + '</h2><p>' + view.subtitle + '</p></div>';
  document.getElementById("dashboard-content").innerHTML =
    heading + view.html;
}

function statCard(label, value, note) {
  return '<article class="stat-card"><p>' + label + '</p><strong>' + value + '</strong><span>' + note + '</span></article>';
}

function panel(title, subtitle, content) {
  return '<article class="panel"><div class="panel-heading"><div><h2>' + title + '</h2><p>' + subtitle + '</p></div></div>' + content + '</article>';
}

function activity(icon, title, meta) {
  return '<li><span class="activity-icon">' + icon + '</span><div><strong>' + title + '</strong><small>' + meta + '</small></div></li>';
}

function taskItem(title, detail, status) {
  return '<div class="task-item"><div><strong>' + title + '</strong><small>' + detail + '</small></div>' +
    '<button class="task-action" type="button" data-action="mark-done">' + status + '</button></div>';
}

function scheduleItem(time, title, location) {
  return '<li><time>' + time + '</time><div><strong>' + title + '</strong><small>' + location + '</small></div></li>';
}

function courseCard(title, detail, meta, buttonText) {
  return '<article class="panel course-card"><span class="course-icon">' + escapeHtml(title.charAt(0)) + '</span><h2>' + title + '</h2>' +
    '<p>' + detail + '</p><span class="course-meta">' + meta + '</span>' +
    '<button class="button button-outline" type="button" data-action="details" data-title="' + title + '" data-description="' + detail + ' - ' + meta + '."> ' + buttonText + '</button></article>';
}

function studentCourse(initial, title, detail, progress) {
  return '<div class="student-course"><span class="course-icon">' + initial + '</span><div class="student-course-name"><strong>' + title + '</strong><small>' + detail + '</small></div>' +
    '<span class="progress-track"><span style="width:' + progress + '"></span></span></div>';
}

function deadlineItem(title, course, date) {
  return '<li><div><strong>' + title + '</strong><small>' + course + '</small></div><span class="deadline-date">' + date + '</span></li>';
}

function userRow(name, username, role) {
  return '<tr data-user-row><td>' + name + '</td><td>' + username + '</td><td>' + role + '</td><td><span class="table-status">Active</span></td></tr>';
}

function attendanceRow(name, studentId) {
  return '<label class="attendance-row"><span><strong>' + name + '</strong><small>' + studentId + '</small></span><span class="attendance-toggle"><input type="checkbox" data-attendance checked><span>Present</span></span></label>';
}

function messageCard(name, course, message, time) {
  return '<article class="panel message-card"><div class="panel-heading"><div><h2>' + name + '</h2><p>' + course + ' - ' + time + '</p></div><span class="unread-dot" aria-label="Unread"></span></div>' +
    '<p class="muted-copy">' + message + '</p><button class="button button-outline" type="button" data-action="reply" data-student="' + name + '">Reply</button></article>';
}

function gradeRow(course, assignment, grade) {
  return '<div class="grade-row"><div><strong>' + course + '</strong><small>' + assignment + '</small></div><span class="grade-value">' + grade + '</span></div>';
}

function resourceRow(title, detail, description) {
  return '<article class="resource-row"><div><h3>' + title + '</h3><p class="resource-meta">' + detail + '</p><p>' + description + '</p></div>' +
    '<button class="button button-outline" type="button" data-action="details" data-title="' + title + '" data-description="' + description + '">View details</button></article>';
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[character];
  });
}
