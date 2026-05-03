"use client";

import { useState, useEffect } from 'react';
import { Event, UserProfile, Score, Result } from '@/lib/types';
import { MOCK_EVENTS, MOCK_SCORES, MOCK_USERS } from '@/lib/mock-data';

// Singleton-ish state for the duration of the session
let globalEvents = [...MOCK_EVENTS];
let globalScores = [...MOCK_SCORES];
let globalResults: Result[] = [];

export function useMockStore() {
  const [events, setEvents] = useState<Event[]>(globalEvents);
  const [scores, setScores] = useState<Score[]>(globalScores);
  const [results, setResults] = useState<Result[]>(globalResults);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    // Initial load
    setEvents(globalEvents);
    setScores(globalScores);
    setResults(globalResults);
    // Auto-login as admin for demo purposes if not set
    if (!currentUser) {
      const stored = localStorage.getItem('cloudtab_user');
      if (stored) {
        setCurrentUser(JSON.parse(stored));
      } else {
        const admin = MOCK_USERS[0];
        setCurrentUser(admin);
        localStorage.setItem('cloudtab_user', JSON.stringify(admin));
      }
    }
  }, []);

  const addEvent = (event: Event) => {
    globalEvents = [event, ...globalEvents];
    setEvents(globalEvents);
  };

  const addScore = (score: Score) => {
    // Prevent duplicates
    if (globalScores.find(s => s.eventId === score.eventId && s.judgeId === score.judgeId)) {
      throw new Error("Score already submitted by this judge.");
    }
    globalScores = [...globalScores, score];
    setScores(globalScores);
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

  const login = (role: string) => {
    const user = MOCK_USERS.find(u => u.role === role) || MOCK_USERS[0];
    setCurrentUser(user);
    localStorage.setItem('cloudtab_user', JSON.stringify(user));
  };

  const updateResultOnChain = (eventId: string, hash: string) => {
    const index = globalResults.findIndex(r => r.eventId === eventId);
    if (index >= 0) {
      globalResults[index] = { ...globalResults[index], onChainHash: hash };
      setResults([...globalResults]);
    }
  };

  return {
    events,
    scores,
    results,
    currentUser,
    addEvent,
    addScore,
    logout,
    login,
    updateResultOnChain
  };
}