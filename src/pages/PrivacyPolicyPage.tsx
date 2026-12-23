import React from 'react';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div style={{ background: '#000', padding: '5.5rem 0 7rem' }}>
      <div className="inner-frame" style={{ padding: '0 2.5rem', maxWidth: '780px', margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', margin: '0 0 2rem', fontWeight: 400, textAlign: 'center' }}>
          Privacy Policy
        </h1>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', lineHeight: 1.72, color: 'rgba(239,232,219,0.86)', display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
          <p>
            Dera Khyber respects your privacy. This policy explains how we handle reservation preferences, newsletter subscriptions, and essential site cookies when you visit our digital home.
          </p>
          <p>
            Information shared during booking inquiries — such as your name, preferred location, party size, and contact details — is used solely to coordinate your dining experience and private events.
          </p>
          <p>
            We never sell guest contact information to third parties. You may unsubscribe from seasonal announcements at any time or contact privacy@derakhybercolumbus.com or (614) 275-2022 with any request.
          </p>
        </div>
      </div>
    </div>
  );
};
