/**
 * Mock API services - all data handled on frontend for assessor demo.
 * No backend required. Uses localStorage for persistence across refresh.
 */

const STORAGE_KEY = 'coderelay_mock_store';

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveStore(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (_) {}
}

function getStore() {
  const s = loadStore();
  if (s) return s;
  const initial = getInitialStore();
  saveStore(initial);
  return initial;
}

function getInitialStore() {
  const today = new Date();
  const d = (n) => new Date(today - 864e5 * n).toISOString().slice(0, 10);
  const t = (h, m) => {
    const x = new Date(today);
    x.setHours(h, m, 0, 0);
    return x.getTime();
  };
  return {
    leaves: [
      {
        id: 1,
        employeeName: 'John Doe',
        employeeId: 'john',
        leaveType: 'Sick',
        startDate: '2026-01-15',
        endDate: '2026-01-17',
        reason: 'Flu',
        status: 'Approved',
        submittedDate: '2026-01-10',
      },
      {
        id: 2,
        employeeName: 'Jane Smith',
        employeeId: 'jane',
        leaveType: 'Vacation',
        startDate: '2026-02-01',
        endDate: '2026-02-05',
        reason: 'Family trip',
        status: 'Approved',
        submittedDate: '2026-01-25',
      },
      {
        id: 3,
        employeeName: 'Mike Johnson',
        employeeId: 'mike',
        leaveType: 'Personal',
        startDate: '2026-02-10',
        endDate: '2026-02-12',
        reason: 'Personal matters',
        status: 'Pending',
        submittedDate: '2026-02-05',
      },
      {
        id: 4,
        employeeName: 'John Doe',
        employeeId: 'john',
        leaveType: 'Sick',
        startDate: '2025-12-20',
        endDate: '2025-12-22',
        reason: 'Cold',
        status: 'Approved',
        submittedDate: '2025-12-15',
      },
      {
        id: 5,
        employeeName: 'Jane Smith',
        employeeId: 'jane',
        leaveType: 'Vacation',
        startDate: '2025-11-10',
        endDate: '2025-11-15',
        reason: 'Holiday',
        status: 'Approved',
        submittedDate: '2025-11-01',
      },
    ],
    attendance: [
      { id: 'a1', userId: 'current', date: d(0), status: 'present', checkInTime: t(9, 0), checkOutTime: t(18, 0) },
      { id: 'a2', userId: 'current', date: d(1), status: 'present', checkInTime: t(8, 45), checkOutTime: t(17, 30) },
      { id: 'a3', userId: 'current', date: d(2), status: 'leave', checkInTime: null, checkOutTime: null },
      { id: 'a4', userId: 'current', date: d(3), status: 'present', checkInTime: t(9, 15), checkOutTime: t(18, 0) },
      { id: 'a5', userId: 'current', date: d(4), status: 'absent', checkInTime: null, checkOutTime: null },
      { id: 'a6', userId: 'current', date: d(5), status: 'present', checkInTime: t(9, 0), checkOutTime: null },
    ],
    nextLeaveId: 6,
  };
}

function updateStore(updater) {
  const s = getStore();
  updater(s);
  saveStore(s);
}

// —— Auth ——
export const mockAuth = {
  login(email, password) {
    const role = /manager/i.test(email) ? 'manager' : 'employee';
    const name = email ? email.split('@')[0].replace(/\./g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : 'User';
    const user = {
      _id: role === 'manager' ? 'm1' : 'e1',
      name,
      email: email || 'user@example.com',
      role,
    };
    const token = 'mock_jwt_' + Date.now();
    return { user, token };
  },
};

// —— Attendance ——
export const mockAttendance = {
  getMyAttendance() {
    const store = getStore();
    return store.attendance
      .filter((r) => r.userId === 'current')
      .map((r) => ({
        id: r.id,
        date: r.date,
        status: r.status,
        checkInTime: r.checkInTime,
        checkOutTime: r.checkOutTime,
      }))
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  },
};

// —— Leave ——
function toEmployeeId(user) {
  const email = (user?.email || '').toLowerCase();
  const name = (user?.name || '').toLowerCase();
  if (/john|johndoe/.test(email) || /john/.test(name)) return 'john';
  if (/jane|janesmith/.test(email) || /jane/.test(name)) return 'jane';
  if (/mike|mikejohnson/.test(email) || /mike/.test(name)) return 'mike';
  return email.split('@')[0] || 'john'; // default to john so employee sees demo data
}

export const mockLeave = {
  getLeaveHistoryForUser(user) {
    const eid = toEmployeeId(user);
    const store = getStore();
    return store.leaves
      .filter((l) => l.employeeId === eid)
      .map((l) => ({
        id: l.id,
        dateRange: `${l.startDate} to ${l.endDate}`,
        type: l.leaveType,
        reason: l.reason,
        status: l.status,
        submittedDate: l.submittedDate,
      }))
      .sort((a, b) => new Date(b.submittedDate) - new Date(a.submittedDate));
  },

  submitLeave(user, { leaveType, startDate, endDate, reason }) {
    const store = getStore();
    const id = store.nextLeaveId++;
    const name = user?.name || 'Current User';
    const eid = toEmployeeId(user);
    const submittedDate = new Date().toISOString().slice(0, 10);
    const leave = {
      id,
      employeeName: name,
      employeeId: eid,
      leaveType,
      startDate,
      endDate,
      reason,
      status: 'Pending',
      submittedDate,
    };
    store.leaves.unshift(leave);
    saveStore(store);
    return leave;
  },

  getPendingRequests() {
    const store = getStore();
    return store.leaves
      .filter((l) => l.status === 'Pending')
      .map((l) => ({
        id: l.id,
        employeeName: l.employeeName,
        leaveType: l.leaveType,
        startDate: l.startDate,
        endDate: l.endDate,
        reason: l.reason,
        teamAbsence: Math.floor(Math.random() * 15) + 3,
      }));
  },

  approveLeave(id) {
    updateStore((s) => {
      const l = s.leaves.find((x) => x.id === id);
      if (l) l.status = 'Approved';
    });
  },

  rejectLeave(id) {
    updateStore((s) => {
      const l = s.leaves.find((x) => x.id === id);
      if (l) l.status = 'Rejected';
    });
  },

  getAllLeaves() {
    return [...getStore().leaves].sort((a, b) => new Date(b.submittedDate) - new Date(a.submittedDate));
  },
};

// —— Manager (project deadlines, calendar) ——
export const mockManager = {
  projectDeadlines: [
    { date: '2026-02-15', project: 'Project Alpha' },
    { date: '2026-02-28', project: 'Project Beta' },
    { date: '2026-03-05', project: 'Project Gamma' },
    { date: '2026-03-15', project: 'Project Delta' },
  ],
};

// —— Calendar (deadlines + approved leaves) ——
export const mockCalendar = {
  getProjectDeadlines() {
    return mockManager.projectDeadlines.map((d) => ({
      date: new Date(d.date),
      project: d.project,
      color: 'red',
    }));
  },
  getApprovedLeaves() {
    const store = getStore();
    const result = [];
    for (const l of store.leaves) {
      if (l.status !== 'Approved') continue;
      const start = new Date(l.startDate);
      const end = new Date(l.endDate);
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        result.push({
          date: new Date(d),
          employee: l.employeeName,
          color: 'blue',
        });
      }
    }
    return result;
  },
};
