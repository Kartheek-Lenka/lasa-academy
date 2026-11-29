import { beforeEach, describe, expect, it } from 'vitest';
import {
  clearDemoData,
  loadAttempts,
  loadOrders,
  loadPracticeEvents,
  loadProfile,
  saveAttempt,
  saveOrder,
  savePracticeEvent,
  saveProfile,
} from './demo-store';

beforeEach(() => {
  window.localStorage.clear();
});

describe('demo store', () => {
  it('saves and replaces the local profile', () => {
    expect(loadProfile()).toBeNull();

    saveProfile({
      name: 'Student',
      email: 'student@example.com',
      exam: 'tg-eapcet',
      classGrade: '12',
      dailyHours: 2,
      goal: 'Build a reliable baseline',
      guardianConsent: false,
    });

    expect(loadProfile()).toMatchObject({ name: 'Student', exam: 'tg-eapcet' });
  });

  it('stores attempts newest first and ignores invalid records', () => {
    window.localStorage.setItem('lasa.attempts', JSON.stringify([{ id: 'bad', score: -1 }]));
    expect(loadAttempts()).toEqual([]);

    saveAttempt({
      id: 'attempt-old',
      testId: 'demo-physics-01',
      answers: { 'phy-1': 1 },
      score: 1,
      total: 1,
      secondsTaken: 30,
      submittedAt: '2026-01-01T10:00:00.000Z',
    });
    saveAttempt({
      id: 'attempt-new',
      testId: 'demo-maths-01',
      answers: { 'math-1': 2 },
      score: 1,
      total: 1,
      secondsTaken: 20,
      submittedAt: '2026-01-02T10:00:00.000Z',
    });

    expect(loadAttempts().map((attempt) => attempt.id)).toEqual(['attempt-new', 'attempt-old']);
  });

  it('stores practice events and demo orders', () => {
    savePracticeEvent({
      id: 'practice-1',
      subjectId: 'physics',
      chapterId: 'motion',
      questionId: 'phy-1',
      correct: true,
      completedAt: '2026-01-01T10:00:00.000Z',
    });
    saveOrder({
      id: 'demo_order_1',
      planId: 'plus',
      amountLabel: '[YOUR PRICE]',
      createdAt: '2026-01-01T10:00:00.000Z',
      status: 'demo-complete',
    });

    expect(loadPracticeEvents()).toHaveLength(1);
    expect(loadOrders()).toHaveLength(1);
  });

  it('clears every local demo key', () => {
    saveProfile({
      name: 'Student',
      email: 'student@example.com',
      exam: 'jee-main',
      classGrade: '12',
      dailyHours: 1,
      goal: 'Review',
      guardianConsent: true,
    });
    saveAttempt({
      id: 'attempt-1',
      testId: 'demo-mixed-01',
      answers: {},
      score: 0,
      total: 12,
      secondsTaken: 0,
      submittedAt: '2026-01-01T10:00:00.000Z',
    });

    clearDemoData();

    expect(loadProfile()).toBeNull();
    expect(loadAttempts()).toEqual([]);
    expect(loadPracticeEvents()).toEqual([]);
    expect(loadOrders()).toEqual([]);
  });
});
