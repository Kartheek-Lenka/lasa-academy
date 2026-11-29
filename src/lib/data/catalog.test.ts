import { describe, expect, it } from 'vitest';
import { courses, faqItems, plans, roadmapSteps } from './catalog';
import { exams } from './exams';
import { questions } from './questions';
import { PLACEHOLDERS, footerNav, primaryNav } from './site';
import { getMockTest, mockTests } from './tests';
import { subjects } from './subjects';

describe('local demo content', () => {
  it('uses English-only navigation', () => {
    const hrefs = [...primaryNav, ...footerNav].map((link) => link.href);
    expect(hrefs.some((href) => /^\/(en|te|hi)(\/|$)/.test(href))).toBe(false);
  });

  it('exposes previous papers and materials in the primary navigation', () => {
    expect(primaryNav.map((link) => link.href)).toEqual(
      expect.arrayContaining(['/papers', '/materials']),
    );
  });

  it('keeps official exam details as placeholders', () => {
    expect(exams).toHaveLength(3);
    exams.forEach((exam) => {
      expect(exam.year).toBe(PLACEHOLDERS.year);
      expect(exam.officialPattern).toBe(PLACEHOLDERS.official);
      expect(exam.subjectIds).toEqual(['physics', 'chemistry', 'maths']);
    });
  });

  it('keeps every sample question internally consistent', () => {
    expect(questions.length).toBeGreaterThan(0);
    questions.forEach((question) => {
      expect(question.options).toHaveLength(4);
      expect(question.answerIndex).toBeGreaterThanOrEqual(0);
      expect(question.answerIndex).toBeLessThanOrEqual(3);
      expect(question.explanation.length).toBeGreaterThan(10);
      const subject = subjects.find((item) => item.id === question.subjectId);
      expect(subject?.chapters.some((chapter) => chapter.id === question.chapterId)).toBe(true);
    });
  });

  it('builds every demo test from resolvable questions', () => {
    expect(mockTests.length).toBeGreaterThan(0);
    mockTests.forEach((test) => {
      expect(getMockTest(test.id)).toBe(test);
      expect(test.questionIds.length).toBeGreaterThan(0);
      test.questionIds.forEach((questionId) => {
        expect(questions.some((question) => question.id === questionId)).toBe(true);
      });
    });
  });

  it('never presents paid prices as confirmed', () => {
    courses.forEach((course) => expect(course.price).toBe(PLACEHOLDERS.price));
    plans
      .filter((plan) => plan.id !== 'free')
      .forEach((plan) => {
        expect(plan.price).toBe(PLACEHOLDERS.price);
      });
  });

  it('provides enough content for the supporting pages', () => {
    expect(faqItems.length).toBeGreaterThan(3);
    expect(roadmapSteps.length).toBe(4);
  });
});
