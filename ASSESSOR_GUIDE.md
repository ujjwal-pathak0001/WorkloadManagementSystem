# CodeRelay — Assessor Presentation Guide

This document explains **what the project is**, **what is happening right now**, **what you should expect**, **existing vs new features**, and **how to present it** to an assessor.

---

## 1. What Is CodeRelay?

**CodeRelay** is a **Leave & Workload Management** web application for teams. It lets:

- **Employees** request leave, view leave history, and track attendance.
- **Managers** approve/reject leave requests, see workload impact, and view a shared team calendar with deadlines and leave.

The app runs **entirely in the frontend** with mock data — no backend or API is required for the demo.

---

## 2. What Is Happening Right Now?

When you open the app:

1. **Login screen** — You can sign in with any email and password.
2. **Role-based routing** — If your email contains `"manager"`, you land on the Manager dashboard. Otherwise, you see the Employee dashboard.
3. **All data is mock** — Data lives in the browser (`localStorage`). No server is used.
4. **Data persists** — Refreshing the page keeps your session and all changes.

**Current data setup (fresh demo):**

- **3 employees:** John Doe, Jane Smith, Mike Johnson — each with past leave history.
- **1 pending request:** Mike Johnson’s personal leave (45% team absence = 55% availability &lt; 60% — needs manager approval).
- **Several approved leaves** — Visible in leave history and on the team calendar.
- **Attendance records** — Last 7 days (present, absent, leave, check-in/check-out times).
- **Project deadlines** — Alpha, Beta, Gamma, Delta — set 7, 14, 21, 28 days from today.

---

## 3. What Should You Expect?

### As an Employee

| Action | Expected Result |
|--------|-----------------|
| Log in (any non-manager email) | Redirect to **My dashboard** |
| Submit a leave request | Form clears; new request appears in **Your leave history** with status **Pending** |
| Open **Leave history** | List of your requests, filterable by All/Approved/Pending/Rejected |
| Open **Attendance** | Stats cards and table with dates, statuses, check-in/check-out |
| Open **Team calendar** | Calendar with project deadlines and approved team leave |

### As a Manager

| Action | Expected Result |
|--------|-----------------|
| Log in (`manager@...` or any email with `manager`) | Redirect to **Manager** dashboard |
| Open **Manager** | Pending leave requests with Approve/Reject |
| Click **Approve** | 1.2s delay with &quot;Approving…&quot; state, then request disappears (no toast) |
| Click **Reject** | Request disappears; toast shown |
| View **Workload impact** | Per-request team absence %, conflict with deadlines |
| View **Capacity & impact** | Charts and summary for capacity vs workload |
| Open **Team calendar** | Approved leaves appear on the calendar |

### Cross-role behavior

- Submitting leave as an employee → appears in Manager’s pending list.
- Manager approving leave → shows on Team calendar and in Leave history.

---

## 4. What Features Are Here?

### Existing (Core) Features

| Feature | Description |
|---------|-------------|
| **Authentication** | Login, role-based routing (employee vs manager), sign out |
| **Request leave** | Form: type, dates, reason; validation; submit |
| **Leave history** | Table of requests with filters (All, Approved, Pending, Rejected) |
| **Manager approval** | Approve/Reject pending requests |
| **Team calendar** | Monthly view with project deadlines and approved leave |
| **Protected routes** | Only logged-in users see the app; manager-only route for Manager |

### New / Delivered Features

| Feature | Description |
|---------|-------------|
| **Attendance system** | Dedicated page with stats, filters, and table (Date, Status, Check-in, Check-out) |
| **Workload impact** | Manager sees per-request team absence % and conflict with project deadlines |
| **Capacity & impact** | Charts (capacity vs workload), reliability score, team availability |
| **Conflict detection** | Warnings when leave overlaps with project deadlines |
| **100% frontend mock** | No backend required; all logic and data in browser |
| **Dynamic dates** | Dates (attendance, leave, deadlines) relative to “today” for a fresh demo |

---

## 5. Demo Scenario (Step-by-Step)

### Phase 1: Employee Flow (~3 min)

1. **Login**
   - Email: `john@test.com`  
   - Password: `password123`  
   - Say: *“Employee logs in; any email without ‘manager’ works.”*

2. **Request leave**
   - Leave type: Sick  
   - Start: tomorrow  
   - End: day after  
   - Reason: Doctor appointment  
   - Submit  
   - Say: *“Request shows immediately in leave history as Pending.”*

3. **Leave history**
   - Show table and filters  
   - Say: *“Employee sees all their requests and can filter by status.”*

4. **Attendance**
   - Show stats and table  
   - Say: *“Attendance view with present/absent/leave and check-in/out times.”*

5. **Team calendar**
   - Point to deadlines (red) and leave (green)  
   - Say: *“Shared view of deadlines and approved leave.”*

### Phase 2: Manager Flow (~3 min)

6. **Sign out** → **Login**
   - Email: `manager@company.com`  
   - Password: `password123`  
   - Say: *“Manager view: any email containing ‘manager’.”*

7. **Manager dashboard**
   - Show Mike’s pending request  
   - Point out: *“Low impact” badge, conflict warning (if any)*  
   - Click Approve — button shows "Approving…" for ~1.2s (no toast)  
   - Say: *“Approving updates status and removes from pending list.”*

8. **Workload impact**
   - Show team absence % and progress bars  
   - Say: *“Per-request impact and conflict with project deadlines.”*

9. **Capacity & impact**
   - Show charts and summary  
   - Say: *“Reliability and capacity vs workload over the next 4 weeks.”*

10. **Team calendar**
    - Say: *“Approved leave appears on the calendar.”*

### Phase 3: Quick Recap (~1 min)

11. **Employee + Manager links**
    - Show sidebar and navigation.
12. **Data persistence**
    - Refresh page to show data is still there.

---

## 6. Demo Accounts

| Email | Role | Purpose |
|-------|------|---------|
| `john@test.com` | Employee | John’s leave history (Sick, etc.) |
| `jane@test.com` | Employee | Jane’s leave history (Vacation) |
| `mike@test.com` | Employee | Mike’s leave history + 1 pending request |
| `manager@company.com` | Manager | Access to Manager dashboard and approvals |

**Rule:** Any password works. Role depends only on email.

---

## 7. How to Reset the Demo

To start with fresh data:

1. Open DevTools (F12).
2. Application → Local Storage → your origin.
3. Delete key: `coderelay_mock_store`.
4. Refresh the page.

Data will reset to the initial scenario.

---

## 8. Technical Summary (For Assessor Q&A)

- **Stack:** React 19, Vite 7, Tailwind CSS 4, React Router 7.
- **Architecture:** Client-only, mock services in `frontend/src/services/mockApi.js`.
- **Data:** In-memory + `localStorage` for persistence.
- **Auth:** Mock JWT; role from email pattern.
- **Charts:** Recharts for capacity/workload visuals.

---

## 9. What to Emphasize in the Presentation

1. **Attendance system** — New, separate module with stats and filters.
2. **End-to-end flows** — Employee submit → Manager approve → Calendar update.
3. **Workload impact** — Conflict detection and capacity planning.
4. **UX** — Clear layout, filters, status badges, consistent theme.
5. **Demo-ready** — No backend needed; run and demo immediately.
