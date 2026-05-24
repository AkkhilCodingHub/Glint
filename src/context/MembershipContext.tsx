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
  const [memberCount, setMemberCount] = useState(0);
  const [auraPoints, setAuraPoints] = useState(0);
  const [members, setMembers] = useState<MemberInfo[]>([]);
  const [currentUser, setCurrentUser] = useState<MemberInfo | null>(null);

  const joinClub = (email: string, phone: string) => {
    const newMember = { email, phone, joinedAt: new Date().toISOString() };
    setMemberCount(prev => prev + 1);
    setMembers(prev => [...prev, newMember]);
    setCurrentUser(newMember);
    setAuraPoints(prev => prev + 1000 + Math.floor(Math.random() * 500));
  };

  return (
    <MembershipContext.Provider value={{ 
      memberCount, 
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
