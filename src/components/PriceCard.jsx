import React from 'react';

export default function PriceCard({ title, inr, usd }){
  return (
    <div className="price">
      <div className="price-label">{title}</div>
      <div className="price-amount">
        {inr}
        <span className="alt">or {usd}</span>
      </div>
    </div>
  );
}
