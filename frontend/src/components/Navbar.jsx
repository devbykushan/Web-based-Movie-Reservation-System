import React from 'react';
import { Film, Ticket, User as UserIcon, Shield, LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar = ({ onOpenAuth, onOpenMyBookings, onOpenAdmin, activeTab, setActiveTab }) => {
  const { user, isAuthenticated, isAdmin, role, logout } = useAuth();

  return (
    <nav className="glass" style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      padding: '14px 28px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
    }}>
      {/* Brand Logo */}
      <div 
        onClick={() => setActiveTab('movies')}
        style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
      >
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 20px rgba(99, 102, 241, 0.5)'
        }}>
          <Film color="#ffffff" size={22} />
        </div>
        <div>
          <span className="brand-font" style={{ fontSize: '1.4rem', fontWeight: 800, letterSpacing: '0.04em' }}>
            CINE<span style={{ color: '#6366f1' }}>VISTA</span>
          </span>
          <span style={{ display: 'block', fontSize: '0.65rem', color: '#94a3b8', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: '-4px' }}>
            Premium Cinema
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <button
          onClick={() => setActiveTab('movies')}
          style={{
            background: activeTab === 'movies' ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
            color: activeTab === 'movies' ? '#818cf8' : '#94a3b8',
            border: activeTab === 'movies' ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid transparent',
            padding: '8px 16px',
            borderRadius: '10px',
            fontWeight: 600,
            cursor: 'pointer',
            fontSize: '0.9rem',
            transition: 'all 0.2s'
          }}
        >
          Now Showing
        </button>

        <button
          onClick={() => setActiveTab('experience')}
          style={{
            background: activeTab === 'experience' ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
            color: activeTab === 'experience' ? '#818cf8' : '#94a3b8',
            border: activeTab === 'experience' ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid transparent',
            padding: '8px 16px',
            borderRadius: '10px',
            fontWeight: 600,
            cursor: 'pointer',
            fontSize: '0.9rem',
            transition: 'all 0.2s',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <Sparkles size={16} color="#f59e0b" />
          IMAX & VIP
        </button>

        {isAuthenticated && (
          <button
            onClick={onOpenMyBookings}
            style={{
              background: 'transparent',
              color: '#94a3b8',
              border: '1px solid transparent',
              padding: '8px 16px',
              borderRadius: '10px',
              fontWeight: 600,
              cursor: 'pointer',
              fontSize: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.color = '#fff'}
            onMouseOut={(e) => e.currentTarget.style.color = '#94a3b8'}
          >
            <Ticket size={16} />
            My Bookings
          </button>
        )}

        {isAdmin && (
          <button
            onClick={onOpenAdmin}
            style={{
              background: 'linear-gradient(135deg, rgba(244, 63, 94, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)',
              color: '#f43f5e',
              border: '1px solid rgba(244, 63, 94, 0.4)',
              padding: '8px 16px',
              borderRadius: '10px',
              fontWeight: 600,
              cursor: 'pointer',
              fontSize: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Shield size={16} />
            {role.replace('_', ' ')}
          </button>
        )}
      </div>

      {/* Auth Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {isAuthenticated ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '6px 14px',
              borderRadius: '9999px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: '#6366f1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '0.8rem'
              }}>
                {(user?.fullName || user?.username || 'U').charAt(0).toUpperCase()}
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user?.fullName || user?.username}</span>
            </div>

            <button
              onClick={logout}
              title="Logout"
              className="btn-secondary"
              style={{ padding: '8px 12px', borderRadius: '10px' }}
            >
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <button
            onClick={onOpenAuth}
            className="btn-primary"
          >
            <UserIcon size={16} />
            Sign In / Register
          </button>
        )}
      </div>
    </nav>
  );
};
