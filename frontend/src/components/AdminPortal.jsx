import React, { useState, useEffect } from 'react';
import { X, Film, Plus, Trash2, Tag, Users, Shield, CheckCircle, BarChart3, Clock, DollarSign } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const AdminPortal = ({ onClose, onRefreshData }) => {
  const { role } = useAuth();
  const [activeTab, setActiveTab] = useState(
    role === 'MARKETING_MANAGER' ? 'coupons' : role === 'USER_MANAGER' ? 'users' : 'movies'
  );

  // States
  const [movies, setMovies] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({ totalMovies: 6, totalBookings: 89, totalUsers: 142, totalPayments: 76 });
  const [loading, setLoading] = useState(false);

  // New Movie Form
  const [showAddMovie, setShowAddMovie] = useState(false);
  const [newMovie, setNewMovie] = useState({
    title: '',
    genre: 'Action',
    duration: 140,
    basePrice: 1200,
    posterUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop',
    rating: 'PG-13',
    director: '',
    cast: '',
    showTimes: '10:00,13:30,17:00,20:30',
    description: ''
  });

  // New Coupon Form
  const [showAddCoupon, setShowAddCoupon] = useState(false);
  const [newCoupon, setNewCoupon] = useState({
    couponCode: '',
    description: '',
    discountType: 'PERCENTAGE',
    discountValue: 15,
    minimumAmount: 1000,
    maximumDiscount: 1000
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const [m, c, u, s] = await Promise.all([
        api.getMovies(),
        api.getCoupons(),
        api.getAdminUsers(),
        api.getAdminStats()
      ]);
      setMovies(m || []);
      setCoupons(c || []);
      setUsers(u || []);
      if (s) setStats(s);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateMovie = async (e) => {
    e.preventDefault();
    try {
      await api.createMovie(newMovie);
      setShowAddMovie(false);
      loadData();
      if (onRefreshData) onRefreshData();
    } catch (err) {
      alert('Failed to save movie: ' + err.message);
    }
  };

  const handleDeleteMovie = async (id) => {
    if (!window.confirm('Delete this movie screening?')) return;
    try {
      await api.deleteMovie(id);
      loadData();
      if (onRefreshData) onRefreshData();
    } catch (err) {
      alert('Delete failed: ' + err.message);
    }
  };

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    try {
      await api.createCoupon({
        ...newCoupon,
        couponCode: newCoupon.couponCode.toUpperCase()
      });
      setShowAddCoupon(false);
      loadData();
    } catch (err) {
      alert('Coupon creation failed: ' + err.message);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        style={{ width: '1080px', maxWidth: '96vw', padding: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          padding: '20px 28px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(15, 23, 42, 0.98)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Shield color="#ffffff" size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff' }}>
                Management Portal
              </h3>
              <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                Logged in as <strong style={{ color: '#f43f5e' }}>{role.replace('_', ' ')}</strong>
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => setActiveTab('movies')}
              style={{
                background: activeTab === 'movies' ? '#6366f1' : 'rgba(255, 255, 255, 0.05)',
                color: activeTab === 'movies' ? '#fff' : '#94a3b8',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              🎬 Movies
            </button>
            <button
              onClick={() => setActiveTab('coupons')}
              style={{
                background: activeTab === 'coupons' ? '#6366f1' : 'rgba(255, 255, 255, 0.05)',
                color: activeTab === 'coupons' ? '#fff' : '#94a3b8',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              🎟️ Coupons
            </button>
            <button
              onClick={() => setActiveTab('users')}
              style={{
                background: activeTab === 'users' ? '#6366f1' : 'rgba(255, 255, 255, 0.05)',
                color: activeTab === 'users' ? '#fff' : '#94a3b8',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              👥 Customers
            </button>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#94a3b8',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Overview Stat Counters */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '16px',
          padding: '24px 28px 0',
          background: '#0a0f1d'
        }}>
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: '12px', padding: '14px 18px' }}>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block' }}>TOTAL SCREENINGS</span>
            <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#818cf8' }}>{stats.totalMovies}</span>
          </div>

          <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: '12px', padding: '14px 18px' }}>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block' }}>TOTAL RESERVATIONS</span>
            <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#34d399' }}>{stats.totalBookings}</span>
          </div>

          <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: '12px', padding: '14px 18px' }}>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block' }}>REGISTERED USERS</span>
            <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fbbf24' }}>{stats.totalUsers}</span>
          </div>

          <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: '12px', padding: '14px 18px' }}>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block' }}>CONFIRMED PAYMENTS</span>
            <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f43f5e' }}>{stats.totalPayments}</span>
          </div>
        </div>

        {/* Content Body */}
        <div style={{ padding: '24px 28px', background: '#0a0f1d' }}>
          {/* TAB 1: MOVIES */}
          {activeTab === 'movies' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h4 style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 700 }}>Active Screenings</h4>
                <button
                  onClick={() => setShowAddMovie(!showAddMovie)}
                  className="btn-primary"
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  <Plus size={16} />
                  {showAddMovie ? 'Cancel' : 'Add New Movie'}
                </button>
              </div>

              {/* Add Movie Form */}
              {showAddMovie && (
                <form onSubmit={handleCreateMovie} style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(99, 102, 241, 0.3)',
                  borderRadius: '14px',
                  padding: '20px',
                  marginBottom: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '12px' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: '#94a3b8' }}>MOVIE TITLE</label>
                      <input
                        type="text"
                        required
                        value={newMovie.title}
                        onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
                        style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px', color: '#fff' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: '#94a3b8' }}>GENRE</label>
                      <input
                        type="text"
                        required
                        value={newMovie.genre}
                        onChange={(e) => setNewMovie({ ...newMovie, genre: e.target.value })}
                        style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px', color: '#fff' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: '#94a3b8' }}>BASE PRICE (LKR)</label>
                      <input
                        type="number"
                        required
                        value={newMovie.basePrice}
                        onChange={(e) => setNewMovie({ ...newMovie, basePrice: parseFloat(e.target.value) })}
                        style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px', color: '#fff' }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 2fr', gap: '12px' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: '#94a3b8' }}>DURATION (MINS)</label>
                      <input
                        type="number"
                        required
                        value={newMovie.duration}
                        onChange={(e) => setNewMovie({ ...newMovie, duration: parseInt(e.target.value) })}
                        style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px', color: '#fff' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: '#94a3b8' }}>RATING (PG-13, R)</label>
                      <input
                        type="text"
                        value={newMovie.rating}
                        onChange={(e) => setNewMovie({ ...newMovie, rating: e.target.value })}
                        style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px', color: '#fff' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: '#94a3b8' }}>SHOWTIMES (COMMA-SEPARATED)</label>
                      <input
                        type="text"
                        value={newMovie.showTimes}
                        onChange={(e) => setNewMovie({ ...newMovie, showTimes: e.target.value })}
                        style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px', color: '#fff' }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', color: '#94a3b8' }}>POSTER IMAGE URL</label>
                    <input
                      type="text"
                      value={newMovie.posterUrl}
                      onChange={(e) => setNewMovie({ ...newMovie, posterUrl: e.target.value })}
                      style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px', color: '#fff' }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', color: '#94a3b8' }}>SYNOPSIS</label>
                    <textarea
                      rows="2"
                      value={newMovie.description}
                      onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
                      style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px', color: '#fff' }}
                    />
                  </div>

                  <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', padding: '10px 24px' }}>
                    Save & Publish Screening
                  </button>
                </form>
              )}

              {/* Movies Table */}
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: '#94a3b8' }}>
                      <th style={{ padding: '12px 8px' }}>POSTER</th>
                      <th style={{ padding: '12px 8px' }}>TITLE</th>
                      <th style={{ padding: '12px 8px' }}>GENRE</th>
                      <th style={{ padding: '12px 8px' }}>PRICE</th>
                      <th style={{ padding: '12px 8px' }}>SHOWTIMES</th>
                      <th style={{ padding: '12px 8px', textAlign: 'right' }}>ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {movies.map((m) => (
                      <tr key={m.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)', color: '#e2e8f0' }}>
                        <td style={{ padding: '8px' }}>
                          <img src={m.posterUrl} alt="" style={{ width: '38px', height: '52px', objectFit: 'cover', borderRadius: '6px' }} />
                        </td>
                        <td style={{ padding: '8px', fontWeight: 700, color: '#fff' }}>{m.title}</td>
                        <td style={{ padding: '8px', color: '#a5b4fc' }}>{m.genre}</td>
                        <td style={{ padding: '8px' }}>LKR {m.basePrice}</td>
                        <td style={{ padding: '8px', fontSize: '0.75rem', color: '#94a3b8' }}>{m.showTimes}</td>
                        <td style={{ padding: '8px', textAlign: 'right' }}>
                          <button
                            onClick={() => handleDeleteMovie(m.id)}
                            style={{ background: 'transparent', border: 'none', color: '#f87171', cursor: 'pointer', padding: '6px' }}
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: COUPONS */}
          {activeTab === 'coupons' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h4 style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 700 }}>Marketing Promo Codes</h4>
                <button
                  onClick={() => setShowAddCoupon(!showAddCoupon)}
                  className="btn-primary"
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  <Plus size={16} />
                  {showAddCoupon ? 'Cancel' : 'Create Promo Code'}
                </button>
              </div>

              {/* Add Coupon Form */}
              {showAddCoupon && (
                <form onSubmit={handleCreateCoupon} style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                  borderRadius: '14px',
                  padding: '20px',
                  marginBottom: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: '#94a3b8' }}>COUPON CODE (UPPERCASE)</label>
                      <input
                        type="text"
                        required
                        placeholder="SUMMER25"
                        value={newCoupon.couponCode}
                        onChange={(e) => setNewCoupon({ ...newCoupon, couponCode: e.target.value.toUpperCase() })}
                        style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px', color: '#fff' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: '#94a3b8' }}>DISCOUNT TYPE</label>
                      <select
                        value={newCoupon.discountType}
                        onChange={(e) => setNewCoupon({ ...newCoupon, discountType: e.target.value })}
                        style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px', color: '#fff' }}
                      >
                        <option value="PERCENTAGE">Percentage (%)</option>
                        <option value="FIXED_AMOUNT">Fixed Amount (LKR)</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: '#94a3b8' }}>DISCOUNT VALUE</label>
                      <input
                        type="number"
                        required
                        value={newCoupon.discountValue}
                        onChange={(e) => setNewCoupon({ ...newCoupon, discountValue: parseFloat(e.target.value) })}
                        style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px', color: '#fff' }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: '#94a3b8' }}>MINIMUM BOOKING AMOUNT (LKR)</label>
                      <input
                        type="number"
                        value={newCoupon.minimumAmount}
                        onChange={(e) => setNewCoupon({ ...newCoupon, minimumAmount: parseFloat(e.target.value) })}
                        style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px', color: '#fff' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: '#94a3b8' }}>DESCRIPTION</label>
                      <input
                        type="text"
                        placeholder="25% off summer blockbuster tickets"
                        value={newCoupon.description}
                        onChange={(e) => setNewCoupon({ ...newCoupon, description: e.target.value })}
                        style={{ width: '100%', background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', padding: '8px', color: '#fff' }}
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', padding: '10px 24px' }}>
                    Activate Promo Code
                  </button>
                </form>
              )}

              {/* Coupons Table */}
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: '#94a3b8' }}>
                      <th style={{ padding: '12px 8px' }}>CODE</th>
                      <th style={{ padding: '12px 8px' }}>DISCOUNT</th>
                      <th style={{ padding: '12px 8px' }}>MIN SPEND</th>
                      <th style={{ padding: '12px 8px' }}>STATUS</th>
                      <th style={{ padding: '12px 8px' }}>DESCRIPTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {coupons.map((c) => (
                      <tr key={c.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)', color: '#e2e8f0' }}>
                        <td style={{ padding: '10px 8px', fontWeight: 800, color: '#fbbf24' }}>{c.couponCode}</td>
                        <td style={{ padding: '10px 8px' }}>
                          {c.discountType === 'PERCENTAGE' ? `${c.discountValue}%` : `LKR ${c.discountValue}`}
                        </td>
                        <td style={{ padding: '10px 8px' }}>LKR {c.minimumAmount || 0}</td>
                        <td style={{ padding: '10px 8px' }}>
                          <span style={{
                            background: c.active ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                            color: c.active ? '#34d399' : '#f87171',
                            padding: '2px 8px',
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 700
                          }}>
                            {c.active ? 'ACTIVE' : 'INACTIVE'}
                          </span>
                        </td>
                        <td style={{ padding: '10px 8px', color: '#94a3b8', fontSize: '0.8rem' }}>{c.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: USERS */}
          {activeTab === 'users' && (
            <div>
              <h4 style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>Registered Customers</h4>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: '#94a3b8' }}>
                      <th style={{ padding: '12px 8px' }}>ID</th>
                      <th style={{ padding: '12px 8px' }}>FULL NAME</th>
                      <th style={{ padding: '12px 8px' }}>USERNAME</th>
                      <th style={{ padding: '12px 8px' }}>EMAIL</th>
                      <th style={{ padding: '12px 8px' }}>PHONE</th>
                      <th style={{ padding: '12px 8px' }}>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)', color: '#e2e8f0' }}>
                        <td style={{ padding: '10px 8px', color: '#64748b' }}>#{u.id}</td>
                        <td style={{ padding: '10px 8px', fontWeight: 700, color: '#fff' }}>{u.fullName || u.username}</td>
                        <td style={{ padding: '10px 8px', color: '#a5b4fc' }}>@{u.username}</td>
                        <td style={{ padding: '10px 8px' }}>{u.email}</td>
                        <td style={{ padding: '10px 8px', color: '#94a3b8' }}>{u.phoneNumber || 'N/A'}</td>
                        <td style={{ padding: '10px 8px' }}>
                          <span style={{
                            background: 'rgba(16, 185, 129, 0.15)',
                            color: '#34d399',
                            padding: '2px 8px',
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 700
                          }}>
                            {u.status || 'ACTIVE'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
