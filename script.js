// Recruitment Portal for TPO Cell
// Clean version - ready for new student, job and application data

function initDemoData() {
  if (!localStorage.getItem('pps_init')) {
    const users = {
      admins: [
        {
          email: 'admin@college.com',
          password: 'admin123',
          name: 'TPO Admin'
        }
      ],
      companies: [
        {
          email: 'hr@company.com',
          password: 'company123',
          name: 'ACME Corp'
        }
      ],
      students: []
    };

    const jobs = [];
    const applications = [];

    localStorage.setItem('pps_users', JSON.stringify(users));
    localStorage.setItem('pps_jobs', JSON.stringify(jobs));
    localStorage.setItem('pps_apps', JSON.stringify(applications));
    localStorage.setItem('pps_init', '1');
  }
}

// Read data
function readUsers() {
  return JSON.parse(localStorage.getItem('pps_users') || '{}');
}

function readJobs() {
  return JSON.parse(localStorage.getItem('pps_jobs') || '[]');
}

function readApps() {
  return JSON.parse(localStorage.getItem('pps_apps') || '[]');
}

// Write data
function writeUsers(users) {
  localStorage.setItem('pps_users', JSON.stringify(users));
}

function writeJobs(jobs) {
  localStorage.setItem('pps_jobs', JSON.stringify(jobs));
}

function writeApps(apps) {
  localStorage.setItem('pps_apps', JSON.stringify(apps));
}

// Student login
function loginStudent(email, password) {
  const users = readUsers();

  if (!users.students) {
    users.students = [];
  }

  const student = users.students.find(
    s => s.email === email && s.password === password
  );

  if (student) {
    localStorage.setItem(
      'pps_current',
      JSON.stringify({ type: 'student', email: email })
    );
    return true;
  }

  return false;
}

// Company login
function loginCompany(email, password) {
  const users = readUsers();

  const company = users.companies.find(
    c => c.email === email && c.password === password
  );

  if (company) {
    localStorage.setItem(
      'pps_current',
      JSON.stringify({ type: 'company', email: email })
    );
    return true;
  }

  return false;
}

// Admin login
function loginAdmin(email, password) {
  const users = readUsers();

  const admin = users.admins.find(
    a => a.email === email && a.password === password
  );

  if (admin) {
    localStorage.setItem(
      'pps_current',
      JSON.stringify({ type: 'admin', email: email })
    );
    return true;
  }

  return false;
}

// Logout
function logout() {
  localStorage.removeItem('pps_current');
  location.href = 'index.html';
}

// Current logged in user
function getCurrent() {
  return JSON.parse(localStorage.getItem('pps_current') || 'null');
}

// Student registration
function registerStudent(name, email, password, branch, cgpa) {
  const users = readUsers();

  if (!users.students) {
    users.students = [];
  }

  const existingStudent = users.students.find(s => s.email === email);

  if (existingStudent) {
    return {
      ok: false,
      msg: 'This email is already registered.'
    };
  }

  users.students.push({
    name: name,
    email: email,
    password: password,
    branch: branch,
    cgpa: cgpa
  });

  writeUsers(users);

  return {
    ok: true
  };
}

// Company job posting
function addJob(title, company, location, criteria) {
  const jobs = readJobs();

  const id = 'job' + Date.now();

  jobs.push({
    id: id,
    title: title,
    company: company,
    location: location,
    criteria: criteria
  });

  writeJobs(jobs);

  return id;
}

// Student job application
function applyJob(jobId, studentEmail) {
  const apps = readApps();

  const alreadyApplied = apps.find(
    a => a.jobId === jobId && a.studentEmail === studentEmail
  );

  if (alreadyApplied) {
    return {
      ok: false,
      msg: 'You have already applied for this job.'
    };
  }

  const id = 'app' + Date.now();

  apps.push({
    id: id,
    jobId: jobId,
    studentEmail: studentEmail,
    status: 'Applied'
  });

  writeApps(apps);

  return {
    ok: true
  };
}

// Render jobs on jobs page
function renderJobsList(containerId) {
  const container = document.getElementById(containerId);
  const jobs = readJobs();

  if (!container) {
    return;
  }

  const params = new URLSearchParams(location.search);
  const selectedJobId = params.get('job');

  if (jobs.length === 0) {
    container.innerHTML = `
      <div class="card">
        <h3>No Job Openings Available</h3>
        <p class="small">
          Currently no job openings are posted. Recruiters can login and post new opportunities.
        </p>
      </div>
    `;
  } else {
    container.innerHTML = jobs.map(j => {
      const isSelected = j.id === selectedJobId;

      return `
        <div class="card job-card">
          <div class="header-row">
            <div>
              <h3>${j.title}</h3>
              <div class="small">Company: ${j.company}</div>
            </div>
            <div class="topbar">${j.location}</div>
          </div>

          <p class="small">
            <strong>Eligibility:</strong> ${j.criteria}
          </p>

          <div style="margin-top: 12px;">
            <a class="btn" href="jobs.html?job=${j.id}">View Details / Apply</a>
          </div>

          ${
            isSelected
            ? `
              <div class="job-detail-box">
                <span class="badge">Job Details</span>
                <h3>${j.title}</h3>
                <p><strong>Company:</strong> ${j.company}</p>
                <p><strong>Location:</strong> ${j.location}</p>
                <p><strong>Eligibility Criteria:</strong> ${j.criteria}</p>

                ${getApplyButton(j.id)}
              </div>
            `
            : ''
          }
        </div>
      `;
    }).join('');
  }
}

// Apply button section inside selected job card
function getApplyButton(jobId) {
  const cur = getCurrent();

  if (!cur || cur.type !== 'student') {
    return `
      <div class="small">
        Please login as a student to apply.
        <a class="text-link" href="student-login.html">Login Here</a>
      </div>
    `;
  }

  return `
    <button class="btn" onclick="applySelectedJob('${jobId}')">
      Apply for this Job
    </button>
  `;
}

// Apply selected job
function applySelectedJob(jobId) {
  const cur = getCurrent();

  if (!cur || cur.type !== 'student') {
    alert("Please login as a student first.");
    location.href = "student-login.html";
    return;
  }

  const res = applyJob(jobId, cur.email);

  if (!res.ok) {
    alert(res.msg);
    return;
  }

  alert("Application submitted successfully.");
  location.href = "student-dashboard.html";
}

function pageInit() {
  initDemoData();
}

pageInit();