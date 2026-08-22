import React from 'react';
import { Play, Ticket, Star, Clock, Tag } from 'lucide-react';

export const HeroBanner = ({ movie, onSelectMovie, onWatchTrailer }) => {
  if (!movie) return null;

  return (
    <div style={{
      position: 'relative',
      minHeight: '480px',
      borderRadius: '24px',
      overflow: 'hidden',
      margin: '24px auto',
      maxWidth: '1360px',
      display: 'flex',
      alignItems: 'flex-end',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
      border: '1px solid rgba(255, 255, 255, 0.1)'
    }}>
      {/* Background Image & Gradient */}
      <img
        src={movie.posterUrl}
        alt={movie.title}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'brightness(0.55)',
          transform: 'scale(1.02)'
        }}
      />

      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(0deg, #070a14 0%, rgba(7, 10, 20, 0.85) 45%, rgba(7, 10, 20, 0.2) 100%)'
      }} />

      {/* Hero Content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        padding: '40px 48px',
        maxWidth: '820px'
      }}>
        {/* Badges */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
          <span style={{
            background: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
            color: '#fff',
            fontSize: '0.75rem',
            fontWeight: 800,
            letterSpacing: '0.08em',
            padding: '4px 10px',
            borderRadius: '6px',
            textTransform: 'uppercase'
          }}>
            Featured Premiere
          </span>

          <span className="badge-rating">
            <Star size={14} fill="#fbbf24" color="#fbbf24" />
            {movie.rating || 'PG-13'}
          </span>

          <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#94a3b8', fontSize: '0.85rem' }}>
            <Clock size={14} />
            {movie.duration} mins
          </span>

          <span className="badge-genre">
            {movie.genre}
          </span>
        </div>

        {/* Title */}
        <h1 style={{
          fontSize: '3.2rem',
          fontWeight: 900,
          color: '#ffffff',
          lineHeight: 1.1,
          marginBottom: '14px',
          textShadow: '0 4px 20px rgba(0,0,0,0.8)'
        }}>
          {movie.title}
        </h1>

        {/* Synopsis */}
        <p style={{
          color: '#cbd5e1',
          fontSize: '1.05rem',
          lineHeight: 1.6,
          marginBottom: '24px',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {movie.description}
        </p>

        {/* Cast & Director */}
        <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '28px' }}>
          <span style={{ color: '#e2e8f0', fontWeight: 600 }}>Director:</span> {movie.director} &nbsp;•&nbsp; 
          <span style={{ color: '#e2e8f0', fontWeight: 600 }}> Cast:</span> {movie.cast}
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <button
            onClick={() => onSelectMovie(movie)}
            className="btn-primary"
            style={{ padding: '14px 32px', fontSize: '1.05rem' }}
          >
            <Ticket size={20} />
            Book Tickets (From LKR {movie.basePrice})
          </button>

          <button
            onClick={() => onWatchTrailer(movie)}
            className="btn-secondary"
            style={{ padding: '14px 24px', fontSize: '1.05rem' }}
          >
            <Play size={18} fill="#ffffff" />
            Watch Trailer
          </button>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(245, 158, 11, 0.12)',
            border: '1px solid rgba(245, 158, 11, 0.3)',
            padding: '8px 14px',
            borderRadius: '12px',
            fontSize: '0.85rem',
            color: '#fbbf24'
          }}>
            <Tag size={15} />
            <span>Use code <strong>CINEMA20</strong> for 20% off!</span>
          </div>
        </div>
      </div>
    </div>
  );
};
