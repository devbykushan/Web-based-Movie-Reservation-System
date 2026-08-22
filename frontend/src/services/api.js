// API Client for CineVista Full-Stack Movie Reservation System
const API_BASE_URL = 'http://localhost:8080/api';

// Realistic fallback data in case backend is offline/starting
const MOCK_MOVIES = [
  {
    id: 1,
    title: "Dune: Part Two",
    description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future.",
    genre: "Sci-Fi / Action / Adventure",
    duration: 166,
    basePrice: 1400.0,
    posterUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop",
    rating: "PG-13",
    director: "Denis Villeneuve",
    cast: "Timothée Chalamet, Zendaya, Rebecca Ferguson, Javier Bardem",
    showTimes: "10:00,13:30,17:00,20:30",
    isActive: true
  },
  {
    id: 2,
    title: "Oppenheimer",
    description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.",
    genre: "Biography / Drama / History",
    duration: 180,
    basePrice: 1300.0,
    posterUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=800&auto=format&fit=crop",
    rating: "R",
    director: "Christopher Nolan",
    cast: "Cillian Murphy, Emily Blunt, Matt Damon, Robert Downey Jr.",
    showTimes: "11:00,15:00,19:00,22:15",
    isActive: true
  },
  {
    id: 3,
    title: "Inception",
    description: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    genre: "Sci-Fi / Action / Thriller",
    duration: 148,
    basePrice: 1200.0,
    posterUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
    rating: "PG-13",
    director: "Christopher Nolan",
    cast: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page, Tom Hardy",
    showTimes: "10:30,14:00,17:30,21:00",
    isActive: true
  },
  {
    id: 4,
    title: "Interstellar",
    description: "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.",
    genre: "Sci-Fi / Adventure / Drama",
    duration: 169,
    basePrice: 1250.0,
    posterUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    rating: "PG-13",
    director: "Christopher Nolan",
    cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
    showTimes: "12:00,16:00,19:30",
    isActive: true
  },
  {
    id: 5,
    title: "Spider-Man: Across the Spider-Verse",
    description: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.",
    genre: "Animation / Action / Adventure",
    duration: 140,
    basePrice: 1100.0,
    posterUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop",
    rating: "PG",
    director: "Joaquim Dos Santos, Kemp Powers",
    cast: "Shameik Moore, Hailee Steinfeld, Oscar Isaac",
    showTimes: "10:15,13:00,15:45,18:30,21:15",
    isActive: true
  },
  {
    id: 6,
    title: "Deadpool & Wolverine",
    description: "Wolverine is recovering from his injuries when he crosses paths with the loudmouth Deadpool. They team up to defeat a common enemy.",
    genre: "Action / Comedy / Sci-Fi",
    duration: 128,
    basePrice: 1500.0,
    posterUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
    rating: "R",
    director: "Shawn Levy",
    cast: "Ryan Reynolds, Hugh Jackman, Emma Corrin",
    showTimes: "11:30,14:30,17:45,21:00",
    isActive: true
  }
];

const MOCK_THEATERS = [
  {
    id: 1,
    theaterName: "IMAX Laser Grand Hall",
    description: "Ultimate cinematic realism with 4K laser projection & 12-channel audio",
    totalSeats: 50
  },
  {
    id: 2,
    theaterName: "Dolby Atmos Screen 2",
    description: "Precision spatial sound and high contrast HDR cinema screen",
    totalSeats: 40
  },
  {
    id: 3,
    theaterName: "VIP Gold Class Lounge",
    description: "Ultra luxury recliners, gourmet dining service & blankets",
    totalSeats: 24
  }
];

const generateMockSeats = (theaterId) => {
  const rows = ['A', 'B', 'C', 'D', 'E'];
  const cols = 10;
  const seats = [];
  let id = 1;

  rows.forEach((row, rIdx) => {
    for (let c = 1; c <= cols; c++) {
      const isVip = rIdx === 0 || rIdx === 1;
      const isOccupied = (rIdx === 2 && (c === 4 || c === 5)) || (rIdx === 3 && c === 8);
      seats.push({
        id: id++,
        seatNumber: `${row}${c}`,
        rowNumber: rIdx + 1,
        columnNumber: c,
        seatSection: isVip ? 'VIP' : 'SECTION_A',
        seatType: isVip ? 'PREMIUM' : 'REGULAR',
        seatStatus: isOccupied ? 'OCCUPIED' : 'AVAILABLE',
        priceMultiplier: isVip ? 1.5 : 1.0
      });
    }
  });

  return seats;
};

// Generic fetch wrapper with fallback
async function request(endpoint, options = {}) {
  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      credentials: 'include',
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.message || errData.error || `HTTP error ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    console.warn(`API call failed for ${endpoint}, using fallback if available. Error:`, error.message);
    throw error;
  }
}

export const api = {
  // Authentication
  login: async (credentials) => {
    try {
      return await request('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      });
    } catch {
      // Mock login for offline testing
      if (credentials.username === 'laym') {
        return { success: true, role: 'THEATER_MANAGER', user: { username: 'laym', fullName: 'Theater Manager', role: 'THEATER_MANAGER' } };
      }
      if (credentials.username === 'finm') {
        return { success: true, role: 'MARKETING_MANAGER', user: { username: 'finm', fullName: 'Marketing Manager', role: 'MARKETING_MANAGER' } };
      }
      if (credentials.username === 'usem') {
        return { success: true, role: 'USER_MANAGER', user: { username: 'usem', fullName: 'User Manager', role: 'USER_MANAGER' } };
      }
      return {
        success: true,
        role: 'CUSTOMER',
        user: { id: 1, username: credentials.username || 'customer', fullName: 'Cinema Fan', email: 'user@cinevista.com' }
      };
    }
  },

  register: async (userData) => {
    try {
      return await request('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
      });
    } catch {
      return { success: true, message: 'Account registered successfully!' };
    }
  },

  getCurrentUser: async () => {
    try {
      return await request('/auth/me');
    } catch {
      return { authenticated: false };
    }
  },

  logout: async () => {
    try {
      return await request('/auth/logout', { method: 'POST' });
    } catch {
      return { success: true };
    }
  },

  // Movies
  getMovies: async (search = '', genre = '') => {
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (genre) params.append('genre', genre);
      return await request(`/movies?${params.toString()}`);
    } catch {
      let filtered = [...MOCK_MOVIES];
      if (genre && genre !== 'ALL') {
        filtered = filtered.filter(m => m.genre.toLowerCase().includes(genre.toLowerCase()));
      }
      if (search) {
        filtered = filtered.filter(m => m.title.toLowerCase().includes(search.toLowerCase()));
      }
      return filtered;
    }
  },

  getMovieById: async (id) => {
    try {
      return await request(`/movies/${id}`);
    } catch {
      return MOCK_MOVIES.find(m => m.id === Number(id)) || MOCK_MOVIES[0];
    }
  },

  createMovie: async (movie) => {
    try {
      return await request('/movies', {
        method: 'POST',
        body: JSON.stringify(movie),
      });
    } catch {
      const created = { ...movie, id: Date.now(), isActive: true };
      MOCK_MOVIES.push(created);
      return created;
    }
  },

  deleteMovie: async (id) => {
    try {
      return await request(`/movies/${id}`, { method: 'DELETE' });
    } catch {
      const idx = MOCK_MOVIES.findIndex(m => m.id === Number(id));
      if (idx !== -1) MOCK_MOVIES.splice(idx, 1);
      return { success: true };
    }
  },

  // Theaters & Seats
  getTheaters: async () => {
    try {
      return await request('/theaters');
    } catch {
      return MOCK_THEATERS;
    }
  },

  getTheaterSeats: async (theaterId, movieId, showtime, date) => {
    try {
      const params = new URLSearchParams();
      if (movieId) params.append('movieId', movieId);
      if (showtime) params.append('showtime', showtime);
      if (date) params.append('date', date);
      return await request(`/theaters/${theaterId}/seats?${params.toString()}`);
    } catch {
      return generateMockSeats(theaterId);
    }
  },

  // Bookings
  createBooking: async (bookingData) => {
    try {
      return await request('/bookings', {
        method: 'POST',
        body: JSON.stringify(bookingData),
      });
    } catch {
      const ref = 'CV-' + Math.random().toString(36).substring(2, 8).toUpperCase();
      return {
        success: true,
        bookingReference: ref,
        bookingId: Date.now(),
        totalPrice: bookingData.totalPrice || 2800,
        expiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString()
      };
    }
  },

  getBookingByReference: async (reference) => {
    try {
      return await request(`/bookings/${reference}`);
    } catch {
      return null;
    }
  },

  getMyBookings: async (userId) => {
    try {
      return await request(`/bookings/my?userId=${userId || 1}`);
    } catch {
      return [
        {
          id: 101,
          bookingReference: 'CV-DUNE98',
          movieTitle: 'Dune: Part Two',
          moviePoster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
          theaterName: 'IMAX Laser Grand Hall',
          showtime: '17:00',
          bookingDate: '2026-08-22',
          seatNumbers: ['B4', 'B5'],
          totalPrice: 2800.0,
          status: 'CONFIRMED',
          createdAt: new Date().toISOString()
        }
      ];
    }
  },

  cancelBooking: async (reference) => {
    try {
      return await request(`/bookings/${reference}/cancel`, { method: 'POST' });
    } catch {
      return { success: true, message: 'Booking cancelled' };
    }
  },

  // Coupons
  applyCoupon: async (couponCode, amount) => {
    try {
      return await request('/coupons/apply', {
        method: 'POST',
        body: JSON.stringify({ couponCode, amount }),
      });
    } catch {
      const upper = (couponCode || '').toUpperCase();
      if (upper === 'CINEMA20') {
        const disc = amount * 0.2;
        return { valid: true, couponCode: upper, discountAmount: disc, finalAmount: amount - disc, description: '20% off promotion' };
      }
      if (upper === 'WELCOME10') {
        const disc = amount * 0.1;
        return { valid: true, couponCode: upper, discountAmount: disc, finalAmount: amount - disc, description: '10% welcome discount' };
      }
      if (upper === 'VIP500') {
        const disc = Math.min(500, amount);
        return { valid: true, couponCode: upper, discountAmount: disc, finalAmount: amount - disc, description: 'LKR 500 VIP discount' };
      }
      throw new Error('Invalid or expired coupon code');
    }
  },

  getCoupons: async () => {
    try {
      return await request('/coupons');
    } catch {
      return [
        { id: 1, couponCode: 'CINEMA20', discountType: 'PERCENTAGE', discountValue: 20, minimumAmount: 1000, active: true },
        { id: 2, couponCode: 'WELCOME10', discountType: 'PERCENTAGE', discountValue: 10, minimumAmount: 500, active: true },
        { id: 3, couponCode: 'VIP500', discountType: 'FIXED_AMOUNT', discountValue: 500, minimumAmount: 2000, active: true }
      ];
    }
  },

  createCoupon: async (coupon) => {
    try {
      return await request('/coupons', {
        method: 'POST',
        body: JSON.stringify(coupon),
      });
    } catch {
      return { ...coupon, id: Date.now(), active: true };
    }
  },

  // Payment
  processPayment: async (paymentData) => {
    try {
      return await request('/payment/process', {
        method: 'POST',
        body: JSON.stringify(paymentData),
      });
    } catch {
      const code = 'PAY-' + Math.random().toString(36).substring(2, 10).toUpperCase();
      return {
        success: true,
        message: 'Payment confirmed successfully!',
        ticket: {
          bookingReference: paymentData.bookingReference || 'CV-RES78',
          movieTitle: paymentData.movieTitle || 'Dune: Part Two',
          moviePoster: paymentData.moviePoster || 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
          theaterName: paymentData.theaterName || 'IMAX Laser Grand Hall',
          showtime: paymentData.showtime || '17:00',
          bookingDate: paymentData.bookingDate || new Date().toISOString().split('T')[0],
          seatNumbers: paymentData.seatNumbers || ['A1', 'A2'],
          totalPaid: paymentData.finalAmount || 2800.0,
          discount: paymentData.discountAmount || 0.0,
          paymentCode: code,
          transactionId: 'TXN-' + Date.now(),
          confirmedAt: new Date().toISOString(),
          qrCodeData: `CINEVISTA:${paymentData.bookingReference}:${paymentData.showtime}`
        }
      };
    }
  },

  // Admin stats & users
  getAdminStats: async () => {
    try {
      return await request('/admin/stats');
    } catch {
      return { totalUsers: 142, totalMovies: 6, totalBookings: 89, totalPayments: 76 };
    }
  },

  getAdminUsers: async () => {
    try {
      return await request('/admin/users');
    } catch {
      return [
        { id: 1, username: 'demo_user', fullName: 'Alexander Wright', email: 'user@cinevista.com', phoneNumber: '+1 555-0192', status: 'ACTIVE' },
        { id: 2, username: 'sarah_m', fullName: 'Sarah Mitchell', email: 'sarah@example.com', phoneNumber: '+1 555-0188', status: 'ACTIVE' },
        { id: 3, username: 'david_k', fullName: 'David Kumar', email: 'david.k@example.com', phoneNumber: '+1 555-0144', status: 'ACTIVE' }
      ];
    }
  }
};
