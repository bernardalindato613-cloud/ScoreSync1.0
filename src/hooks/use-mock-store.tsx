
"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Event, UserProfile, Score, Result, UserRole } from '@/lib/types';
import { MOCK_EVENTS, MOCK_SCORES, MOCK_USERS } from '@/lib/mock-data';

interface MockStoreContextType {
  events: Event[];
  scores: Score[];
  results: Result[];
  users: UserProfile[];
  currentUser: UserProfile | null;
  addEvent: (event: Event) => void;
  addScore: (score: Score) => void;
  logout: () => void;
  login: (roleOrEmail: string) => UserProfile | null;
  register: (name: string, email: string, role: UserRole) => UserProfile;
  updateResultOnChain: (eventId: string, hash: string) => void;
}

const MockStoreContext = createContext<MockStoreContextType | undefined>(undefined);

// Module-level globals to persist data across re-mounts during the session
let globalEvents = [...MOCK_EVENTS];
let globalScores = [...MOCK_SCORES];
let globalResults: Result[] = [];
let globalUsers = [...MOCK_USERS];

export function MockStoreProvider({ children }: { children: React.ReactNode }) {
  const [events, setEvents] = useState<Event[]>(globalEvents);
  const [scores, setScores] = useState<Score[]>(globalScores);
  const [results, setResults] = useState<Result[]>(globalResults);
  const [users, setUsers] = useState<UserProfile[]>(globalUsers);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('cloudtab_user');
    if (stored) {
      const parsed = JSON.parse(stored);
      // Ensure the user exists in our mock "database"
      const user = globalUsers.find(u => u.uid === parsed.uid);
      if (user) {
        setCurrentUser(user);
      }
    }
  }, []);

  const addEvent = (event: Event) => {
    globalEvents = [event, ...globalEvents];
    setEvents([...globalEvents]);
  };

  const addScore = (score: Score) => {
    if (globalScores.find(s => s.eventId === score.eventId && s.judgeId === score.judgeId)) {
      throw new Error("Score already submitted by this judge.");
    }
    globalScores = [...globalScores, score];
    setScores([...globalScores]);
    computeResult(score.eventId);
  };

  const computeResult = (eventId: string) => {
    const eventScores = globalScores.filter(s => s.eventId === eventId);
    if (eventScores.length === 0) return;
    
    const sum = eventScores.reduce((acc, s) => acc + s.score, 0);
    const average = sum / eventScores.length;
    
    const newResult: Result = {
      eventId,
      average,
      updatedAt: new Date().toISOString(),
    };
    
    const index = globalResults.findIndex(r => r.eventId === eventId);
    if (index >= 0) {
      globalResults[index] = newResult;
    } else {
      globalResults = [...globalResults, newResult];
    }
    setResults([...globalResults]);
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('cloudtab_user');
  };

  const login = (roleOrEmail: string) => {
    const user = globalUsers.find(u => u.role === roleOrEmail || u.email === roleOrEmail);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('cloudtab_user', JSON.stringify(user));
      return user;
    }
    return null;
  };

  const register = (name: string, email: string, role: UserRole) => {
    const newUser: UserProfile = {
      uid: `user-${Date.now()}`,
      name,
      email,
      role
    };
    globalUsers = [...globalUsers, newUser];
    setUsers([...globalUsers]);
    setCurrentUser(newUser);
    localStorage.setItem('cloudtab_user', JSON.stringify(newUser));
    return newUser;
  };

  const updateResultOnChain = (eventId: string, hash: string) => {
    const index = globalResults.findIndex(r => r.eventId === eventId);
    if (index >= 0) {
      globalResults[index] = { ...globalResults[index], onChainHash: hash };
      setResults([...globalResults]);
    }
  };

  return (
    <MockStoreContext.Provider value={{
      events, scores, results, users, currentUser,
      addEvent, addScore, logout, login, register, updateResultOnChain
    }}>
      {children}
    </MockStoreContext.Provider>
  );
}

export function useMockStore() {
  const context = useContext(MockStoreContext);
  if (context === undefined) {
    throw new Error('useMockStore must be used within a MockStoreProvider');
  }
  return context;
}
