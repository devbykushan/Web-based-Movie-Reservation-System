import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { MovieGrid } from './components/MovieGrid';
import { MovieDetailsModal } from './components/MovieDetailsModal';
import { SeatPickerModal } from './components/SeatPickerModal';
import { CheckoutModal } from './components/CheckoutModal';
import { TicketPassModal } from './components/TicketPassModal';
import { MyBookingsModal } from './components/MyBookingsModal';
import { AuthModal } from './components/AuthModal';
import { AdminPortal } from './components/AdminPortal';
import { TrailerModal } from './components/TrailerModal';
import { ExperienceView } from './components/ExperienceView';
import { api } from './services/api';
import { Film, Heart, Shield, Sparkles } from 'lucide-react';

function CineVistaApp() {
  const { isAuthenticated, role } = useAuth();

  // Navigation tab
  const [activeTab, setActiveTab] = useState('movies'); // 'movies' | 'experience'

  // Data states
  const [movies, setMovies] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('ALL');

  // Active Modals & Flow States
  const [selectedMovie, setSelectedMovie] = useState(null); // opens MovieDetailsModal
  const [trailerMovie, setTrailerMovie] = useState(null); // opens TrailerModal
  const [bookingContext, setBookingContext] = useState(null); // opens SeatPickerModal
  const [checkoutContext, setCheckoutContext] = useState(null); // opens CheckoutModal
  const [confirmedTicket, setConfirmedTicket] = useState(null); // opens TicketPassModal
  const [showMyBookings, setShowMyBookings] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showAdminPortal, setShowAdminPortal] = useState(false);

  const fetchMoviesAndTheaters = async () => {
    setLoading(true);
    try {
      const [mList, tList] = await Promise.all([
        api.getMovies(searchQuery, selectedGenre),
        api.getTheaters()
      ]);
      setMovies(mList || []);
      setTheaters(tList || []);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMoviesAndTheaters();
  }, [searchQuery, selectedGenre]);

  const featuredMovie = movies[0] || null;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#070a14' }}>
      {/* Navigation Bar */}
      <Navbar
        onOpenAuth={() => setShowAuthModal(true)}
        onOpenMyBookings={() => setShowMyBookings(true)}
        onOpenAdmin={() => setShowAdminPortal(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main View Area */}
      <main style={{ flex: 1 }}>
        {activeTab === 'experience' ? (
          <ExperienceView onBookClick={() => setActiveTab('movies')} />
        ) : (
          <>
            {/* Featured Blockbuster Banner */}
            {!searchQuery && selectedGenre === 'ALL' && (
              <HeroBanner
                movie={featuredMovie}
                onSelectMovie={(movie) => setSelectedMovie(movie)}
                onWatchTrailer={(movie) => setTrailerMovie(movie)}
              />
            )}

            {/* Movies Catalog & Filters */}
            <MovieGrid
              movies={movies}
              loading={loading}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedGenre={selectedGenre}
              setSelectedGenre={setSelectedGenre}
              onSelectMovie={(movie) => setSelectedMovie(movie)}
            />
          </>
        )}
      </main>

      {/* Modals & Booking Flow Steps */}

      {/* 1. Movie Details & Showtime Selection */}
      {selectedMovie && (
        <MovieDetailsModal
          movie={selectedMovie}
          theaters={theaters}
          onClose={() => setSelectedMovie(null)}
          onWatchTrailer={(movie) => setTrailerMovie(movie)}
          onProceedToSeats={(ctx) => {
            setSelectedMovie(null);
            setBookingContext(ctx);
          }}
        />
      )}

      {/* 2. Interactive Seat Picker */}
      {bookingContext && (
        <SeatPickerModal
          bookingContext={bookingContext}
          onClose={() => setBookingContext(null)}
          onProceedToCheckout={(ctx) => {
            setBookingContext(null);
            setCheckoutContext(ctx);
          }}
        />
      )}

      {/* 3. Checkout & Payment Simulation */}
      {checkoutContext && (
        <CheckoutModal
          checkoutContext={checkoutContext}
          onClose={() => setCheckoutContext(null)}
          onPaymentSuccess={(ticket) => {
            setCheckoutContext(null);
            setConfirmedTicket(ticket);
          }}
        />
      )}

      {/* 4. Confirmed Digital Ticket Pass */}
      {confirmedTicket && (
        <TicketPassModal
          ticket={confirmedTicket}
          onClose={() => setConfirmedTicket(null)}
          onBookMore={() => {
            setConfirmedTicket(null);
            setActiveTab('movies');
          }}
        />
      )}

      {/* 5. Trailer Player Modal */}
      {trailerMovie && (
        <TrailerModal
          movie={trailerMovie}
          onClose={() => setTrailerMovie(null)}
        />
      )}

      {/* 6. My Bookings History */}
      {showMyBookings && (
        <MyBookingsModal
          onClose={() => setShowMyBookings(false)}
          onViewTicket={(ticket) => setConfirmedTicket(ticket)}
        />
      )}

      {/* 7. Sign In / Register Modal */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
        />
      )}

      {/* 8. Admin Management Portal */}
      {showAdminPortal && (
        <AdminPortal
          onClose={() => setShowAdminPortal(false)}
          onRefreshData={fetchMoviesAndTheaters}
        />
      )}

      {/* Footer */}
      <footer style={{
        background: '#040711',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '36px 24px',
        textAlign: 'center',
        color: '#64748b',
        fontSize: '0.85rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '10px' }}>
          <Film size={20} color="#6366f1" />
          <span className="brand-font" style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff' }}>
            CINE<span style={{ color: '#6366f1' }}>VISTA</span>
          </span>
        </div>
        <p style={{ maxWidth: '500px', margin: '0 auto 16px', color: '#94a3b8' }}>
          Web-based Movie Reservation System with real-time seat reservation, discount promotions, and instant digital cinema passes.
        </p>
        <div>
          © 2026 CineVista Cinema Entertainment Group. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CineVistaApp />
    </AuthProvider>
  );
}
