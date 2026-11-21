import React from 'react';
import { Sparkles, Volume2, Eye, Coffee, Award, ShieldCheck } from 'lucide-react';

export const ExperienceView = ({ onBookClick }) => {
  return (
    <div style={{ maxWidth: '1200px', margin: '36px auto 80px', padding: '0 20px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(245, 158, 11, 0.12)',
          border: '1px solid rgba(245, 158, 11, 0.3)',
          color: '#fbbf24',
          padding: '6px 16px',
          borderRadius: '9999px',
          fontSize: '0.85rem',
          fontWeight: 700,
          marginBottom: '16px'
        }}>
          <Sparkles size={16} />
          ULTRA LUXURY CINEMA FORMATS
        </div>
        <h1 style={{ fontSize: '3rem', fontWeight: 900, color: '#ffffff', lineHeight: 1.1 }}>
          The Next Dimension of Cinema
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '1.1rem', maxWidth: '640px', margin: '14px auto 0' }}>
          Immerse your senses in cutting-edge laser projection, three-dimensional Dolby Atmos audio, and five-star VIP lounge seating.
        </p>
      </div>

      {/* Experience Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', marginBottom: '48px' }}>
        {/* IMAX Laser */}
        <div className="glass-card" style={{ padding: '32px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: 'rgba(99, 102, 241, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px'
          }}>
            <Eye size={24} color="#818cf8" />
          </div>
          <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', marginBottom: '10px' }}>
            IMAX® with 4K Laser
          </h3>
          <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6 }}>
            Experience breathtaking clarity, deeper contrast, and the brightest images ever seen on gigantic curved floor-to-ceiling screens.
          </p>
        </div>

        {/* Dolby Atmos */}
        <div className="glass-card" style={{ padding: '32px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: 'rgba(244, 63, 94, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px'
          }}>
            <Volume2 size={24} color="#f43f5e" />
          </div>
          <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', marginBottom: '10px' }}>
            Dolby Atmos® 3D Sound
          </h3>
          <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6 }}>
            Sound that flows around and above you with 64 individual speaker channels. Feel every raindrop, whisper, and explosive roar with pinpoint precision.
          </p>
        </div>

        {/* VIP Gold Class */}
        <div className="glass-card" style={{ padding: '32px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: 'rgba(245, 158, 11, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px'
          }}>
            <Coffee size={24} color="#fbbf24" />
          </div>
          <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', marginBottom: '10px' }}>
            VIP Gold Class Lounge
          </h3>
          <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6 }}>
            Motorized leather recliners, personal blankets, curated gourmet dining, and in-seat butler service for the most refined movie night.
          </p>
        </div>
      </div>

      {/* CTA banner */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(244, 63, 94, 0.2) 100%)',
        border: '1px solid rgba(99, 102, 241, 0.3)',
        borderRadius: '20px',
        padding: '36px 40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff' }}>
            Ready for the Ultimate Premiere?
          </h3>
          <p style={{ color: '#cbd5e1', fontSize: '0.95rem', marginTop: '4px' }}>
            Select any showing and upgrade to VIP Lounge seating during seat selection.
          </p>
        </div>

        <button
          onClick={onBookClick}
          className="btn-primary"
          style={{ padding: '14px 32px', fontSize: '1rem' }}
        >
          Explore All Movies
        </button>
      </div>
    </div>
  );
};
