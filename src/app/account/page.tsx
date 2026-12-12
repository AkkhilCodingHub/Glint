"use client";

import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import styles from './account.module.css';
import Image from 'next/image';
import { useMembership } from '@/context/MembershipContext';

const mockPurchaseHistory = [
  { id: 'ORD-2026-001', date: 'May 03, 2026', total: 'Rs. 14,900', status: 'SHIPPED', trackingId: 'BD123456789', carrier: 'BlueDart' },
  { id: 'ORD-2026-003', date: 'May 02, 2026', total: 'Rs. 8,900', status: 'DELIVERED', trackingId: 'DHL987654321', carrier: 'DHL' },
];

export default function AccountPage() {
  const { data: session, status } = useSession();
  const { isMember, auraPoints } = useMembership();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('profile');
  const [trackingId, setTrackingId] = useState('');

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/account/login');
    }
  }, [status, router]);

  if (status === 'loading') {
    return <div className={styles.loading}>Loading...</div>;
  }

  if (!session) return null;

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Tracking functionality for ${trackingId} will be implemented soon with carrier integrations.`);
  };

  return (
    <div className={styles.container}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>MY ACCOUNT</h1>
          <button className={styles.logoutBtn} onClick={() => signOut()}>LOGOUT</button>
        </header>

        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <nav className={styles.nav}>
              <button 
                className={`${styles.navItem} ${activeTab === 'profile' ? styles.navActive : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                Profile Info
              </button>
              <button 
                className={`${styles.navItem} ${activeTab === 'orders' ? styles.navActive : ''}`}
                onClick={() => setActiveTab('orders')}
              >
                Order History
              </button>
              <button 
                className={`${styles.navItem} ${activeTab === 'tracking' ? styles.navActive : ''}`}
                onClick={() => setActiveTab('tracking')}
              >
                Track Product
              </button>
              {(session.user as { role?: string })?.role === 'admin' && (
                <button 
                  className={styles.navItem}
                  onClick={() => router.push('/admin')}
                  style={{ color: '#d0021b', fontWeight: '700' }}
                >
                  ⚙️ Admin Panel
                </button>
              )}
            </nav>
          </aside>

          <main className={styles.content}>
            {activeTab === 'profile' && (
              <section className={styles.section}>
                <h2>Profile Information</h2>
                <div className={styles.profileCard}>
                  <div className={styles.avatar}>
                    {session.user?.image ? (
                      <Image src={session.user.image} alt="User" width={80} height={80} />
                    ) : (
                      <div className={styles.initial}>{session.user?.name?.[0] || 'U'}</div>
                    )}
                  </div>
                  <div className={styles.info}>
                    <p><strong>Name:</strong> {session.user?.name}</p>
                    <p><strong>Email:</strong> {session.user?.email}</p>
                    {isMember && (
                      <div className={styles.membershipBadge}>
                        <span className={styles.badgeLabel}>ELITE MEMBER</span>
                        <span className={styles.badgeValue}>{auraPoints.toLocaleString()} AURA</span>
                      </div>
                    )}
                    {!isMember && (
                      <div className={styles.joinPrompt}>
                        <p>Not a member yet? Join the club to secure your aura.</p>
                        <a href="/members" className={styles.joinBtn}>JOIN THE CLUB</a>
                      </div>
                    )}
                    <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                      <button className={styles.editBtn} style={{ marginTop: 0 }}>Edit Profile</button>
                      {(session.user as { role?: string })?.role === 'admin' && (
                        <button 
                          className={styles.editBtn} 
                          style={{ marginTop: 0, backgroundColor: '#000', color: '#fff' }}
                          onClick={() => router.push('/admin')}
                        >
                          Access Admin Panel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {activeTab === 'orders' && (
              <section className={styles.section}>
                <h2>Order History</h2>
                <div className={styles.tableWrapper}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockPurchaseHistory.map((order) => (
                        <tr key={order.id}>
                          <td>{order.id}</td>
                          <td>{order.date}</td>
                          <td>{order.total}</td>
                          <td>
                            <span className={`${styles.status} ${styles[order.status.toLowerCase()]}`}>
                              {order.status}
                            </span>
                          </td>
                          <td>
                            <button className={styles.viewBtn}>Details</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {activeTab === 'tracking' && (
              <section className={styles.section}>
                <h2>Track Your Product</h2>
                <p className={styles.description}>Enter your tracking ID to get real-time updates on your shipment from BlueDart, DHL, or Delhivery.</p>
                <form className={styles.trackForm} onSubmit={handleTrack}>
                  <input 
                    type="text" 
                    placeholder="Enter Tracking ID (e.g. BD123456789)" 
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value)}
                    required
                  />
                  <button type="submit">TRACK SHIPMENT</button>
                </form>
                
                <div className={styles.recentTracking}>
                  <h3>Recent Shipments</h3>
                  {mockPurchaseHistory.filter(o => o.trackingId).map(order => (
                    <div key={order.id} className={styles.trackingCard}>
                      <div className={styles.trackInfo}>
                        <p><strong>{order.carrier}</strong>: {order.trackingId}</p>
                        <p className={styles.trackOrder}>Order {order.id}</p>
                      </div>
                      <a href="#" className={styles.trackLink}>Track on Carrier Site</a>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
