"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

interface MembershipContextType {
  memberCount: number;
  auraPoints: number;
  joinClub: () => void;
}

const MembershipContext = createContext<MembershipContextType | undefined>(undefined);

export function MembershipProvider({ children }: { children: React.ReactNode }) {
  const [memberCount, setMemberCount] = useState(0);
  const [auraPoints, setAuraPoints] = useState(0);

  useEffect(() => {
    // Initial animation for aura points if they were to load from somewhere
    // For now just 0
  }, []);

  const joinClub = () => {
    setMemberCount(prev => prev + 1);
    // Increase aura points by a "large" amount for visual impact
    setAuraPoints(prev => prev + 1000 + Math.floor(Math.random() * 500));
  };

  return (
    <MembershipContext.Provider value={{ memberCount, auraPoints, joinClub }}>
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
