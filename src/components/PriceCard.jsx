import React from 'react';

export default function PriceCard({ title, inr, usd }){
  return (
    <div className="style-card">
      <div className="small" style={{color:'rgba(10,30,20,0.6)'}}>{title}</div>
      <div style={{marginTop:8,fontWeight:700,color:'var(--leaf-700)'}}>{inr} <span style={{color:'rgba(10,30,20,0.6)',fontWeight:500}}>/ {usd}</span></div>
    </div>
  );
}
