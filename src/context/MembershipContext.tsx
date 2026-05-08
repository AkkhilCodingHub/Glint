"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

interface MembershipContextType {
  memberCount: number;
  auraPoints: number;
  isMember: boolean;
  joinClub: (email: string, phone: string) => void;
}

const MembershipContext = createContext<MembershipContextType | undefined>(undefined);

export function MembershipProvider({ children }: { children: React.ReactNode }) {
  const [memberCount, setMemberCount] = useState(0);
  const [auraPoints, setAuraPoints] = useState(0);
  const [memberInfo, setMemberInfo] = useState<{ email: string; phone: string } | null>(null);

  const joinClub = (email: string, phone: string) => {
    setMemberCount(prev => prev + 1);
    setMemberInfo({ email, phone });
    setAuraPoints(prev => prev + 1000 + Math.floor(Math.random() * 500));
  };

  return (
    <MembershipContext.Provider value={{ memberCount, auraPoints, isMember: !!memberInfo, joinClub }}>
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
