import React from 'react';
import { NewsletterBar } from '../NewsletterBar';

export const NewsletterSection: React.FC = () => {
  return (
    <section
      className="stroke-full"
      style={{
        background: '#000000',
        padding: '2.8rem 0',
      }}
    >
      <div className="inner-frame" style={{ padding: '0 3rem' }}>
        <div className="newsletter-box" style={{ padding: '2.6rem 2.5rem' }}>
          <span className="newsletter-corner newsletter-corner--tl" />
          <span className="newsletter-corner newsletter-corner--tr" />
          <span className="newsletter-corner newsletter-corner--bl" />
          <span className="newsletter-corner newsletter-corner--br" />
          <NewsletterBar />
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .newsletter-box {
            padding: 2rem 1.25rem !important;
          }
        }
      `}</style>
    </section>
  );
};
