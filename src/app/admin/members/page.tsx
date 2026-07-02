"use client";

import { useState } from 'react';
import styles from '../admin.module.css';
import { useMembership } from '@/context/MembershipContext';

export default function AdminMembers() {
  const { members } = useMembership();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMembers = members.filter(m => 
    m.email.toLowerCase().includes(searchQuery.toLowerCase()) || 
    m.phone.includes(searchQuery)
  );

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Members Club Signups</h1>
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
          <button className={styles.actionBtn} onClick={() => alert('Exporting member list...')}>Export List</button>
        </div>

        {filteredMembers.length > 0 ? (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Email</th>
                <th>Phone Number</th>
                <th>Join Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((member, idx) => (
                <tr key={idx}>
                  <td>{member.email}</td>
                  <td>{member.phone}</td>
                  <td>{new Date(member.joinedAt).toLocaleDateString()} {new Date(member.joinedAt).toLocaleTimeString()}</td>
                  <td>
                    <span className={styles.status} style={{ backgroundColor: 'rgba(0, 255, 163, 0.1)', color: '#00ffa3' }}>
                      ACTIVE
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
