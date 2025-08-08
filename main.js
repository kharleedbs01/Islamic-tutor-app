/*for register page*/
document.addEventListener("DOMContentLoaded", function () {
  const roleSelect = document.getElementById("role");
  const studentFields = document.getElementById("studentFields");
  const teacherFields = document.getElementById("teacherFields");
  const registerForm = document.querySelector(".register-form");

  // Show/hide fields based on role
  roleSelect.addEventListener("change", function () {
    const role = roleSelect.value;

    if (role === "student") {
      studentFields.style.display = "block";
      teacherFields.style.display = "none";
    } else if (role === "teacher") {
      studentFields.style.display = "none";
      teacherFields.style.display = "block";
    } else {
      studentFields.style.display = "none";
      teacherFields.style.display = "none";
    }
  });

  // Form submission handler
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Simple field validation
    const requiredFields = registerForm.querySelectorAll("input[required], select[required]");
    let valid = true;

    requiredFields.forEach((input) => {
      if (!input.value.trim()) {
        input.style.borderColor = "red";
        valid = false;
      } else {
        input.style.borderColor = "#ccc";
      }
    });

    if (!valid) {
      alert("⚠️ Please fill in all required fields.");
      return;
    }

    // Simulate success
    alert("✅ Registration successful! Redirecting to login...");
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
  });
});


/* for login page */
document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.querySelector(".login-form");

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const role = document.getElementById("role").value;
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (!username || !password) {
      alert("Please fill in all fields.");
      return;
    }

    alert(`Welcome ${role === "teacher" ? "Teacher" : "Student"} ${username}!`);

    // Redirect based on role
    if (role === "student") {
      window.location.href = "student-dashboard.html";
    } else if (role === "teacher") {
      window.location.href = "teacher-dashboard.html"; // We'll build this later
    }
  });
});
/* for stud dashboard */
function showSection(id) {
  const sections = document.querySelectorAll('.dash-section');
  sections.forEach(section => section.style.display = 'none');
  document.getElementById(id).style.display = 'block';
}



hamburger.addEventListener('click', () => {
  sidebar.classList.toggle('open');
});

 /* for teacher dashboard */
document.querySelectorAll('.sidebar a[data-page]').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    document.getElementById('content-frame').src = this.dataset.page;
    document.querySelectorAll('.sidebar a').forEach(a => a.classList.remove('active'));
    this.classList.add('active');
  });
});

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}
/* for teacher live sessions */
