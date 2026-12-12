"use client";

import { useEffect, useState } from 'react';
import styles from '../admin.module.css';

interface MemberRecord {
  id?: string;
  email: string;
  phone: string;
  joinedAt: string;
  auraPoints?: number;
  status?: string;
}

export default function AdminMembers() {
  const [members, setMembers] = useState<MemberRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let active = true;
    async function fetchMembers() {
      try {
        const res = await fetch('/api/members');
        if (res.ok && active) {
          const data = await res.json();
          setMembers(data);
        }
      } catch (err) {
        console.error('Failed to load members:', err);
      } finally {
        if (active) setLoading(false);
      }
    }
    fetchMembers();
    return () => {
      active = false;
    };
  }, []);

  const filteredMembers = members.filter(m => 
    m.email.toLowerCase().includes(searchQuery.toLowerCase()) || 
    m.phone.includes(searchQuery)
  );

  const exportMembersCSV = () => {
    const headers = ['Email', 'Phone Number', 'Join Date', 'Aura Points', 'Status'];
    const rows = filteredMembers.map(m => [
      m.email,
      m.phone,
      new Date(m.joinedAt).toLocaleString(),
      m.auraPoints || 1000,
      m.status || 'ACTIVE'
    ]);
    const csv = [headers, ...rows]
      .map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `glint-members-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Members Club Signups (MongoDB)</h1>
      </header>

      <section className={styles.tableSection}>
        <div className={styles.tableControls}>
          <input 
            type="text" 
            placeholder="Search by email or phone..." 
            className={styles.searchBar} 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className={styles.actionBtn} onClick={exportMembersCSV}>Export List</button>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            Loading members from database...
          </div>
        ) : filteredMembers.length > 0 ? (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Email</th>
                <th>Phone Number</th>
                <th>Join Date</th>
                <th>Aura Points</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((member, idx) => (
                <tr key={idx}>
                  <td>{member.email}</td>
                  <td>{member.phone}</td>
                  <td>{new Date(member.joinedAt).toLocaleDateString()} {new Date(member.joinedAt).toLocaleTimeString()}</td>
                  <td style={{ color: '#d4af37', fontWeight: 'bold' }}>{(member.auraPoints || 1000).toLocaleString()} PTS</td>
                  <td>
                    <span className={styles.status} style={{ backgroundColor: 'rgba(0, 255, 163, 0.1)', color: '#00ffa3' }}>
                      {member.status || 'ACTIVE'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className={styles.emptyState}>
            {searchQuery ? 'No members match your search.' : 'No members have joined the club yet.'}
          </div>
        )}
      </section>
    </>
  );
}
