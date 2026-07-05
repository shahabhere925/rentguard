<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>RentGuard — Project Documentation</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:        #0f1117;
      --surface:   #1a1d27;
      --border:    #2a2d3e;
      --accent:    #4f8ef7;
      --accent-dim:#1e3a6e;
      --text:      #e2e6f0;
      --muted:     #7a8099;
      --success:   #34c77b;
      --warning:   #f5a623;
      --code-bg:   #111420;
      --font-mono: 'Courier New', Courier, monospace;
      --font-sans: 'Segoe UI', system-ui, -apple-system, sans-serif;
    }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: var(--font-sans);
      font-size: 15px;
      line-height: 1.7;
      padding: 0 16px 80px;
    }

    /* ── HEADER ── */
    header {
      max-width: 860px;
      margin: 0 auto;
      padding: 60px 0 40px;
      border-bottom: 1px solid var(--border);
    }

    .project-label {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 12px;
    }

    header h1 {
      font-size: 42px;
      font-weight: 700;
      letter-spacing: -1px;
      color: #fff;
      line-height: 1.1;
    }

    header p {
      margin-top: 14px;
      color: var(--muted);
      font-size: 16px;
      max-width: 520px;
    }

    .badges {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 24px;
    }

    .badge {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 4px 12px;
      border-radius: 4px;
      border: 1px solid var(--border);
      color: var(--muted);
    }

    .badge.blue  { border-color: var(--accent); color: var(--accent); }
    .badge.green { border-color: var(--success); color: var(--success); }

    /* ── LAYOUT ── */
    .container {
      max-width: 860px;
      margin: 0 auto;
    }

    /* ── SECTION ── */
    section {
      padding: 48px 0 0;
    }

    .section-label {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 16px;
    }

    section h2 {
      font-size: 22px;
      font-weight: 600;
      color: #fff;
      margin-bottom: 20px;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--border);
    }

    section p {
      color: var(--muted);
      margin-bottom: 16px;
    }

    /* ── TECH STACK GRID ── */
    .tech-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 12px;
      margin-top: 8px;
    }

    .tech-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 16px 20px;
    }

    .tech-card .role {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--muted);
      margin-bottom: 6px;
    }

    .tech-card .name {
      font-size: 14px;
      font-weight: 600;
      color: var(--text);
    }

    /* ── FEATURES ── */
    .feature-group {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 24px;
      margin-bottom: 12px;
    }

    .feature-group h3 {
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 14px;
    }

    .feature-list {
      list-style: none;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 8px;
    }

    .feature-list li {
      font-size: 13px;
      color: var(--text);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .feature-list li::before {
      content: '';
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: var(--accent);
      flex-shrink: 0;
    }

    /* ── TABLE ── */
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
      margin-top: 8px;
    }

    thead tr {
      background: var(--surface);
    }

    th {
      text-align: left;
      padding: 10px 16px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--muted);
      border-bottom: 1px solid var(--border);
    }

    td {
      padding: 10px 16px;
      border-bottom: 1px solid var(--border);
      color: var(--text);
    }

    td code {
      background: var(--code-bg);
      border: 1px solid var(--border);
      padding: 2px 8px;
      border-radius: 4px;
      font-family: var(--font-mono);
      font-size: 12px;
      color: var(--accent);
    }

    tbody tr:last-child td { border-bottom: none; }

    /* ── CODE BLOCK ── */
    .code-block {
      background: var(--code-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      overflow: hidden;
      margin: 16px 0;
    }

    .code-header {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 8px 16px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--muted);
    }

    .code-block pre {
      padding: 20px;
      font-family: var(--font-mono);
      font-size: 12.5px;
      line-height: 1.7;
      color: #c9d1d9;
      overflow-x: auto;
      white-space: pre;
    }

    /* ── CREDENTIALS ── */
    .credentials {
      background: var(--surface);
      border: 1px solid var(--accent-dim);
      border-left: 3px solid var(--accent);
      border-radius: 8px;
      padding: 20px 24px;
      margin-top: 8px;
    }

    .credentials p {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 12px;
    }

    .cred-row {
      display: flex;
      gap: 32px;
      flex-wrap: wrap;
    }

    .cred-item label {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--muted);
      display: block;
      margin-bottom: 4px;
    }

    .cred-item span {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--text);
    }

    /* ── FILE TREE ── */
    .tree {
      font-family: var(--font-mono);
      font-size: 12.5px;
      line-height: 1.8;
      color: #c9d1d9;
    }

    .tree .dir  { color: var(--accent); }
    .tree .file { color: var(--muted); }

    /* ── FLOW ── */
    .flow {
      display: flex;
      align-items: center;
      gap: 0;
      flex-wrap: wrap;
      margin: 16px 0;
    }

    .flow-step {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 8px 16px;
      font-size: 12px;
      font-weight: 600;
      color: var(--text);
    }

    .flow-arrow {
      color: var(--accent);
      font-size: 16px;
      padding: 0 8px;
    }

    /* ── FOOTER ── */
    footer {
      max-width: 860px;
      margin: 60px auto 0;
      padding-top: 24px;
      border-top: 1px solid var(--border);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
    }

    footer p {
      font-size: 12px;
      color: var(--muted);
    }

    footer span {
      font-size: 12px;
      color: var(--muted);
    }
  </style>
</head>
<body>

  <!-- HEADER -->
  <header>
    <div class="project-label">Project Documentation</div>
    <h1>RentGuard</h1>
    <p>A full-stack property rental management platform built with React, PHP, and MySQL.</p>
    <div class="badges">
      <span class="badge blue">React</span>
      <span class="badge blue">PHP</span>
      <span class="badge blue">MySQL</span>
      <span class="badge blue">Axios</span>
      <span class="badge green">CRUD Complete</span>
    </div>
  </header>

  <div class="container">

    <!-- TECH STACK -->
    <section>
      <div class="section-label">Stack</div>
      <h2>Tech Stack</h2>
      <div class="tech-grid">
        <div class="tech-card">
          <div class="role">Frontend</div>
          <div class="name">React.js</div>
        </div>
        <div class="tech-card">
          <div class="role">Styling</div>
          <div class="name">Bootstrap 5</div>
        </div>
        <div class="tech-card">
          <div class="role">Forms</div>
          <div class="name">React Hook Form + Zod</div>
        </div>
        <div class="tech-card">
          <div class="role">HTTP Client</div>
          <div class="name">Axios</div>
        </div>
        <div class="tech-card">
          <div class="role">Backend</div>
          <div class="name">PHP</div>
        </div>
        <div class="tech-card">
          <div class="role">Database</div>
          <div class="name">MySQL via XAMPP</div>
        </div>
      </div>
    </section>

    <!-- FEATURES -->
    <section>
      <div class="section-label">Functionality</div>
      <h2>Features</h2>

      <div class="feature-group">
        <h3>Admin Panel</h3>
        <ul class="feature-list">
          <li>Dashboard with live stats</li>
          <li>User Management (CRUD)</li>
          <li>Property Management (CRUD)</li>
          <li>Rental Agreements</li>
          <li>Complaints Management</li>
          <li>Announcements (CRUD)</li>
          <li>Registration Requests</li>
          <li>Approve / Reject Users</li>
        </ul>
      </div>

      <div class="feature-group">
        <h3>User Interface</h3>
        <ul class="feature-list">
          <li>Login & Register</li>
          <li>Browse Properties</li>
          <li>Filter by city, type, price</li>
          <li>View Announcements</li>
        </ul>
      </div>
    </section>

    <!-- REQUEST FLOW -->
    <section>
      <div class="section-label">Architecture</div>
      <h2>Request Flow</h2>
      <div class="flow">
        <div class="flow-step">React Form</div>
        <div class="flow-arrow">&#8594;</div>
        <div class="flow-step">Axios</div>
        <div class="flow-arrow">&#8594;</div>
        <div class="flow-step">PHP</div>
        <div class="flow-arrow">&#8594;</div>
        <div class="flow-step">MySQL</div>
        <div class="flow-arrow">&#8594;</div>
        <div class="flow-step">JSON Response</div>
        <div class="flow-arrow">&#8594;</div>
        <div class="flow-step">React State</div>
      </div>
    </section>

    <!-- DATABASE TABLES -->
    <section>
      <div class="section-label">Database</div>
      <h2>Database Tables</h2>
      <table>
        <thead>
          <tr>
            <th>Table</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>users</code></td>
            <td>Stores all registered users including admins, tenants, and landlords</td>
          </tr>
          <tr>
            <td><code>properties</code></td>
            <td>Stores all property listings with city, type, rent, and status</td>
          </tr>
          <tr>
            <td><code>announcements</code></td>
            <td>Stores platform-wide announcements with priority and audience</td>
          </tr>
          <tr>
            <td><code>agreements</code></td>
            <td>Stores rental agreements between tenants and landlords</td>
          </tr>
        </tbody>
      </table>
    </section>

    <!-- SETUP -->
    <section>
      <div class="section-label">Getting Started</div>
      <h2>Setup & Installation</h2>

      <p>Prerequisites: XAMPP, Node.js, npm</p>

      <div class="code-block">
        <div class="code-header">Backend — Create Database</div>
        <pre>
CREATE DATABASE rentguard;

USE rentguard;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  cnic VARCHAR(15) NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL,
  phone VARCHAR(15),
  email VARCHAR(100),
  status VARCHAR(20) DEFAULT 'Unverified',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE properties (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50),
  city VARCHAR(100),
  address VARCHAR(255),
  rent INT,
  landlord VARCHAR(100),
  status VARCHAR(50),
  img VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE announcements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  audience VARCHAR(50),
  priority VARCHAR(20),
  publishDate DATE,
  expiryDate DATE,
  body TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE agreements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tenant VARCHAR(100) NOT NULL,
  landlord VARCHAR(100) NOT NULL,
  property VARCHAR(100) NOT NULL,
  rent INT NOT NULL,
  startDate DATE,
  endDate DATE,
  status VARCHAR(50),
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);</pre>
      </div>

      <div class="code-block">
        <div class="code-header">Frontend — Install & Run</div>
        <pre>
npm install
npm run dev</pre>
      </div>
    </section>

    <!-- DEFAULT LOGIN -->
    <section>
      <div class="section-label">Access</div>
      <h2>Default Admin Credentials</h2>
      <div class="credentials">
        <p>Admin Login</p>
        <div class="cred-row">
          <div class="cred-item">
            <label>CNIC</label>
            <span>1234567891234</span>
          </div>
          <div class="cred-item">
            <label>Password</label>
            <span>password</span>
          </div>
          <div class="cred-item">
            <label>Role</label>
            <span>Admin</span>
          </div>
        </div>
      </div>
    </section>

    <!-- FILE STRUCTURE -->
    <section>
      <div class="section-label">Structure</div>
      <h2>Project Structure</h2>
      <div class="code-block">
        <div class="code-header">Directory Layout</div>
        <pre class="tree">
<span class="dir">rentguard/</span>
├── <span class="dir">src/</span>
│   ├── <span class="dir">Components/</span>
│   │   ├── <span class="dir">Admin/</span>
│   │   │   ├── <span class="file">Dashboard.jsx</span>
│   │   │   ├── <span class="file">Users.jsx</span>
│   │   │   ├── <span class="file">UsersContext.jsx</span>
│   │   │   ├── <span class="file">Properties.jsx</span>
│   │   │   ├── <span class="file">PropertiesContext.jsx</span>
│   │   │   ├── <span class="file">Announcements.jsx</span>
│   │   │   ├── <span class="file">AnnouncementsContext.jsx</span>
│   │   │   ├── <span class="file">Complaints.jsx</span>
│   │   │   ├── <span class="file">RentalAgreements.jsx</span>
│   │   │   └── <span class="file">Requests.jsx</span>
│   │   └── <span class="dir">Userinterface/</span>
│   │       ├── <span class="file">Login.jsx</span>
│   │       ├── <span class="file">Register.jsx</span>
│   │       ├── <span class="file">Properties.jsx</span>
│   │       └── <span class="file">serviceApi.js</span>
│   └── <span class="file">App.jsx</span>
│
└── <span class="dir">Rentguard_backend/</span>
    ├── <span class="file">connection.php</span>
    ├── <span class="file">login.php</span>
    ├── <span class="file">register.php</span>
    ├── <span class="file">users.php</span>
    ├── <span class="file">update_user.php</span>
    ├── <span class="file">delete_user.php</span>
    ├── <span class="file">get_users.php</span>
    ├── <span class="file">property.php</span>
    ├── <span class="file">update_property.php</span>
    ├── <span class="file">delete_property.php</span>
    ├── <span class="file">get_property.php</span>
    ├── <span class="file">announcement.php</span>
    ├── <span class="file">delete_announcement.php</span>
    ├── <span class="file">get_announcements.php</span>
    └── <span class="file">get_agreements.php</span></pre>
      </div>
    </section>

  </div>

  <!-- FOOTER -->
  <footer>
    <p>Shahab — BCS, COMSATS University Islamabad, Abbottabad Campus</p>
    <span>2025 RentGuard</span>
  </footer>

</body>
</html>
```