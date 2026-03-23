import { useState, useEffect } from 'react';
import { mockAttendance } from '../services/mockApi';

function Attendance() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const load = () => {
      setLoading(true);
      const data = mockAttendance.getMyAttendance();
      setRecords(data);
      setLoading(false);
    };
    load();
  }, []);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'present':
        return { bg: '#ecfdf5', text: '#166534' };
      case 'absent':
        return { bg: '#fef2f2', text: '#991b1b' };
      case 'leave':
        return { bg: '#fffbeb', text: '#92400e' };
      default:
        return { bg: '#f5f5f4', text: '#44403c' };
    }
  };

  const formatTime = (val) => {
    if (!val) return '—';
    const d = new Date(val);
    return isNaN(d.getTime()) ? '—' : d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const filteredRecords = records.filter((r) => {
    if (filter === 'all') return true;
    return r.status === filter;
  });

  const filterTabs = [
    { value: 'all', label: 'All' },
    { value: 'present', label: 'Present' },
    { value: 'absent', label: 'Absent' },
    { value: 'leave', label: 'Leave' },
  ];

  const stats = [
    { label: 'Total', value: records.length, color: 'var(--color-text)' },
    { label: 'Present', value: records.filter((r) => r.status === 'present').length, color: '#166534' },
    { label: 'Absent', value: records.filter((r) => r.status === 'absent').length, color: '#991b1b' },
    { label: 'Leave', value: records.filter((r) => r.status === 'leave').length, color: '#92400e' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2
          className="text-2xl"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
        >
          Attendance
        </h2>
        <p className="mt-1 text-[15px]" style={{ color: 'var(--color-muted)' }}>
          View your attendance records and status.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="p-4 rounded-lg border transition-shadow hover:shadow-[var(--shadow-hover)]"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div className="text-[13px]" style={{ color: 'var(--color-muted)' }}>
              {stat.label}
            </div>
            <div className="text-xl font-medium mt-0.5" style={{ color: stat.color }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {filterTabs.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className="px-3 py-1.5 text-[14px] font-medium rounded transition-colors"
            style={
              filter === f.value
                ? { backgroundColor: 'var(--color-accent)', color: '#fff' }
                : { backgroundColor: 'var(--color-border)', color: 'var(--color-muted)' }
            }
          >
            {f.label}
          </button>
        ))}
      </div>

      <div
        className="rounded-lg border overflow-hidden"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        {loading ? (
          <div className="px-5 py-12 text-center text-[15px]" style={{ color: 'var(--color-muted)' }}>
            Loading attendance…
          </div>
        ) : (
          <table className="min-w-full">
            <thead>
              <tr style={{ backgroundColor: 'rgba(0,0,0,0.02)' }}>
                <th
                  className="px-5 py-3 text-left text-[12px] font-medium uppercase tracking-wider"
                  style={{ color: 'var(--color-muted)' }}
                >
                  Date
                </th>
                <th
                  className="px-5 py-3 text-left text-[12px] font-medium uppercase tracking-wider"
                  style={{ color: 'var(--color-muted)' }}
                >
                  Status
                </th>
                <th
                  className="px-5 py-3 text-left text-[12px] font-medium uppercase tracking-wider"
                  style={{ color: 'var(--color-muted)' }}
                >
                  Check in
                </th>
                <th
                  className="px-5 py-3 text-left text-[12px] font-medium uppercase tracking-wider"
                  style={{ color: 'var(--color-muted)' }}
                >
                  Check out
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-5 py-10 text-center text-[14px]"
                    style={{ color: 'var(--color-muted)' }}
                  >
                    No attendance records found
                  </td>
                </tr>
              ) : (
                filteredRecords.map((record) => {
                  const sc = getStatusStyle(record.status);
                  return (
                    <tr
                      key={record.id}
                      className="border-t transition-colors hover:bg-black/[0.02]"
                      style={{ borderColor: 'var(--color-border)' }}
                    >
                      <td className="px-5 py-3.5 text-[14px]">{record.date}</td>
                      <td className="px-5 py-3.5">
                        <span
                          className="px-2 py-0.5 text-[12px] font-medium rounded capitalize"
                          style={{ backgroundColor: sc.bg, color: sc.text }}
                        >
                          {record.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-[14px]" style={{ color: 'var(--color-muted)' }}>
                        {formatTime(record.checkInTime)}
                      </td>
                      <td className="px-5 py-3.5 text-[14px]" style={{ color: 'var(--color-muted)' }}>
                        {formatTime(record.checkOutTime)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Attendance;
