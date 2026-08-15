'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import StudentSidebar from '../components/StudentSidebar';

const courses = [
  { id: 1, title: 'Logical Thinking', child: 'Aryan Sharma', initials: 'AS', tone: 'boy', date: '15 Apr 2024', amount: 499, type: 'logical' },
  { id: 2, title: 'Python Coding', child: 'Ananya Sharma', initials: 'AN', tone: 'girl', date: '12 Mar 2024', amount: 499, type: 'python' },
  { id: 3, title: 'Cyber Safety', child: 'Aryan Sharma', initials: 'AS', tone: 'boy', date: '10 Feb 2024', amount: 499, type: 'cyber' },
  { id: 4, title: 'Math Wizard', child: 'Ananya Sharma', initials: 'AN', tone: 'girl', date: '05 Jan 2024', amount: 499, type: 'math' },
];

function Icon({ name, size = 20 }) {
  const p = { width:size, height:size, viewBox:'0 0 24 24', fill:'none', stroke:'currentColor', strokeWidth:1.8, strokeLinecap:'round', strokeLinejoin:'round', 'aria-hidden':true };
  if (name === 'search') return <svg {...p}><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>;
  if (name === 'bell') return <svg {...p}><path d="M6 9a6 6 0 0 1 12 0c0 6 2.4 7 2.4 7H3.6S6 15 6 9Z"/><path d="M9.5 19a2.8 2.8 0 0 0 5 0"/></svg>;
  if (name === 'menu') return <svg {...p}><path d="M4 7h16M4 12h16M4 17h16"/></svg>;
  if (name === 'course') return <svg {...p}><path d="m3 8.2 9-4.2 9 4.2-9 4.2L3 8.2Z"/><path d="M6.5 10v6.2L12 19l5.5-2.8V10"/></svg>;
  if (name === 'plan') return <svg {...p}><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 9h16m5 4-4 4-2-2"/></svg>;
  if (name === 'check') return <svg {...p}><path d="m7 12 3 3 7-7"/></svg>;
  if (name === 'download') return <svg {...p}><path d="M12 4v10m0 0 3.5-3.5M12 14l-3.5-3.5M5 18v2h14v-2"/></svg>;
  if (name === 'bulb') return <svg {...p}><path d="M8.5 14.5A6 6 0 1 1 15.5 14.5C14.6 15.2 14 16 14 17h-4c0-1-.6-1.8-1.5-2.5Z"/><path d="M10 20h4M10 17h4"/></svg>;
  if (name === 'python') return <svg {...p}><path d="M8 4h5.5A2.5 2.5 0 0 1 16 6.5V10H8a3 3 0 0 0-3 3v1"/><path d="M16 20h-5.5A2.5 2.5 0 0 1 8 17.5V14h8a3 3 0 0 0 3-3v-1"/></svg>;
  if (name === 'shield') return <svg {...p}><path d="M12 3 5 6v5.5c0 4.5 2.7 7.6 7 9.5 4.3-1.9 7-5 7-9.5V6l-7-3Z"/><path d="M9.5 12h5M12 9.5v5"/></svg>;
  return <svg {...p}><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M9 11h.1M12 11h.1M15 11h.1M9 15h.1M12 15h.1M15 15h.1"/></svg>;
}

function Thumb({ type }) {
  const icon = type === 'logical' ? 'bulb' : type === 'python' ? 'python' : type === 'cyber' ? 'shield' : 'math';
  return <span className={'jlbp-thumb ' + type}><Icon name={icon} size={29}/></span>;
}

function invoice(course) {
  const text =
    'JuniorLabs Invoice\n' +
    'Course: ' + course.title + '\n' +
    'Assigned To: ' + course.child + '\n' +
    'Purchase Date: ' + course.date + '\n' +
    'Amount Paid: ₹' + course.amount + '\n' +
    'Payment Status: Paid';

  const blob = new Blob([text], { type:'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = course.title.toLowerCase().replace(/\s+/g,'-') + '-invoice.txt';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function BillingPlansClient() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('jlbp-root');
    document.body.classList.add('jlbp-root');
    return () => {
      document.documentElement.classList.remove('jlbp-root');
      document.body.classList.remove('jlbp-root');
    };
  }, []);

  return (
    <main className="jlbp-page">
      <StudentSidebar
        prefix="jlbp"
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        openClass="is-open"
        activeClass="is-active"
        navClass="jlbp-side-nav"
        childClass="jlbp-child-card"
        avatarClass="jlbp-sidebar-avatar"
      />

      {sidebarOpen && <button className="jlbp-overlay" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}

      <section className="jlbp-content">
        <header className="jlbp-top">
          <div className="jlbp-mobile-nav">
            <button aria-label="Open navigation" onClick={() => setSidebarOpen(true)}><Icon name="menu" size={22}/></button>
            <Link href="/student-dashboard">JuniorLabs</Link>
          </div>

          <div className="jlbp-heading">
            <h1>Billing &amp; Plans</h1>
            <p>View your purchased courses and download invoices.</p>
          </div>

          <label className="jlbp-search">
            <input type="search" placeholder="Search courses..." aria-label="Search courses"/>
            <Icon name="search" size={20}/>
          </label>

          <button className="jlbp-bell" aria-label="Notifications">
            <Icon name="bell" size={22}/>
            <span>3</span>
          </button>

          <button className="jlbp-profile" aria-label="Student profile">AS</button>
        </header>

        <div className="jlbp-workspace">
          <section className="jlbp-stats">
            <article className="jlbp-stat purple">
              <span><Icon name="course" size={42}/></span>
              <div><p>Purchased Courses</p><strong>4</strong></div>
            </article>

            <article className="jlbp-stat green">
              <span><Icon name="plan" size={42}/></span>
              <div><p>Active Plans</p><strong>1</strong></div>
            </article>
          </section>

          <section className="jlbp-card">
            <h2>Purchased Courses</h2>

            <div className="jlbp-head">
              <span>Course</span>
              <span>Assigned To</span>
              <span>Purchase Date</span>
              <span>Amount Paid</span>
              <span>Payment Status</span>
              <span>Invoice</span>
            </div>

            {courses.map((course) => (
              <article className="jlbp-row" key={course.id}>
                <div className="jlbp-cell jlbp-course" data-label="Course">
                  <Thumb type={course.type}/>
                  <strong>{course.title}</strong>
                </div>

                <div className="jlbp-cell jlbp-child" data-label="Assigned To">
                  <span className={'jlbp-avatar ' + course.tone}>{course.initials}</span>
                  <span>{course.child}</span>
                </div>

                <div className="jlbp-cell" data-label="Purchase Date">{course.date}</div>
                <div className="jlbp-cell" data-label="Amount Paid">₹{course.amount}</div>

                <div className="jlbp-cell" data-label="Payment Status">
                  <span className="jlbp-paid"><i><Icon name="check" size={13}/></i>Paid</span>
                </div>

                <div className="jlbp-cell jlbp-invoice" data-label="Invoice">
                  <button onClick={() => invoice(course)}>
                    <Icon name="download" size={17}/>
                    Download Invoice
                  </button>
                </div>
              </article>
            ))}
          </section>
        </div>
      </section>
    </main>
  );
}
