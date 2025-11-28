import React from 'react';

export default function Person({ name, role }) {
  const initials = name.split(' ').slice(0,2).map(n => n[0]).join('');
  return (
    <div className="style-card" style={{display:'flex',gap:'1rem',alignItems:'center'}}>
      <div style={{width:56,height:56,borderRadius:999,background:'var(--leaf-400)',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:700}}>
        {initials}
      </div>
      <div>
        <div style={{fontWeight:700,color:'var(--leaf-700)'}}>{name}</div>
        <div className="small" style={{marginTop:4}}>{role}</div>
      </div>
    </div>
  );
}
