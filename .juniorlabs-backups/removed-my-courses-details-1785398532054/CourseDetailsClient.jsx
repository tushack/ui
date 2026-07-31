'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

const courseData = {
  'logical-thinking': {
    title: 'Logical Thinking',
    grade: 'Grade 5',
    status: 'In Progress',
    progress: 65,
    lessons: '18 / 27',
    artwork: '🧠',
    theme: 'mint',
    description: 'Build strong problem-solving skills with fun logic games and puzzles.',
  },
  'python-coding': {
    title: 'Python Coding',
    grade: 'Grade 6',
    status: 'In Progress',
    progress: 40,
    lessons: '12 / 30',
    artwork: '🐍',
    theme: 'blue',
    description: 'Learn Python programming from basics to advanced concepts.',
  },
  'game-development': {
    title: 'Game Development',
    grade: 'Grade 6',
    status: 'Not Started',
    progress: 0,
    lessons: '0 / 24',
    artwork: '🎮',
    theme: 'violet',
    description: 'Create your own games and bring your ideas to life.',
  },
  'cyber-safety': {
    title: 'Cyber Safety',
    grade: 'Grade 5',
    status: 'In Progress',
    progress: 30,
    lessons: '9 / 30',
    artwork: '🛡️',
    theme: 'lavender',
    description: 'Learn how to stay safe and smart in the digital world.',
  },
  'ai-explorer': {
    title: 'AI Explorer',
    grade: 'Grade 7',
    status: 'Not Started',
    progress: 0,
    lessons: '0 / 25',
    artwork: '🤖',
    theme: 'sky',
    description: 'Explore artificial intelligence and learn how it works.',
  },
};

const lessons = [
  ['1.', 'What is Logic?', 'done'],
  ['2.', 'Patterns Around Us', 'done'],
  ['3.', 'Sequence and Order', 'done'],
  ['4.', 'Solve the Pattern', 'done'],
  ['5.', 'Mini Quiz 1', 'done'],
  ['6.', 'Logical Puzzles', 'current'],
  ['7.', 'Real Life Logic', 'locked'],
  ['8.', 'Module 1 Quiz', 'locked'],
  ['9.', 'Challenge Time', 'locked'],
];

function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m15 5-7 7 7 7" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M14 7l5 5-5 5" />
    </svg>
  );
}

export default function CourseDetailsClient({ slug }) {
  const [activeTab, setActiveTab] = useState('Lessons');

  useEffect(() => {
    document.documentElement.classList.add('jlmc-scroll-page');
    document.body.classList.add('jlmc-scroll-page');

    return () => {
      document.documentElement.classList.remove('jlmc-scroll-page');
      document.body.classList.remove('jlmc-scroll-page');
    };
  }, []);

  const course = useMemo(() => {
    return courseData[slug] || courseData['logical-thinking'];
  }, [slug]);

  return (
    <main className="jlmcd-page">
      <header className="jlmcd-header">
        <Link href="/my-courses" aria-label="Back to my courses"><BackIcon /></Link>
        <h1>Course Details</h1>
        <button type="button" aria-label="More course options">⋮</button>
      </header>

      <section className={'jlmcd-hero ' + course.theme}>
        <div className="jlmcd-art" aria-hidden="true">{course.artwork}</div>
        <div>
          <h2>{course.title}</h2>
          <p>{course.grade}</p>
          <span className={course.status === 'Not Started' ? 'jlmc-status neutral' : 'jlmc-status'}>
            {course.status}
          </span>
          <small>{course.description}</small>
        </div>
      </section>

      <section className="jlmcd-stats">
        <article>
          <span>Overall Progress</span>
          <strong>{course.progress}%</strong>
          <div><i style={{ width: course.progress + '%' }} /></div>
        </article>
        <article>
          <span>Lessons</span>
          <strong>{course.lessons}</strong>
        </article>
      </section>

      <nav className="jlmcd-tabs" aria-label="Course information">
        {['Lessons', 'About', 'Resources'].map((tab) => (
          <button
            type="button"
            className={activeTab === tab ? 'is-active' : ''}
            key={tab}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      {activeTab === 'Lessons' ? (
        <section className="jlmcd-lessons">
          <div className="jlmcd-module-heading">
            <h2>Module 1: Basics of Logic</h2>
            <span>7 / 9⌄</span>
          </div>

          <ol>
            {lessons.map((lesson) => (
              <li className={lesson[2]} key={lesson[1]}>
                <span>{lesson[0]}</span>
                <b>{lesson[1]}</b>
                <i aria-hidden="true">
                  {lesson[2] === 'done' ? '✓' : lesson[2] === 'current' ? '▶' : '🔒'}
                </i>
              </li>
            ))}
          </ol>

          <div className="jlmcd-module-heading second">
            <h2>Module 2: Problem Solving</h2>
            <span>6 / 9⌄</span>
          </div>
        </section>
      ) : null}

      {activeTab === 'About' ? (
        <section className="jlmcd-info-panel">
          <h2>About this course</h2>
          <p>{course.description} Lessons include guided activities, quizzes and practical challenges.</p>
        </section>
      ) : null}

      {activeTab === 'Resources' ? (
        <section className="jlmcd-info-panel">
          <h2>Course resources</h2>
          <p>Lesson notes, worksheets and activity files will appear here as they become available.</p>
        </section>
      ) : null}

      <footer className="jlmcd-footer">
        <button type="button">
          {course.progress === 0 ? 'Start Course' : 'Continue Lesson 6'}
          <ArrowIcon />
        </button>
      </footer>
    </main>
  );
}
