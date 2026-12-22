import React from 'react';

/** "Why S-VYASA" feature box (.home-why-box): PNG icon + label, soft orange glow. */
export function FeatureBox({ icon, label, raised = false }) {
  return (
    <div style={{
      fontFamily: 'var(--font-main)', boxShadow: '0 20px 60px 0 #f3962533',
      backdropFilter: 'blur(20px)', borderRadius: 20, textAlign: 'center',
      padding: '50px 15px', color: 'var(--color-one)', margin: raised ? '60px 0 12px' : '12px 0',
      background: 'var(--color-white)',
    }}>
      <img src={icon} alt="" style={{ width: '35%' }} />
      <h4 style={{ fontSize: 15, fontWeight: 400, margin: '30px 0 0 0', color: 'var(--color-black)' }}>{label}</h4>
    </div>
  );
}
