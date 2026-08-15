'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import StudentSidebar from '../../../components/StudentSidebar';

const COURSE_DATA = {
  'logical-thinking': {
    title: 'Logical Thinking',
    grade: 'Grade 5',
    age: 'Ages 10–11',
    lessons: 24,
    games: 8,
    quizzes: 6,
    originalPrice: 999,
    price: 499,
    image: '/assets/course-overview-hero.png',
  },
  'python-coding': {
    title: 'Python Coding',
    grade: 'Grade 6',
    age: 'Ages 11–12',
    lessons: 30,
    games: 8,
    quizzes: 7,
    originalPrice: 1199,
    price: 599,
    image: '/assets/course-overview-game-3.png',
  },
  'game-development': {
    title: 'Game Development',
    grade: 'Grade 6',
    age: 'Ages 11–12',
    lessons: 24,
    games: 10,
    quizzes: 5,
    originalPrice: 1199,
    price: 599,
    image: '/assets/course-overview-game-1.png',
  },
  'cyber-safety': {
    title: 'Cyber Safety',
    grade: 'Grade 5',
    age: 'Ages 10–11',
    lessons: 30,
    games: 7,
    quizzes: 6,
    originalPrice: 999,
    price: 499,
    image: '/assets/course-overview-game-4.png',
  },
};

const children = [
  {
    id: 'aryan',
    name: 'Aryan Sharma',
    grade: 'Grade 5',
    badge: '78% Progress',
    badgeClass: 'green',
    courses: '25 Courses',
    initials: 'AS',
    avatarClass: 'blue',
  },
  {
    id: 'siya',
    name: 'Siya Sharma',
    grade: 'Grade 3',
    badge: '65% Progress',
    badgeClass: 'green',
    courses: '18 Courses',
    initials: 'SS',
    avatarClass: 'pink',
  },
  {
    id: 'vivaan',
    name: 'Vivaan Sharma',
    grade: 'Grade 1',
    badge: 'Just Getting Started',
    badgeClass: 'orange',
    courses: '6 Courses',
    initials: 'VS',
    avatarClass: 'purple',
  },
  {
    id: 'anaya',
    name: 'Anaya Sharma',
    grade: 'Kindergarten',
    badge: 'Beginner',
    badgeClass: 'blue',
    courses: '3 Courses',
    initials: 'AN',
    avatarClass: 'rose',
  },
];

const courseCards = [
  {
    id: 'logical-thinking',
    title: 'Logical Thinking',
    grade: 'Grade 5',
    age: 'Ages 10–11',
    originalPrice: 999,
    price: 499,
    image: '/assets/course-overview-hero.png',
  },
  {
    id: 'math-wizard',
    title: 'Math Wizard',
    grade: 'Grade 4',
    age: 'Ages 9–10',
    originalPrice: 799,
    price: 399,
    image: '/assets/course-overview-game-6.png',
  },
  {
    id: 'coding-basics',
    title: 'Coding Basics',
    grade: 'Grade 6',
    age: 'Ages 11–12',
    originalPrice: 1599,
    price: 799,
    image: '/assets/course-overview-game-3.png',
  },
  {
    id: 'science-explorers',
    title: 'Science Explorers',
    grade: 'Grade 5',
    age: 'Ages 10–11',
    originalPrice: 1499,
    price: 749,
    image: '/assets/course-overview-game-5.png',
  },
  {
    id: 'english-express',
    title: 'English Express',
    grade: 'Grade 3',
    age: 'Ages 8–9',
    originalPrice: 749,
    price: 374,
    image: '/assets/course-overview-game-4.png',
  },
];

function Icon({ name, size = 20 }) {
  const p = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (name) {
    case 'search':
      return <svg {...p}><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>;
    case 'star':
      return <svg {...p}><path d="m12 3 2.5 5.1 5.6.8-4.1 4 1 5.6-5-2.7-5 2.7 1-5.6-4.1-4 5.6-.8L12 3Z"/></svg>;
    case 'bell':
      return <svg {...p}><path d="M6 9a6 6 0 0 1 12 0c0 6 2.4 7 2.4 7H3.6S6 15 6 9Z"/><path d="M9.5 19a2.8 2.8 0 0 0 5 0"/></svg>;
    case 'down':
      return <svg {...p}><path d="m7 9 5 5 5-5"/></svg>;
    case 'right':
      return <svg {...p}><path d="m9 6 6 6-6 6"/></svg>;
    case 'home':
      return <svg {...p}><path d="m3 11 9-8 9 8"/><path d="M5.5 10v10h13V10M9 20v-6h6v6"/></svg>;
    case 'cart':
      return <svg {...p}><path d="M3 4h2l2 11h10l2-7H7"/><circle cx="9" cy="19" r="1"/><circle cx="17" cy="19" r="1"/></svg>;
    case 'users':
      return <svg {...p}><circle cx="9" cy="8" r="3"/><path d="M3.5 19c.6-4 2.4-6 5.5-6s4.9 2 5.5 6"/><circle cx="17" cy="9" r="2.3"/><path d="M15.5 14.2c3.1-.8 5.1.7 5.8 3.8"/></svg>;
    case 'check':
      return <svg {...p}><path d="m5 12 4 4L19 6"/></svg>;
    case 'info':
      return <svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 10v6M12 7h.1"/></svg>;
    case 'book':
      return <svg {...p}><path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H20v16H7.5A3.5 3.5 0 0 0 4 21.5Z"/><path d="M4 5.5v16M8 6h8"/></svg>;
    case 'game':
      return <svg {...p}><path d="M8 8h8c3.5 0 5.8 2.7 5 6.1l-.7 3c-.5 2.1-3.2 2.7-4.5 1l-1.5-2h-4.6l-1.5 2c-1.3 1.7-4 .9-4.5-1l-.7-3C2.2 10.7 4.5 8 8 8Z"/><path d="M7 12v4M5 14h4M16.5 13h.1M19 15h.1"/></svg>;
    case 'quiz':
      return <svg {...p}><rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9.8 9a2.2 2.2 0 1 1 3.4 1.8c-.9.6-1.2 1.1-1.2 2M12 16h.1"/></svg>;
    case 'shield':
      return <svg {...p}><path d="M12 3 5.5 6v5.8c0 4.7 2.8 7.9 6.5 9.2 3.7-1.3 6.5-4.5 6.5-9.2V6L12 3Z"/><path d="m9.5 11.8 1.6 1.6 3.6-3.8"/></svg>;
    case 'rocket':
      return <svg {...p}><path d="M14 4c3-2 5-1 6 0 1 1 2 3 0 6l-6 6-6-6 6-6Z"/><path d="m9 15-3 1-2 4 4-2 1-3ZM15 9h.1"/></svg>;
    case 'coupon':
      return <svg {...p}><path d="M4 7h16v10H4V7Z"/><path d="M9 7a3 3 0 0 1-3 3M9 17a3 3 0 0 0-3-3M15 7a3 3 0 0 0 3 3M15 17a3 3 0 0 1 3-3"/><path d="M12 9v6"/></svg>;
    case 'menu':
      return <svg {...p}><path d="M4 7h16M4 12h16M4 17h16"/></svg>;
    case 'close':
      return <svg {...p}><path d="m6 6 12 12M18 6 6 18"/></svg>;
    case 'bag':
      return <svg {...p}><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>;
    default:
      return null;
  }
}

function ChildAvatar({ child, compact = false }) {
  return (
    <span
      className={
        'jlcart-avatar ' +
        child.avatarClass +
        (compact ? ' compact' : '')
      }
      aria-label={child.name}
    >
      {child.initials}
    </span>
  );
}

export default function CartClient({ slug }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedChildren, setSelectedChildren] = useState(['aryan', 'siya']);
  const [selectedCourses, setSelectedCourses] = useState([slug]);
  const [couponInput, setCouponInput] = useState('');
  const [coupon, setCoupon] = useState('WELCOME50');

  useEffect(() => {
    document.documentElement.classList.add('jlcart-scroll-root');
    document.body.classList.add('jlcart-scroll-root');

    return () => {
      document.documentElement.classList.remove('jlcart-scroll-root');
      document.body.classList.remove('jlcart-scroll-root');
    };
  }, []);

  const course = useMemo(
    () => COURSE_DATA[slug] || COURSE_DATA['logical-thinking'],
    [slug]
  );

  const selectedChildObjects = children.filter((child) =>
    selectedChildren.includes(child.id)
  );

  const selectedCourseObjects = courseCards.filter((item) =>
    selectedCourses.includes(item.id)
  );

  const selectedCourse =
    selectedCourseObjects.find((item) => item.id === slug) ||
    selectedCourseObjects[0] ||
    {
      id: slug,
      title: course.title,
      grade: course.grade,
      age: course.age,
      originalPrice: course.originalPrice,
      price: course.price,
      image: course.image,
    };

  const childCount = Math.max(selectedChildren.length, 1);
  const subtotal = selectedCourse.price * childCount;
  const couponDiscount = coupon === 'WELCOME50' ? 100 : 0;
  const total = Math.max(0, subtotal - couponDiscount);

  function toggleChild(id) {
    setSelectedChildren((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id]
    );
  }

  function toggleCourse(id) {
    setSelectedCourses((current) =>
      current.includes(id)
        ? current.length === 1
          ? current
          : current.filter((value) => value !== id)
        : [...current, id]
    );
  }

  function applyCoupon() {
    const value = couponInput.trim().toUpperCase();

    if (value === 'WELCOME50') {
      setCoupon('WELCOME50');
      setCouponInput('');
    }
  }

  return (
    <main className="jlcart-page">
      <StudentSidebar
        prefix="jlcart"
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        openClass="is-open"
        activeClass="is-active"
        navClass="jlcart-side-nav"
        childClass="jlcart-child-card"
        avatarClass="jlcart-sidebar-avatar"
      />

      {sidebarOpen ? (
        <button
          className="jlcart-overlay"
          type="button"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      <section className="jlcart-content">
        <header className="jlcart-mobile-topbar">
          <button
            type="button"
            aria-label="Open navigation"
            onClick={() => setSidebarOpen(true)}
          >
            <Icon name="menu" size={22} />
          </button>

          <Link href="/student-dashboard">
            <Image
              src="/assets/juniorlabs-jl-logo.png"
              alt=""
              width={30}
              height={27}
            />
            <span>JuniorLabs</span>
          </Link>

          <button type="button" aria-label="Notifications">
            <Icon name="bell" size={21} />
            <span>3</span>
          </button>
        </header>

        <header className="jlcart-topbar">
          <label className="jlcart-search">
            <Icon name="search" size={17} />
            <input
              type="search"
              aria-label="Search courses, lessons and games"
              placeholder="Search for courses, lessons, games..."
            />
            <Icon name="search" size={18} />
          </label>

          <div className="jlcart-top-actions">
            <div className="jlcart-xp">
              <Icon name="star" size={18} />
              <strong>2,350 XP</strong>
            </div>

            <button
              className="jlcart-notification"
              type="button"
              aria-label="Notifications"
            >
              <Icon name="bell" size={21} />
              <span>3</span>
            </button>

            <button className="jlcart-profile" type="button">
              <span className="jlcart-profile-avatar">AS</span>
              <span>
                <strong>Arjun</strong>
                <small>Grade 5</small>
              </span>
              <Icon name="down" size={14} />
            </button>
          </div>
        </header>

        <div className="jlcart-workspace">
          <section className="jlcart-main-column">
            <nav className="jlcart-breadcrumb" aria-label="Breadcrumb">
              <Link href="/student-dashboard" aria-label="Dashboard">
                <Icon name="home" size={15} />
              </Link>
              <Link href="/my-courses">Courses</Link>
              <Icon name="right" size={12} />
              <Link href={'/course/' + slug + '?purchased=0'}>
                {course.title}
              </Link>
              <Icon name="right" size={12} />
              <span>Add to Cart</span>
            </nav>

            <section className="jlcart-heading">
              <div>
                <h1>Add Course to Cart</h1>
                <p>
                  Choose one or more children and the course you want to purchase.
                </p>
              </div>

              <div className="jlcart-heading-art" aria-hidden="true">
                <span className="jlcart-cart-outline">
                  <Icon name="cart" size={82} />
                </span>
                <Image
                  src="/assets/course-overview-brain.png"
                  alt=""
                  width={86}
                  height={78}
                />
              </div>
            </section>

            <section className="jlcart-children-card">
              <header>
                <div>
                  <span><Icon name="users" size={20} /></span>
                  <h2>Your Children (4 total)</h2>
                </div>
                <b>{selectedChildren.length} selected</b>
              </header>

              <div className="jlcart-children-grid">
                {children.map((child) => {
                  const selected = selectedChildren.includes(child.id);

                  return (
                    <button
                      type="button"
                      className={
                        selected
                          ? 'jlcart-child-select is-selected'
                          : 'jlcart-child-select'
                      }
                      key={child.id}
                      onClick={() => toggleChild(child.id)}
                      aria-pressed={selected}
                    >
                      <span className="jlcart-select-box">
                        {selected ? <Icon name="check" size={14} /> : null}
                      </span>

                      <ChildAvatar child={child} />

                      <strong>{child.name}</strong>
                      <small>{child.grade}</small>

                      <span className={'jlcart-progress-badge ' + child.badgeClass}>
                        {child.badge}
                      </span>

                      <em>{child.courses}</em>
                    </button>
                  );
                })}
              </div>

              <aside className="jlcart-assignment-note">
                <span><Icon name="info" size={19} /></span>

                <div>
                  <strong>
                    You can assign this course to multiple children during checkout.
                  </strong>
                  <p>
                    Each selected child will get their own progress, achievements,
                    and learning experience.
                  </p>
                </div>

                <span className="jlcart-note-decoration">
                  <Icon name="bag" size={45} />
                </span>
              </aside>
            </section>

            <section className="jlcart-course-section">
              <header>
                <h2>Select Courses to Add</h2>
                <button type="button">View All Courses</button>
              </header>

              <div className="jlcart-course-grid">
                {courseCards.map((item) => {
                  const selected = selectedCourses.includes(item.id);

                  return (
                    <button
                      className={
                        selected
                          ? 'jlcart-course-card is-selected'
                          : 'jlcart-course-card'
                      }
                      type="button"
                      key={item.id}
                      onClick={() => toggleCourse(item.id)}
                      aria-pressed={selected}
                    >
                      <span className="jlcart-course-check">
                        {selected ? <Icon name="check" size={13} /> : null}
                      </span>

                      <span className="jlcart-course-image">
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          sizes="165px"
                        />
                      </span>

                      <strong>{item.title}</strong>

                      <span className="jlcart-course-tags">
                        <i>{item.grade}</i>
                        <i>{item.age}</i>
                      </span>

                      <span className="jlcart-course-price">
                        <del>₹{item.originalPrice}</del>
                        <b>50% OFF</b>
                        <strong>₹{item.price}</strong>
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </section>

          <aside className="jlcart-summary">
            <header>
              <span><Icon name="cart" size={22} /></span>
              <h2>Cart Summary</h2>
            </header>

            <section className="jlcart-summary-course">
              <div className="jlcart-summary-image">
                <Image
                  src={selectedCourse.image}
                  alt=""
                  fill
                  sizes="120px"
                />
              </div>

              <div>
                <h3>{selectedCourse.title}</h3>

                <div className="jlcart-summary-tags">
                  <span>{selectedCourse.grade}</span>
                  <span>{selectedCourse.age}</span>
                </div>

                <p><Icon name="book" size={16} /> {course.lessons} Lessons</p>
                <p><Icon name="game" size={16} /> {course.games} Games</p>
                <p><Icon name="quiz" size={16} /> {course.quizzes} Quizzes</p>
              </div>
            </section>

            <section className="jlcart-selected-row">
              <span>Children Selected</span>
              <b>{selectedChildren.length}</b>

              <div>
                {selectedChildObjects.slice(0, 3).map((child) => (
                  <ChildAvatar child={child} compact key={child.id} />
                ))}
              </div>
            </section>

            <section className="jlcart-pricing">
              <p>
                <span>Original Price</span>
                <del>₹{selectedCourse.originalPrice}</del>
              </p>

              <p className="discount">
                <span>Discount (50% OFF)</span>
                <strong>
                  -₹{selectedCourse.originalPrice - selectedCourse.price}
                </strong>
              </p>

              <p>
                <span>Price per child</span>
                <strong className="green">₹{selectedCourse.price}</strong>
              </p>

              <p className="subtotal">
                <span>Subtotal ({selectedChildren.length || 1} children)</span>
                <strong>₹{subtotal}</strong>
              </p>
            </section>

            <section className="jlcart-coupon">
              <div>
                <Icon name="coupon" size={17} />
                <input
                  value={couponInput}
                  onChange={(event) => setCouponInput(event.target.value)}
                  placeholder="Enter coupon code"
                  aria-label="Coupon code"
                />
              </div>

              <button type="button" onClick={applyCoupon}>
                Apply
              </button>
            </section>

            {coupon ? (
              <div className="jlcart-applied-coupon">
                <span>{coupon} Applied</span>

                <button
                  type="button"
                  aria-label="Remove coupon"
                  onClick={() => setCoupon('')}
                >
                  <Icon name="close" size={13} />
                </button>

                <strong>-₹{couponDiscount}</strong>
              </div>
            ) : null}

            <section className="jlcart-total">
              <span>Total <small>(Incl. taxes)</small></span>
              <strong>₹{total}</strong>
            </section>

            <p className="jlcart-assign-copy">
              You will be assigning this course to {selectedChildren.length || 1}{' '}
              {selectedChildren.length === 1 ? 'child' : 'children'}.
            </p>

            <Link
              className="jlcart-checkout"
              href={'/course/' + slug + '/cart/checkout'}
            >
              <span>Review &amp; Checkout</span>
              <Icon name="right" size={18} />
            </Link>

            <footer>
              <div>
                <span><Icon name="shield" size={18} /></span>
                <p><strong>Secure Checkout</strong><small>100% safe &amp; secure payments</small></p>
              </div>

              <div>
                <span><Icon name="rocket" size={18} /></span>
                <p><strong>Instant Access</strong><small>Start learning right away</small></p>
              </div>
            </footer>
          </aside>
        </div>
      </section>
    </main>
  );
}
