'use client';

import { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

const avatars = [
  { id: 1, src: '/assets/select-child-arjun.png', label: 'Boy avatar 1' },
  { id: 2, src: '/assets/select-child-ananya.png', label: 'Girl avatar 1' },
  { id: 3, src: '/assets/select-child-vivaan.png', label: 'Boy avatar 2' },
  { id: 4, src: '/assets/select-child-girl-2.png', label: 'Girl avatar 2' },
  { id: 5, src: '/assets/select-child-boy-3.png', label: 'Boy avatar 3' },
  { id: 6, src: '/assets/select-child-girl-3.png', label: 'Girl avatar 3' },
  { id: 7, src: '/assets/select-child-boy-4.png', label: 'Boy avatar 4' },
  { id: 8, src: '/assets/select-child-girl-4.png', label: 'Girl avatar 4' },
  { id: 9, src: '/assets/select-child-boy-5.png', label: 'Boy avatar 5' },
  { id: 10, src: '/assets/select-child-girl-5.png', label: 'Girl avatar 5' },
];

const grades = ['Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10'];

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
    case 'back':
      return <svg {...p}><path d="m15 18-6-6 6-6" /></svg>;

    case 'user':
      return (
        <svg {...p}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
        </svg>
      );

    case 'grade':
      return (
        <svg {...p}>
          <path d="m3 8 9-4 9 4-9 4-9-4Z" />
          <path d="M6 10v5.5c3.2 2.4 8.8 2.4 12 0V10" />
          <path d="M21 8v6" />
        </svg>
      );

    case 'calendar':
      return (
        <svg {...p}>
          <rect x="4" y="5" width="16" height="15" rx="2" />
          <path d="M8 3v4M16 3v4M4 9h16" />
        </svg>
      );

    case 'school':
      return (
        <svg {...p}>
          <path d="M4 20V9l8-4 8 4v11" />
          <path d="M2 20h20M8 20v-5h8v5M8 10h.1M12 10h.1M16 10h.1" />
        </svg>
      );

    case 'image':
      return (
        <svg {...p}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="9" r="1.6" />
          <path d="m4 17 5-5 4 4 2-2 5 5" />
        </svg>
      );

    case 'camera':
      return (
        <svg {...p}>
          <path d="M7 7.5 8.5 5h7L17 7.5h2A2 2 0 0 1 21 9.5v8A2 2 0 0 1 19 19.5H5A2 2 0 0 1 3 17.5v-8a2 2 0 0 1 2-2h2Z" />
          <circle cx="12" cy="13" r="3.5" />
        </svg>
      );

    case 'smile':
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 14.5c1.7 2 5.3 2 7 0M9 9.5h.1M15 9.5h.1" />
        </svg>
      );

    case 'profile':
      return (
        <svg {...p}>
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <circle cx="12" cy="9" r="2.2" />
          <path d="M8.5 15c1.3-2 5.7-2 7 0" />
        </svg>
      );

    case 'check':
      return <svg {...p}><path d="m6 12 4 4 8-9" /></svg>;

    default:
      return null;
  }
}

function AvatarImage({ avatar, selected, onSelect }) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      className={'jlac-avatar' + (selected ? ' is-selected' : '')}
      onClick={onSelect}
      aria-label={'Choose ' + avatar.label}
      aria-pressed={selected}
    >
      {!failed ? (
        <img
          src={avatar.src}
          alt=""
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="jlac-avatar-fallback">
          <Icon name="user" size={28} />
        </span>
      )}

      {selected ? (
        <i className="jlac-avatar-check">
          <Icon name="check" size={12} />
        </i>
      ) : null}
    </button>
  );
}

export default function AddChildClient() {
  const router = useRouter();
  const inputRef = useRef(null);

  const [childName, setChildName] = useState('');
  const [grade, setGrade] = useState('Grade 3');
  const [dob, setDob] = useState('');
  const [school, setSchool] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(1);
  const [uploadedPreview, setUploadedPreview] = useState('');
  const [message, setMessage] = useState('');

  const canSubmit = useMemo(
    () => childName.trim() && grade && dob && school.trim(),
    [childName, grade, dob, school]
  );

  function handleUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setMessage('Please select a JPG or PNG image.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage('Image size must be 5MB or less.');
      return;
    }

    const url = URL.createObjectURL(file);
    setUploadedPreview(url);
    setMessage('');
  }

  function createProfile(event) {
    event.preventDefault();

    if (!canSubmit) {
      setMessage('Please complete all required fields.');
      return;
    }

    try {
      const existing = JSON.parse(
        window.localStorage.getItem('juniorlabs_child_profiles') || '[]'
      );

      existing.push({
        id: 'child-' + Date.now(),
        name: childName.trim(),
        grade,
        dateOfBirth: dob,
        school: school.trim(),
        avatar:
          uploadedPreview ||
          avatars.find((item) => item.id === selectedAvatar)?.src ||
          avatars[0].src,
      });

      window.localStorage.setItem(
        'juniorlabs_child_profiles',
        JSON.stringify(existing)
      );
    } catch (error) {
      console.warn('Could not save child locally.', error);
    }

    router.push('/select-child');
  }

  return (
    <main className="jlac-page">
      <div className="jlac-top-actions">
        <button type="button" onClick={() => router.back()}>
          <Icon name="back" size={20} />
          <span>Back</span>
        </button>

        <button type="button" onClick={() => router.push('/login')}>
          Logout
        </button>
      </div>

      <section className="jlac-panel" aria-labelledby="add-child-title">
        <header className="jlac-heading">
          <h1 id="add-child-title">Add New Child</h1>
          <p>Create a profile to personalize their learning experience.</p>
        </header>

        <form className="jlac-layout" onSubmit={createProfile}>
          <section className="jlac-form-side" aria-label="Child details">
            <label className="jlac-field">
              <span className="jlac-label">
                <Icon name="user" size={20} />
                <b>Child Name</b>
              </span>

              <input
                type="text"
                value={childName}
                onChange={(event) => setChildName(event.target.value)}
                placeholder="Enter child's full name"
                autoComplete="name"
              />
            </label>

            <div className="jlac-field">
              <span className="jlac-label">
                <Icon name="grade" size={21} />
                <b>Class / Grade</b>
              </span>

              <div className="jlac-select-wrap">
                <select
                  value={grade}
                  onChange={(event) => setGrade(event.target.value)}
                  aria-label="Select class or grade"
                >
                  {grades.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div className="jlac-grade-pills" aria-label="Quick grade selection">
                {grades.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={grade === item ? 'is-selected' : ''}
                    onClick={() => setGrade(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <label className="jlac-field">
              <span className="jlac-label">
                <Icon name="calendar" size={20} />
                <b>Date of Birth</b>
              </span>

              <span className="jlac-input-icon">
                <input
                  type="date"
                  value={dob}
                  onChange={(event) => setDob(event.target.value)}
                  aria-label="Select date of birth"
                />
                <Icon name="calendar" size={19} />
              </span>
            </label>

            <label className="jlac-field">
              <span className="jlac-label">
                <Icon name="school" size={20} />
                <b>School Name</b>
              </span>

              <input
                type="text"
                value={school}
                onChange={(event) => setSchool(event.target.value)}
                placeholder="Enter school name"
              />
            </label>

            {message ? (
              <p className="jlac-message" role="alert">{message}</p>
            ) : null}

            <button
              type="submit"
              className="jlac-create-button"
              disabled={!canSubmit}
            >
              <Icon name="profile" size={21} />
              <span>Create Child Profile</span>
            </button>
          </section>

          <section className="jlac-picture-side" aria-label="Profile picture">
            <header className="jlac-picture-heading">
              <span>
                <Icon name="image" size={23} />
              </span>
              <div>
                <h2>Profile Picture</h2>
                <p>Add a photo or choose an avatar</p>
              </div>
            </header>

            <input
              ref={inputRef}
              className="jlac-file-input"
              type="file"
              accept="image/png,image/jpeg"
              onChange={handleUpload}
            />

            <button
              type="button"
              className="jlac-upload"
              onClick={() => inputRef.current?.click()}
            >
              {uploadedPreview ? (
                <img src={uploadedPreview} alt="Selected child preview" />
              ) : (
                <>
                  <span className="jlac-upload-circle">
                    <Icon name="camera" size={31} />
                  </span>
                  <strong>Upload Photo</strong>
                  <small>JPG, PNG (Max. 5MB)</small>
                </>
              )}
            </button>

            <div className="jlac-or">
              <span />
              <b>or</b>
              <span />
            </div>

            <div className="jlac-avatar-heading">
              <Icon name="smile" size={21} />
              <strong>Choose an Avatar</strong>
            </div>

            <div className="jlac-avatar-grid">
              {avatars.map((avatar) => (
                <AvatarImage
                  key={avatar.id}
                  avatar={avatar}
                  selected={!uploadedPreview && selectedAvatar === avatar.id}
                  onSelect={() => {
                    setUploadedPreview('');
                    setSelectedAvatar(avatar.id);
                  }}
                />
              ))}
            </div>
          </section>
        </form>
      </section>
    </main>
  );
}
