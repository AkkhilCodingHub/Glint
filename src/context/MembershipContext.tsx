"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export interface MemberInfo {
  id?: string;
  email: string;
  phone: string;
  joinedAt: string;
  auraPoints?: number;
}

interface MembershipContextType {
  memberCount: number;
  auraPoints: number;
  isMember: boolean;
  members: MemberInfo[];
  joinClub: (email: string, phone: string) => Promise<void>;
  refreshMembers: () => Promise<void>;
}

const MembershipContext = createContext<MembershipContextType | undefined>(undefined);

export function MembershipProvider({ children }: { children: React.ReactNode }) {
  const [members, setMembers] = useState<MemberInfo[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem('glint_members');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [currentUser, setCurrentUser] = useState<MemberInfo | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = localStorage.getItem('glint_current_member');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [auraPoints, setAuraPoints] = useState<number>(() => {
    if (typeof window === 'undefined') return 1000;
    try {
      const saved = localStorage.getItem('glint_aura_points');
      return saved ? Number(saved) : 1000;
    } catch {
      return 1000;
    }
  });

  const fetchMembersFromDb = useCallback(async () => {
    try {
      const res = await fetch('/api/members');
      if (res.ok) {
        const data: MemberInfo[] = await res.json();
        setMembers(data);
      }
    } catch (err) {
      console.error('Failed to load members from database:', err);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch('/api/members');
        if (res.ok && active) {
          const data: MemberInfo[] = await res.json();
          setMembers(data);
        }
      } catch (err) {
        console.error('Failed to load members from database:', err);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const joinClub = async (email: string, phone: string) => {
    const newPoints = 1000 + Math.floor(Math.random() * 500);
    const newMember: MemberInfo = {
      email,
      phone,
      joinedAt: new Date().toISOString(),
      auraPoints: newPoints
    };

    // Update local state and localStorage
    setMembers(prev => {
      const updated = [newMember, ...prev.filter(m => m.email !== email)];
      try {
        localStorage.setItem('glint_members', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    setCurrentUser(newMember);
    setAuraPoints(newPoints);

    try {
      localStorage.setItem('glint_current_member', JSON.stringify(newMember));
      localStorage.setItem('glint_aura_points', String(newPoints));
    } catch {}

    // Persist to MongoDB
    try {
      await fetch('/api/members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, phone, auraPoints: newPoints })
      });
    } catch (err) {
      console.error('Failed to persist member in database:', err);
    }
  };

  return (
    <MembershipContext.Provider value={{ 
      memberCount: Math.max(members.length, 1), 
      auraPoints, 
      isMember: !!currentUser, 
      members, 
      joinClub,
      refreshMembers: fetchMembersFromDb
    }}>
      {children}
    </MembershipContext.Provider>
  );
}

export function useMembership() {
  const context = useContext(MembershipContext);
  if (context === undefined) {
    throw new Error('useMembership must be used within a MembershipProvider');
  }
  return context;
}
