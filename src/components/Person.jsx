import React from 'react';

export default function Person({ name, role }) {
  const initials = name
    .replace(/^(Dr|Prof|Mr|Ms|Mrs)\.?\s+/i, '')
    .split(' ')
    .slice(0, 2)
    .map(n => n[0])
    .join('');

  return (
    <div className="person">
      <div className="person-avatar" aria-hidden="true">{initials}</div>
      <div>
        <div className="person-name">{name}</div>
        <div className="person-role">{role}</div>
      </div>
    </div>
  );
}
