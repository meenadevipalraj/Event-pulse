const API_BASE = 'http://localhost:5000/api';

function mapApiItemToEvent(item) {
  return {
    id: String(item.id),
    name: item.title,
    description: item.description || '',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
    dateTime: item.date_time || new Date().toISOString().slice(0, 16),
    venue: item.venue || 'TBA',
    maxParticipants: 100,
    price: Number(item.price) || 0,
    deadline: item.date_time || new Date().toISOString().slice(0, 16),
    category: item.category || 'General',
    status: item.status || 'upcoming',
    trending: true,
    schedules: []
  };
}

async function loadEventsFromApi() {
  try {
    const res = await fetch(`${API_BASE}/items`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const items = await res.json();
    state.events = items.map(mapApiItemToEvent);
    if (!document.getElementById('appShell')?.classList.contains('hidden')) {
      renderContent();
    }
  } catch (err) {
    console.error('Failed to load events from backend:', err);
  }
}

async function deleteEvent(id) {
  try {
    const res = await fetch(`${API_BASE}/items/${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.events = state.events.filter(ev => String(ev.id) !== String(id));
    showToast('Event deleted');
    renderContent();
  } catch (err) {
    console.error('Failed to delete event:', err);
    showToast('Failed to delete event');
  }
}

// --- State & Sample Data ---
const state = {
  role: 'organizer', // 'organizer' | 'attendee' | 'staff'
  activeTab: 'dashboard',
  filterType: 'all', // 'all' | 'upcoming' | 'trending' | 'free' | 'paid'
  searchQuery: '',
  selectedCategory: 'All',
  events: [
    {
      id: 'EVT-101',
      name: 'AI & Cloud Summit 2026',
      description: 'Hands-on workshops, keynote sessions on Generative AI, cloud architecture, and networking with industry leaders.',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
      dateTime: '2026-12-22T09:30',
      venue: 'Chennai Trade Centre, Hall B',
      maxParticipants: 200,
      price: 499,
      deadline: '2026-12-20T23:59',
      category: 'Tech',
      status: 'upcoming',
      trending: true,
      schedules: [
        { start: '09:30 AM', end: '10:30 AM', title: 'Keynote: Future of Agentic AI', speaker: 'Dr. Kavitha Rao (VP Engineering)' },
        { start: '11:00 AM', end: '01:00 PM', title: 'Cloud Native Workshop', speaker: 'Karthik Subramanian (Cloud Architect)' }
      ]
    },
    {
      id: 'EVT-102',
      name: 'Startup Founders Meetup',
      description: 'Pitch your ideas, meet angel investors, and connect with fellow founders across Tamil Nadu.',
      image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80',
      dateTime: '2026-12-28T17:00',
      venue: 'Tidel Park Auditorium, Coimbatore',
      maxParticipants: 120,
      price: 0,
      deadline: '2026-12-27T18:00',
      category: 'Business',
      status: 'upcoming',
      trending: true,
      schedules: [
        { start: '05:00 PM', end: '06:15 PM', title: 'Zero to One: Fundraising Playbook', speaker: 'Meena Krishnan (Seed Investor)' }
      ]
    },
    {
      id: 'EVT-103',
      name: 'UI/UX Designathon',
      description: '24-hour product design sprint for college students and junior designers with live mentoring.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
      dateTime: '2026-11-15T10:00',
      venue: 'Anna University Innovation Hub',
      maxParticipants: 80,
      price: 250,
      deadline: '2026-11-12T23:59',
      category: 'Design',
      status: 'completed',
      trending: false,
      schedules: [
        { start: '10:00 AM', end: '12:00 PM', title: 'Design Systems at Scale', speaker: 'Vikram S (Lead Product Designer)' }
      ]
    }
  ],
  registrations: [
    {
      bookingId: 'BK-9041',
      eventId: 'EVT-101',
      name: 'Priya Dharshini',
      email: 'priya@example.com',
      phone: '9876543210',
      org: 'IIT Madras',
      details: 'Vegetarian lunch preference',
      amountPaid: 499,
      paymentStatus: 'Paid',
      attendance: 'Present',
      checkInTime: '09:18 AM'
    },
    {
      bookingId: 'BK-9042',
      eventId: 'EVT-101',
      name: 'Sanjay R',
      email: 'sanjay@example.com',
      phone: '9840011223',
      org: 'Zoho Corp',
      details: 'Attending AI workshop',
      amountPaid: 499,
      paymentStatus: 'Paid',
      attendance: 'Absent',
      checkInTime: null
    },
    {
      bookingId: 'BK-9043',
      eventId: 'EVT-102',
      name: 'Divya Bharathi',
      email: 'divya@example.com',
      phone: '9789022334',
      org: 'PSG Tech',
      details: 'Pitching SaaS prototype',
      amountPaid: 0,
      paymentStatus: 'Free',
      attendance: 'Absent',
      checkInTime: null
    }
  ],
  notifications: [
    { id: 1, title: 'Registration Confirmed', msg: 'Your ticket BK-9041 for AI & Cloud Summit 2026 is confirmed.', time: '2 hrs ago', type: 'success' },
    { id: 2, title: 'Event Reminder', msg: 'AI & Cloud Summit 2026 starts soon! Keep your QR code ready at Hall B.', time: '5 hrs ago', type: 'primary' },
    { id: 3, title: 'Venue Update', msg: 'Startup Founders Meetup moved to Tidel Park Main Auditorium.', time: '1 day ago', type: 'warning' }
  ],
  feedbacks: [
    { eventId: 'EVT-103', rating: 4.8, count: 64, comment: 'Well organized schedules and great mentoring!' },
    { eventId: 'EVT-101', rating: 4.9, count: 112, comment: 'Smooth QR check-in and awesome keynote speakers.' }
  ]
};

const roleConfigs = {
  organizer: {
    name: 'Arjun Kumar',
    title: 'Event Organizer / Admin',
    avatar: 'OR',
    quickAction: { label: 'Create Event', icon: 'plus', tab: 'create-event' },
    nav: [
      { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', subtitle: 'Overview of events, participants & revenue' },
      { id: 'create-event', label: 'Event Creation', icon: 'calendar-plus', subtitle: 'Publish a new event with capacity & pricing' },
      { id: 'manage-events', label: 'Schedule & Events', icon: 'calendar-clock', subtitle: 'Manage events, sessions & speaker details' },
      { id: 'participants', label: 'Participants', icon: 'users', subtitle: 'View and manage registered attendees' },
      { id: 'notifications', label: 'Notifications', icon: 'megaphone', subtitle: 'Send reminders, updates & announcements' },
      { id: 'reports', label: 'Reports & Analytics', icon: 'bar-chart-3', subtitle: 'Registrations, revenue, attendance & feedback' }
    ]
  },
  attendee: {
    name: 'Priya Dharshini',
    title: 'Attendee / User',
    avatar: 'PD',
    quickAction: { label: 'My Tickets', icon: 'ticket', tab: 'my-tickets' },
    nav: [
      { id: 'event-listing', label: 'Explore Events', icon: 'compass', subtitle: 'Browse upcoming, trending, free & paid events' },
      { id: 'my-tickets', label: 'My Tickets & QR', icon: 'qr-code', subtitle: 'View booking confirmations & download tickets' },
      { id: 'notifications', label: 'Notifications', icon: 'bell', subtitle: 'Reminders, venue updates & announcements' }
    ]
  },
  staff: {
    name: 'Karthik M',
    title: 'Check-in Staff / Gatekeeper',
    avatar: 'ST',
    quickAction: { label: 'Scan QR Code', icon: 'scan-line', tab: 'attendance' },
    nav: [
      { id: 'attendance', label: 'QR Scan & Check-in', icon: 'scan-line', subtitle: 'Scan attendee QR codes & mark attendance' },
      { id: 'participant-list', label: 'Participant List', icon: 'clipboard-check', subtitle: 'Live check-in status & attendance report' }
    ]
  }
};

// --- Helpers ---
function showToast(msg) {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function openModal(title, htmlContent) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = htmlContent;
  document.getElementById('modalBackdrop').classList.remove('hidden');
  lucide.createIcons();
loadEventsFromApi();
}

function closeModal() {
  document.getElementById('modalBackdrop').classList.add('hidden');
}

function getEventRegCount(eventId) {
  return state.registrations.filter(r => r.eventId === eventId).length;
}

function formatDate(dt) {
  if (!dt) return 'TBA';
  return new Date(dt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

// --- Navigation & Role Switching ---
function switchRole(role) {
  state.role = role;
  state.activeTab = roleConfigs[role].nav[0].id;
  document.querySelectorAll('.role-pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.role === role);
  });
  renderShell();
  renderContent();
}

function switchTab(tabId) {
  state.activeTab = tabId;
  document.getElementById('sidebar').classList.remove('open');
  renderShell();
  renderContent();
}

function renderShell() {
  const cfg = roleConfigs[state.role];
  document.getElementById('userAvatar').textContent = cfg.avatar;
  document.getElementById('userName').textContent = cfg.name;
  document.getElementById('userRoleText').textContent = cfg.title;
  document.getElementById('notifBadge').textContent = state.notifications.length;

  const quickBtn = document.getElementById('topQuickActionBtn');
  quickBtn.innerHTML = `<i data-lucide="${cfg.quickAction.icon}"></i> ${cfg.quickAction.label}`;
  quickBtn.onclick = () => switchTab(cfg.quickAction.tab);

  const navMenu = document.getElementById('navMenu');
  navMenu.innerHTML = cfg.nav.map(item => `
    <button class="nav-item ${state.activeTab === item.id ? 'active' : ''}" onclick="switchTab('${item.id}')">
      <i data-lucide="${item.icon}"></i>
      <span>${item.label}</span>
    </button>
  `).join('');

  const currentNav = cfg.nav.find(n => n.id === state.activeTab) || cfg.nav[0];
  document.getElementById('pageTitle').textContent = currentNav.label;
  document.getElementById('pageSubtitle').textContent = currentNav.subtitle;
  lucide.createIcons();
loadEventsFromApi();
}

// --- Render Views ---
function renderContent() {
  const area = document.getElementById('contentArea');
  const tab = state.activeTab;

  if (tab === 'dashboard') area.innerHTML = renderDashboard();
  else if (tab === 'create-event') area.innerHTML = renderCreateEvent();
  else if (tab === 'manage-events') area.innerHTML = renderManageEvents();
  else if (tab === 'participants' || tab === 'participant-list') area.innerHTML = renderParticipantsTable(tab === 'participant-list');
  else if (tab === 'notifications') area.innerHTML = renderNotifications();
  else if (tab === 'reports') area.innerHTML = renderReports();
  else if (tab === 'event-listing') area.innerHTML = renderEventListing();
  else if (tab === 'my-tickets') area.innerHTML = renderMyTickets();
  else if (tab === 'attendance') area.innerHTML = renderAttendanceScanner();

  attachDynamicHandlers();
  lucide.createIcons();
loadEventsFromApi();
}

// 1. Dashboard (Organizer)
function renderDashboard() {
  const totalEvents = state.events.length;
  const upcoming = state.events.filter(e => e.status === 'upcoming').length;
  const completed = state.events.filter(e => e.status === 'completed').length;
  const totalParticipants = state.registrations.length;
  const totalRevenue = state.registrations.reduce((sum, r) => sum + (r.amountPaid || 0), 0);

  return `
    <div class="kpi-grid">
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Total Events</div>
          <div class="kpi-value">${totalEvents}</div>
          <div class="kpi-sub">${upcoming} Upcoming • ${completed} Completed</div>
        </div>
        <div class="kpi-icon"><i data-lucide="calendar"></i></div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Total Participants</div>
          <div class="kpi-value">${totalParticipants}</div>
          <div class="kpi-sub">Active registrations</div>
        </div>
        <div class="kpi-icon"><i data-lucide="users"></i></div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Upcoming Events</div>
          <div class="kpi-value">${upcoming}</div>
          <div class="kpi-sub">Open for booking</div>
        </div>
        <div class="kpi-icon"><i data-lucide="clock"></i></div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Completed Events</div>
          <div class="kpi-value">${completed}</div>
          <div class="kpi-sub">Reports available</div>
        </div>
        <div class="kpi-icon"><i data-lucide="check-circle-2"></i></div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Total Revenue</div>
          <div class="kpi-value">₹${totalRevenue.toLocaleString('en-IN')}</div>
          <div class="kpi-sub">From paid bookings</div>
        </div>
        <div class="kpi-icon"><i data-lucide="indian-rupee"></i></div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Registration Statistics (Capacity Fill Rate)</h3>
          <span class="pill pill-primary">Live</span>
        </div>
        ${state.events.map(ev => {
          const count = getEventRegCount(ev.id);
          const pct = Math.min(100, Math.round((count / ev.maxParticipants) * 100));
          return `
            <div class="bar-row">
              <div class="bar-label">
                <span>${ev.name}</span>
                <span>${count} / ${ev.maxParticipants} (${pct}%)</span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.max(pct, 6)}%"></div></div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Recent Bookings</h3>
          <button class="btn btn-outline btn-sm" onclick="switchTab('participants')">View All</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Booking</th><th>Participant</th><th>Status</th><th>Amount</th></tr></thead>
            <tbody>
              ${state.registrations.slice(-4).reverse().map(r => `
                <tr>
                  <td><strong>${r.bookingId}</strong></td>
                  <td>${r.name}</td>
                  <td><span class="pill ${r.paymentStatus === 'Paid' ? 'pill-success' : 'pill-primary'}">${r.paymentStatus}</span></td>
                  <td>₹${r.amountPaid}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

// 2. Event Creation (Organizer)
function renderCreateEvent() {
  return `
    <div class="card" style="max-width: 820px;">
      <div class="card-header">
        <h3 class="card-title">Create New Event</h3>
        <span class="pill pill-primary">Organizer Only</span>
      </div>
      <form id="createEventForm" class="form-grid">
        <div class="form-group full">
          <label class="form-label">Event Name *</label>
          <input class="input" name="name" required placeholder="e.g., Full-Stack Developer Bootcamp 2026" />
        </div>
        <div class="form-group full">
          <label class="form-label">Event Description *</label>
          <textarea class="textarea" name="description" rows="3" required placeholder="Describe agenda, highlights, and who should attend..."></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Event Image URL</label>
          <input class="input" name="image" placeholder="https://images.unsplash.com/..." value="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80" />
        </div>
        <div class="form-group">
          <label class="form-label">Category *</label>
          <select class="select" name="category">
            <option value="Tech">Tech</option>
            <option value="Business">Business</option>
            <option value="Design">Design</option>
            <option value="Workshop">Workshop</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Date and Time *</label>
          <input class="input" type="datetime-local" name="dateTime" required />
        </div>
        <div class="form-group">
          <label class="form-label">Registration Deadline *</label>
          <input class="input" type="datetime-local" name="deadline" required />
        </div>
        <div class="form-group full">
          <label class="form-label">Venue / Location *</label>
          <input class="input" name="venue" required placeholder="e.g., IIT Madras Research Park, Chennai" />
        </div>
        <div class="form-group">
          <label class="form-label">Maximum Participants *</label>
          <input class="input" type="number" min="1" name="maxParticipants" value="100" required />
        </div>
        <div class="form-group">
          <label class="form-label">Ticket Price (₹ — 0 for Free) *</label>
          <input class="input" type="number" min="0" name="price" value="299" required />
        </div>
        <div class="form-group full" style="flex-direction: row; justify-content: flex-end; gap: 10px;">
          <button type="button" class="btn btn-outline" onclick="switchTab('dashboard')">Cancel</button>
          <button type="submit" class="btn btn-primary"><i data-lucide="check"></i> Publish Event</button>
        </div>
      </form>
    </div>
  `;
}

// 6. Schedule & Event Management (Organizer)
function renderManageEvents() {
  return `
    <div class="grid-3">
      ${state.events.map(ev => `
        <div class="event-card">
          <div class="event-banner">
            <img src="${ev.image}" alt="${ev.name}" />
            <div class="event-badges">
              <span class="pill pill-dark">${ev.category}</span>
              <span class="pill ${ev.status === 'upcoming' ? 'pill-success' : 'pill-warning'}">${ev.status.toUpperCase()}</span>
            </div>
          </div>
          <div class="event-body">
            <h3 class="event-title">${ev.name}</h3>
            <div class="event-meta">
              <span><i data-lucide="calendar"></i> ${formatDate(ev.dateTime)}</span>
              <span><i data-lucide="map-pin"></i> ${ev.venue}</span>
              <span><i data-lucide="users"></i> ${getEventRegCount(ev.id)} / ${ev.maxParticipants} Registered</span>
            </div>
            <div style="margin-top:8px; font-size:0.8rem;">
              <strong>Sessions (${ev.schedules.length}):</strong>
              <ul style="padding-left:16px; color:var(--text-muted); margin-top:4px;">
                ${ev.schedules.map(s => `<li>${s.start}: ${s.title} (${s.speaker})</li>`).join('') || '<li>No sessions added yet</li>'}
              </ul>
            </div>
          </div>
          <div class="event-footer">
            <span style="font-weight:700;">${ev.price === 0 ? 'FREE' : '₹' + ev.price}</span>
            <div style="display:flex; gap:8px;">
              <button class="btn btn-outline btn-sm" onclick="openAddScheduleModal('${ev.id}')">
                <i data-lucide="plus"></i> Add Schedule
              </button>
              <button class="btn btn-outline btn-sm" onclick="deleteEvent('${ev.id}')" title="Delete event">
                <i data-lucide="trash-2"></i>
              </button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function openAddScheduleModal(eventId) {
  openModal('Add Session & Speaker Schedule', `
    <form id="addScheduleForm" class="form-grid">
      <input type="hidden" name="eventId" value="${eventId}" />
      <div class="form-group">
        <label class="form-label">Starting Time *</label>
        <input class="input" name="start" placeholder="e.g., 02:00 PM" required />
      </div>
      <div class="form-group">
        <label class="form-label">Ending Time *</label>
        <input class="input" name="end" placeholder="e.g., 03:30 PM" required />
      </div>
      <div class="form-group full">
        <label class="form-label">Session Details / Topic *</label>
        <input class="input" name="title" placeholder="e.g., Building Scalable APIs" required />
      </div>
      <div class="form-group full">
        <label class="form-label">Speaker Details *</label>
        <input class="input" name="speaker" placeholder="e.g., Rahul Nair (Principal Engineer)" required />
      </div>
      <div class="form-group full">
        <button type="submit" class="btn btn-primary">Save Session</button>
      </div>
    </form>
  `);
  document.getElementById('addScheduleForm').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const ev = state.events.find(x => x.id === fd.get('eventId'));
    ev.schedules.push({
      start: fd.get('start'),
      end: fd.get('end'),
      title: fd.get('title'),
      speaker: fd.get('speaker')
    });
    closeModal();
    showToast('Session & speaker added to schedule!');
    renderContent();
  };
}

// 3. Event Listing (Attendee)
function renderEventListing() {
  const categories = ['All', ...new Set(state.events.map(e => e.category))];
  const filtered = state.events.filter(ev => {
    if (state.filterType === 'upcoming' && ev.status !== 'upcoming') return false;
    if (state.filterType === 'trending' && !ev.trending) return false;
    if (state.filterType === 'free' && ev.price !== 0) return false;
    if (state.filterType === 'paid' && ev.price === 0) return false;
    if (state.selectedCategory !== 'All' && ev.category !== state.selectedCategory) return false;
    if (state.searchQuery && !ev.name.toLowerCase().includes(state.searchQuery.toLowerCase())) return false;
    return true;
  });

  return `
    <div class="filter-bar">
      <div class="search-input-wrap">
        <i data-lucide="search"></i>
        <input class="input" id="eventSearchInput" placeholder="Search events by name..." value="${state.searchQuery}" />
      </div>
      <select class="select" id="categorySelect" style="width:160px;">
        ${categories.map(c => `<option value="${c}" ${state.selectedCategory === c ? 'selected' : ''}>${c} Category</option>`).join('')}
      </select>
    </div>

    <div class="chip-group" style="margin-bottom:20px;">
      ${['all', 'upcoming', 'trending', 'free', 'paid'].map(f => `
        <button class="chip ${state.filterType === f ? 'active' : ''}" onclick="setFilterType('${f}')">
          ${f.charAt(0).toUpperCase() + f.slice(1)} Events
        </button>
      `).join('')}
    </div>

    <div class="grid-3">
      ${filtered.map(ev => {
        const seatsLeft = ev.maxParticipants - getEventRegCount(ev.id);
        return `
          <div class="event-card">
            <div class="event-banner">
              <img src="${ev.image}" alt="${ev.name}" />
              <div class="event-badges">
                <span class="pill pill-dark">${ev.category}</span>
                ${ev.trending ? '<span class="pill pill-warning">Trending</span>' : ''}
              </div>
            </div>
            <div class="event-body">
              <h3 class="event-title">${ev.name}</h3>
              <p style="font-size:0.82rem; color:var(--text-muted);">${ev.description.slice(0, 90)}...</p>
              <div class="event-meta">
                <span><i data-lucide="calendar"></i> ${formatDate(ev.dateTime)}</span>
                <span><i data-lucide="map-pin"></i> ${ev.venue}</span>
                <span><i data-lucide="ticket"></i> ${seatsLeft} seats remaining</span>
              </div>
            </div>
            <div class="event-footer">
              <span style="font-weight:800; color:var(--primary);">${ev.price === 0 ? 'FREE' : '₹' + ev.price}</span>
              <div style="display:flex; gap:6px;">
                <button class="btn btn-outline btn-sm" onclick="openEventDetails('${ev.id}')">Details</button>
                <button class="btn btn-primary btn-sm" onclick="openRegistrationModal('${ev.id}')" ${ev.status === 'completed' || seatsLeft <= 0 ? 'disabled' : ''}>
                  ${ev.status === 'completed' ? 'Ended' : 'Register'}
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('') || '<div class="card">No events match your filters.</div>'}
    </div>
  `;
}

function setFilterType(f) {
  state.filterType = f;
  renderContent();
}

function openEventDetails(eventId) {
  const ev = state.events.find(e => e.id === eventId);
  openModal(ev.name, `
    <img src="${ev.image}" style="width:100%; height:180px; object-fit:cover; border-radius:10px; margin-bottom:14px;" />
    <p style="font-size:0.9rem; margin-bottom:12px;">${ev.description}</p>
    <div class="event-meta" style="margin-bottom:16px;">
      <span><i data-lucide="calendar"></i> <strong>Date:</strong> ${formatDate(ev.dateTime)}</span>
      <span><i data-lucide="map-pin"></i> <strong>Venue:</strong> ${ev.venue}</span>
      <span><i data-lucide="clock"></i> <strong>Reg. Deadline:</strong> ${formatDate(ev.deadline)}</span>
      <span><i data-lucide="indian-rupee"></i> <strong>Ticket Price:</strong> ${ev.price === 0 ? 'Free' : '₹' + ev.price}</span>
    </div>
    <h4 style="margin-bottom:8px;">Activity Schedule & Speakers</h4>
    <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:16px;">
      ${ev.schedules.map(s => `
        <div style="padding:10px; background:var(--surface-alt); border-radius:8px; font-size:0.84rem;">
          <strong>${s.start} – ${s.end}: ${s.title}</strong>
          <div style="color:var(--text-muted);">Speaker: ${s.speaker}</div>
        </div>
      `).join('') || '<p style="font-size:0.84rem; color:var(--text-muted);">Schedule will be announced soon.</p>'}
    </div>
    <button class="btn btn-primary" style="width:100%;" onclick="closeModal(); openRegistrationModal('${ev.id}')">Register & Book Ticket</button>
  `);
}

// 4 & 5. Registration + Ticket Booking & QR Code (Attendee)
function openRegistrationModal(eventId) {
  const ev = state.events.find(e => e.id === eventId);
  openModal(`Register: ${ev.name}`, `
    <form id="regForm" class="form-grid">
      <div class="form-group full">
        <label class="form-label">Full Name *</label>
        <input class="input" name="name" required placeholder="Enter your full name" />
      </div>
      <div class="form-group">
        <label class="form-label">Email *</label>
        <input class="input" type="email" name="email" required placeholder="you@example.com" />
      </div>
      <div class="form-group">
        <label class="form-label">Phone Number *</label>
        <input class="input" name="phone" required placeholder="10-digit mobile" />
      </div>
      <div class="form-group full">
        <label class="form-label">College / Company *</label>
        <input class="input" name="org" required placeholder="Organization name" />
      </div>
      <div class="form-group full">
        <label class="form-label">Additional Participant Details</label>
        <input class="input" name="details" placeholder="Track preference, dietary notes, etc." />
      </div>
      <div class="form-group full" style="background:var(--primary-soft); padding:12px; border-radius:10px; font-size:0.86rem;">
        <strong>Ticket Summary:</strong> ${ev.price === 0 ? 'Free Entry (No payment needed)' : `Online Payment of ₹${ev.price}`}
      </div>
      <div class="form-group full">
        <button type="submit" class="btn btn-primary" style="width:100%;">
          ${ev.price === 0 ? 'Confirm Free Registration' : `Pay ₹${ev.price} & Generate QR Ticket`}
        </button>
      </div>
    </form>
  `);

  document.getElementById('regForm').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const bookingId = 'BK-' + Math.floor(1000 + Math.random() * 9000);
    state.registrations.push({
      bookingId,
      eventId: ev.id,
      name: fd.get('name'),
      email: fd.get('email'),
      phone: fd.get('phone'),
      org: fd.get('org'),
      details: fd.get('details') || '-',
      amountPaid: ev.price,
      paymentStatus: ev.price === 0 ? 'Free' : 'Paid',
      attendance: 'Absent',
      checkInTime: null
    });
    state.notifications.unshift({
      id: Date.now(),
      title: 'Booking Confirmed!',
      msg: `Ticket ${bookingId} generated for ${ev.name}.`,
      time: 'Just now',
      type: 'success'
    });
    closeModal();
    showToast(`Booking ${bookingId} confirmed! QR ticket generated.`);
    switchTab('my-tickets');
  };
}

function renderMyTickets() {
  return `
    <div style="display:flex; flex-direction:column; gap:16px;">
      ${state.registrations.map(r => {
        const ev = state.events.find(e => e.id === r.eventId) || { name: 'Event', dateTime: '', venue: '' };
        return `
          <div class="ticket-card">
            <div>
              <span class="pill pill-success">${r.paymentStatus} • Confirmed</span>
              <h3 style="margin-top:8px;">${ev.name}</h3>
              <p style="font-size:0.84rem; color:var(--text-muted); margin:4px 0;">
                Booking ID: <strong>${r.bookingId}</strong> • Attendee: <strong>${r.name}</strong> (${r.org})
              </p>
              <p style="font-size:0.82rem; color:var(--text-muted);">
                ${formatDate(ev.dateTime)} • ${ev.venue}
              </p>
              <div style="margin-top:12px; display:flex; gap:8px;">
                <button class="btn btn-outline btn-sm" onclick="showToast('Downloading ticket ${r.bookingId}.pdf...')">
                  <i data-lucide="download"></i> Download Ticket
                </button>
              </div>
            </div>
            <div class="qr-box" id="qr-${r.bookingId}"></div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// 7. Notifications Module
function renderNotifications() {
  return `
    <div class="grid-2">
      ${state.role === 'organizer' ? `
        <div class="card">
          <div class="card-header"><h3 class="card-title">Send Announcement / Update</h3></div>
          <form id="notifForm" class="form-grid">
            <div class="form-group full">
              <label class="form-label">Notification Type</label>
              <select class="select" name="type">
                <option value="primary">Event Reminder</option>
                <option value="warning">Venue / Date Update</option>
                <option value="success">Important Announcement</option>
              </select>
            </div>
            <div class="form-group full">
              <label class="form-label">Title *</label>
              <input class="input" name="title" required placeholder="e.g., Gate Opens at 8:30 AM" />
            </div>
            <div class="form-group full">
              <label class="form-label">Message *</label>
              <textarea class="textarea" name="msg" rows="3" required placeholder="Write update for registered participants..."></textarea>
            </div>
            <div class="form-group full">
              <button type="submit" class="btn btn-primary"><i data-lucide="send"></i> Broadcast Notification</button>
            </div>
          </form>
        </div>
      ` : ''}
      <div class="card" style="${state.role !== 'organizer' ? 'grid-column: 1 / -1;' : ''}">
        <div class="card-header"><h3 class="card-title">Recent Notifications</h3></div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${state.notifications.map(n => `
            <div style="padding:12px; border:1px solid var(--border); border-radius:10px;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="pill pill-${n.type}">${n.title}</span>
                <span style="font-size:0.75rem; color:var(--text-muted);">${n.time}</span>
              </div>
              <p style="font-size:0.86rem; margin-top:6px;">${n.msg}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// 8. Attendance Management (Event Staff)
function renderAttendanceScanner() {
  const presentCount = state.registrations.filter(r => r.attendance === 'Present').length;
  return `
    <div class="grid-2">
      <div class="scanner-panel">
        <div class="scanner-viewfinder">
          <div class="scanner-line"></div>
          <i data-lucide="qr-code" style="width:64px; height:64px; opacity:0.5;"></i>
        </div>
        <h3>QR Code Check-in Scanner</h3>
        <p style="font-size:0.84rem; color:#94a3b8; max-width:340px;">
          Scan attendee ticket QR code or test by entering a Booking ID (e.g., <strong>BK-9042</strong> or <strong>BK-9043</strong>).
        </p>
        <div style="display:flex; gap:8px; width:100%; max-width:340px;">
          <input class="input" id="scanInput" placeholder="Enter Booking ID (e.g. BK-9042)" />
          <button class="btn btn-success" id="scanVerifyBtn">Verify</button>
        </div>
        <div id="scanResultBox" style="width:100%; max-width:340px;"></div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Live Check-in Summary</h3>
          <span class="pill pill-success">${presentCount} / ${state.registrations.length} Present</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Booking</th><th>Name</th><th>Status</th><th>Time</th><th>Action</th></tr></thead>
            <tbody>
              ${state.registrations.map(r => `
                <tr>
                  <td><strong>${r.bookingId}</strong></td>
                  <td>${r.name}</td>
                  <td><span class="pill ${r.attendance === 'Present' ? 'pill-success' : 'pill-danger'}">${r.attendance}</span></td>
                  <td>${r.checkInTime || '—'}</td>
                  <td>
                    <button class="btn btn-outline btn-sm" onclick="toggleAttendance('${r.bookingId}')">
                      Toggle
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function toggleAttendance(bookingId) {
  const rec = state.registrations.find(r => r.bookingId === bookingId);
  if (!rec) return;
  if (rec.attendance === 'Present') {
    rec.attendance = 'Absent';
    rec.checkInTime = null;
  } else {
    rec.attendance = 'Present';
    rec.checkInTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  }
  showToast(`${rec.name} marked as ${rec.attendance}`);
  renderContent();
}

function renderParticipantsTable(isStaffView) {
  return `
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">${isStaffView ? 'Participant List & Attendance Report' : 'Registered Participants'}</h3>
        <span class="pill pill-primary">${state.registrations.length} Total</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Booking ID</th><th>Name</th><th>Email & Phone</th><th>College / Company</th><th>Payment</th><th>Attendance</th><th>Check-in Time</th>
            </tr>
          </thead>
          <tbody>
            ${state.registrations.map(r => `
              <tr>
                <td><strong>${r.bookingId}</strong></td>
                <td>${r.name}</td>
                <td>${r.email}<br><span style="color:var(--text-muted); font-size:0.76rem;">${r.phone}</span></td>
                <td>${r.org}</td>
                <td><span class="pill ${r.paymentStatus === 'Paid' ? 'pill-success' : 'pill-primary'}">${r.paymentStatus} (₹${r.amountPaid})</span></td>
                <td><span class="pill ${r.attendance === 'Present' ? 'pill-success' : 'pill-danger'}">${r.attendance}</span></td>
                <td>${r.checkInTime || '—'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// 9. Reports & Analytics (Organizer)
function renderReports() {
  const totalReg = state.registrations.length;
  const totalPresent = state.registrations.filter(r => r.attendance === 'Present').length;
  const turnout = totalReg ? Math.round((totalPresent / totalReg) * 100) : 0;
  const paidSales = state.registrations.filter(r => r.amountPaid > 0).length;
  const freeSales = state.registrations.filter(r => r.amountPaid === 0).length;
  const revenue = state.registrations.reduce((s, r) => s + r.amountPaid, 0);

  return `
    <div class="kpi-grid">
      <div class="kpi-card"><div><div class="kpi-label">Total Registrations</div><div class="kpi-value">${totalReg}</div></div><div class="kpi-icon"><i data-lucide="user-check"></i></div></div>
      <div class="kpi-card"><div><div class="kpi-label">Total Attendance</div><div class="kpi-value">${totalPresent} (${turnout}%)</div></div><div class="kpi-icon"><i data-lucide="scan-line"></i></div></div>
      <div class="kpi-card"><div><div class="kpi-label">Ticket Sales</div><div class="kpi-value">${paidSales} Paid / ${freeSales} Free</div></div><div class="kpi-icon"><i data-lucide="ticket"></i></div></div>
      <div class="kpi-card"><div><div class="kpi-label">Revenue Report</div><div class="kpi-value">₹${revenue.toLocaleString('en-IN')}</div></div><div class="kpi-icon"><i data-lucide="trending-up"></i></div></div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Feedback Report & Event Success Analysis</h3>
          <button class="btn btn-outline btn-sm" onclick="showToast('Exported analytics_report.csv!')"><i data-lucide="download"></i> Export CSV</button>
        </div>
        ${state.feedbacks.map(f => {
          const ev = state.events.find(e => e.id === f.eventId);
          return `
            <div style="padding:12px; border:1px solid var(--border); border-radius:10px; margin-bottom:10px;">
              <div style="display:flex; justify-content:space-between;">
                <strong>${ev ? ev.name : f.eventId}</strong>
                <span class="pill pill-warning">★ ${f.rating} (${f.count} reviews)</span>
              </div>
              <p style="font-size:0.84rem; color:var(--text-muted); margin-top:6px;">"${f.comment}"</p>
            </div>
          `;
        }).join('')}
      </div>
      <div class="card">
        <div class="card-header"><h3 class="card-title">Success Metrics Summary</h3></div>
        <div class="bar-row">
          <div class="bar-label"><span>Attendance Turnout Rate</span><span>${turnout}%</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.max(turnout, 8)}%"></div></div>
        </div>
        <div class="bar-row">
          <div class="bar-label"><span>Paid Conversion Share</span><span>${totalReg ? Math.round((paidSales / totalReg) * 100) : 0}%</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${totalReg ? Math.round((paidSales / totalReg) * 100) : 0}%"></div></div>
        </div>
        <div class="bar-row">
          <div class="bar-label"><span>Average Satisfaction Score</span><span>97% (4.85 / 5)</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:97%"></div></div>
        </div>
      </div>
    </div>
  `;
}

// --- Dynamic Event Handlers ---
function attachDynamicHandlers() {
  const createForm = document.getElementById('createEventForm');
  if (createForm) {
    createForm.onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(createForm);
      const payload = {
        title: fd.get('name'),
        description: fd.get('description'),
        category: fd.get('category'),
        venue: fd.get('venue'),
        date_time: fd.get('dateTime'),
        price: Number(fd.get('price')) || 0,
        status: 'upcoming'
      };
      try {
        const res = await fetch(`${API_BASE}/items`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const created = await res.json();
        const mapped = mapApiItemToEvent(created);
        mapped.image = fd.get('image') || mapped.image;
        mapped.maxParticipants = Number(fd.get('maxParticipants')) || mapped.maxParticipants;
        mapped.deadline = fd.get('deadline') || mapped.deadline;
        state.events.unshift(mapped);
        showToast('Event created & published!');
        switchTab('manage-events');
      } catch (err) {
        console.error('Failed to create event:', err);
        showToast('Failed to create event');
      }
    };
  }

  const notifForm = document.getElementById('notifForm');
  if (notifForm) {
    notifForm.onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(notifForm);
      state.notifications.unshift({
        id: Date.now(),
        title: fd.get('title'),
        msg: fd.get('msg'),
        time: 'Just now',
        type: fd.get('type')
      });
      showToast('Notification broadcast sent to attendees!');
      renderShell();
      renderContent();
    };
  }

  const searchInput = document.getElementById('eventSearchInput');
  if (searchInput) {
    searchInput.oninput = (e) => {
      state.searchQuery = e.target.value;
      renderContent();
    };
  }

  const catSelect = document.getElementById('categorySelect');
  if (catSelect) {
    catSelect.onchange = (e) => {
      state.selectedCategory = e.target.value;
      renderContent();
    };
  }

  const scanBtn = document.getElementById('scanVerifyBtn');
  if (scanBtn) {
    scanBtn.onclick = () => {
      const code = document.getElementById('scanInput').value.trim().toUpperCase();
      const resBox = document.getElementById('scanResultBox');
      const rec = state.registrations.find(r => r.bookingId === code);
      if (!rec) {
        resBox.innerHTML = `<div class="pill pill-danger" style="padding:10px; width:100%; justify-content:center;">Invalid Ticket QR: ${code || 'Empty'}</div>`;
        return;
      }
      if (rec.attendance === 'Present') {
        resBox.innerHTML = `<div class="pill pill-warning" style="padding:10px; width:100%; justify-content:center;">Already Checked-In at ${rec.checkInTime} (${rec.name})</div>`;
        return;
      }
      rec.attendance = 'Present';
      rec.checkInTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
      resBox.innerHTML = `<div class="pill pill-success" style="padding:10px; width:100%; justify-content:center;">Check-In Success! ${rec.name} (${rec.checkInTime})</div>`;
      setTimeout(() => renderContent(), 900);
    };
  }

  // Render QR codes on My Tickets page
  if (state.activeTab === 'my-tickets' && typeof QRCode !== 'undefined') {
    state.registrations.forEach(r => {
      const el = document.getElementById(`qr-${r.bookingId}`);
      if (el && el.innerHTML === '') {
        new QRCode(el, { text: `${r.bookingId}|${r.eventId}|${r.name}`, width: 88, height: 88 });
      }
    });
  }
}

// --- Landing & Auth Flow ---
function enterApp(role) {
  document.getElementById('landingPage').classList.add('hidden');
  document.getElementById('appShell').classList.remove('hidden');
  switchRole(role);
}

function logoutToLanding() {
  document.getElementById('appShell').classList.add('hidden');
  document.getElementById('landingPage').classList.remove('hidden');
  showToast('Returned to EventPulse Home');
}

function openLoginModal() {
  openModal('Login to EventPulse', `
    <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:14px;">
      Sign in with your account or choose a role to explore the platform.
    </p>
    <form id="loginForm" class="form-grid">
      <div class="form-group full">
        <label class="form-label">Select Role *</label>
        <select class="select" name="role" id="loginRoleSelect">
          <option value="organizer">Organizer / Admin (Manage Events & Reports)</option>
          <option value="attendee">Attendee / User (Browse, Book & Get QR)</option>
          <option value="staff">Event Staff (Scan QR & Mark Attendance)</option>
        </select>
      </div>
      <div class="form-group full">
        <label class="form-label">Email Address *</label>
        <input class="input" type="email" name="email" required value="arjun@eventpulse.in" placeholder="you@example.com" />
      </div>
      <div class="form-group full">
        <label class="form-label">Password *</label>
        <input class="input" type="password" name="password" required value="••••••••" placeholder="Enter password" />
      </div>
      <div class="form-group full">
        <button type="submit" class="btn btn-primary" style="width:100%;">
          <i data-lucide="log-in"></i> Sign In &amp; Continue
        </button>
      </div>
    </form>
    <div style="margin-top:16px; padding-top:14px; border-top:1px solid var(--border);">
      <div style="font-size:0.76rem; font-weight:700; color:var(--text-muted); margin-bottom:8px; text-transform:uppercase;">Quick 1-Click Demo Access</div>
      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">
        <button class="btn btn-outline btn-sm" onclick="closeModal(); enterApp('organizer');">Organizer</button>
        <button class="btn btn-outline btn-sm" onclick="closeModal(); enterApp('attendee');">Attendee</button>
        <button class="btn btn-outline btn-sm" onclick="closeModal(); enterApp('staff');">Staff</button>
      </div>
    </div>
  `);

  document.getElementById('loginForm').onsubmit = (e) => {
    e.preventDefault();
    const role = document.getElementById('loginRoleSelect').value;
    closeModal();
    showToast(`Signed in as ${role.toUpperCase()}!`);
    enterApp(role);
  };
}

// --- Init ---
document.getElementById('openLoginBtn').onclick = openLoginModal;
document.getElementById('heroLoginCta').onclick = openLoginModal;
document.getElementById('heroGetStartedBtn').onclick = () => enterApp('attendee');
document.getElementById('heroGuestBtn').onclick = () => enterApp('attendee');
document.getElementById('logoutBtn').onclick = logoutToLanding;

document.querySelectorAll('.role-pill').forEach(btn => {
  btn.onclick = () => switchRole(btn.dataset.role);
});
document.getElementById('mobileMenuBtn').onclick = () => {
  document.getElementById('sidebar').classList.toggle('open');
};
document.getElementById('modalCloseBtn').onclick = closeModal;
document.getElementById('topNotifBtn').onclick = () => switchTab('notifications');

lucide.createIcons();
loadEventsFromApi();
