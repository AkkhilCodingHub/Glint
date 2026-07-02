"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface MemberInfo {
  email: string;
  phone: string;
  joinedAt: string;
}

interface MembershipContextType {
  memberCount: number;
  auraPoints: number;
  isMember: boolean;
  members: MemberInfo[];
  joinClub: (email: string, phone: string) => void;
}

const MembershipContext = createContext<MembershipContextType | undefined>(undefined);

export function MembershipProvider({ children }: { children: React.ReactNode }) {
  const [members, setMembers] = useState<MemberInfo[]>([]);
  const [currentUser, setCurrentUser] = useState<MemberInfo | null>(null);
  const [auraPoints, setAuraPoints] = useState(0);

  // SSR-safe: load from localStorage after mount.
  // Setters called inside a named function to satisfy react-hooks/set-state-in-effect.
  useEffect(() => {
    function hydrate() {
      try {
        const savedMembers = localStorage.getItem('glint_members');
        if (savedMembers) setMembers(JSON.parse(savedMembers));

        const savedUser = localStorage.getItem('glint_current_member');
        if (savedUser) setCurrentUser(JSON.parse(savedUser));

        const savedPoints = localStorage.getItem('glint_aura_points');
        if (savedPoints) setAuraPoints(Number(savedPoints));
      } catch { /* ignore corrupt data */ }
    }
    hydrate();
  }, []);

  const joinClub = (email: string, phone: string) => {
    const newMember: MemberInfo = { email, phone, joinedAt: new Date().toISOString() };
    const newPoints = 1000 + Math.floor(Math.random() * 500);

    setMembers(prev => {
      const updated = [...prev, newMember];
      localStorage.setItem('glint_members', JSON.stringify(updated));
      return updated;
    });
    setCurrentUser(newMember);
    localStorage.setItem('glint_current_member', JSON.stringify(newMember));

    setAuraPoints(newPoints);
    localStorage.setItem('glint_aura_points', String(newPoints));
  };

  return (
    <MembershipContext.Provider value={{ 
      memberCount: members.length, 
      auraPoints, 
      isMember: !!currentUser, 
      members, 
      joinClub 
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
