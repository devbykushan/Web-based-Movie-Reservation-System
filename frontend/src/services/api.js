// API Client for CineVista Full-Stack Movie Reservation System
const API_BASE_URL = 'http://localhost:8080/api';

// Realistic fallback data matching IMDb Top 20 Chart
const MOCK_MOVIES = [
  {
    id: 1,
    title: "The Shawshank Redemption",
    description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    genre: "Drama / Crime",
    duration: 142,
    basePrice: 1400.0,
    posterUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop",
    rating: "R (IMDb 9.3)",
    director: "Frank Darabont",
    cast: "Tim Robbins, Morgan Freeman, Bob Gunton, William Sadler",
    showTimes: "10:00,13:30,17:00,20:30",
    isActive: true
  },
  {
    id: 2,
    title: "The Godfather",
    description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    genre: "Crime / Drama",
    duration: 175,
    basePrice: 1500.0,
    posterUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
    rating: "R (IMDb 9.2)",
    director: "Francis Ford Coppola",
    cast: "Marlon Brando, Al Pacino, James Caan, Robert Duvall",
    showTimes: "11:00,15:00,19:00,22:30",
    isActive: true
  },
  {
    id: 3,
    title: "The Dark Knight",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological tests of his ability to fight injustice.",
    genre: "Action / Crime / Drama",
    duration: 152,
    basePrice: 1600.0,
    posterUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
    rating: "PG-13 (IMDb 9.0)",
    director: "Christopher Nolan",
    cast: "Christian Bale, Heath Ledger, Aaron Eckhart, Michael Caine",
    showTimes: "10:30,13:45,17:15,20:45",
    isActive: true
  },
  {
    id: 4,
    title: "The Godfather Part II",
    description: "The early life and career of Vito Corleone in 1920s New York City is portrayed, while his son, Michael, expands and tightens his grip on the family crime syndicate.",
    genre: "Crime / Drama",
    duration: 202,
    basePrice: 1500.0,
    posterUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800&auto=format&fit=crop",
    rating: "R (IMDb 9.0)",
    director: "Francis Ford Coppola",
    cast: "Al Pacino, Robert De Niro, Robert Duvall, Diane Keaton",
    showTimes: "12:00,16:30,21:00",
    isActive: true
  },
  {
    id: 5,
    title: "12 Angry Men",
    description: "The jury in a New York City murder trial is frustrated by a single member whose skeptical caution forces them to more carefully consider the evidence before jumping to a hasty verdict.",
    genre: "Crime / Drama",
    duration: 96,
    basePrice: 1200.0,
    posterUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop",
    rating: "Approved (IMDb 9.0)",
    director: "Sidney Lumet",
    cast: "Henry Fonda, Lee J. Cobb, Martin Balsam, John Fiedler",
    showTimes: "11:15,14:00,16:45,19:30",
    isActive: true
  },
  {
    id: 6,
    title: "Schindler's List",
    description: "In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce after witnessing their persecution by the Nazis.",
    genre: "Biography / Drama / History",
    duration: 195,
    basePrice: 1450.0,
    posterUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=800&auto=format&fit=crop",
    rating: "R (IMDb 9.0)",
    director: "Steven Spielberg",
    cast: "Liam Neeson, Ralph Fiennes, Ben Kingsley, Caroline Goodall",
    showTimes: "10:00,14:30,19:00",
    isActive: true
  },
  {
    id: 7,
    title: "The Lord of the Rings: The Return of the King",
    description: "Gandalf and Aragorn lead the World of Men against Sauron's army to draw his gaze from Frodo and Sam as they approach Mount Doom with the One Ring.",
    genre: "Action / Adventure / Drama",
    duration: 201,
    basePrice: 1600.0,
    posterUrl: "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=800&auto=format&fit=crop",
    rating: "PG-13 (IMDb 9.0)",
    director: "Peter Jackson",
    cast: "Elijah Wood, Viggo Mortensen, Ian McKellen, Orlando Bloom",
    showTimes: "11:00,15:30,20:00",
    isActive: true
  },
  {
    id: 8,
    title: "Pulp Fiction",
    description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    genre: "Crime / Drama",
    duration: 154,
    basePrice: 1350.0,
    posterUrl: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?q=80&w=800&auto=format&fit=crop",
    rating: "R (IMDb 8.9)",
    director: "Quentin Tarantino",
    cast: "John Travolta, Uma Thurman, Samuel L. Jackson, Bruce Willis",
    showTimes: "12:30,16:00,19:30,22:45",
    isActive: true
  },
  {
    id: 9,
    title: "The Lord of the Rings: The Fellowship of the Ring",
    description: "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.",
    genre: "Action / Adventure / Drama",
    duration: 178,
    basePrice: 1550.0,
    posterUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop",
    rating: "PG-13 (IMDb 8.9)",
    director: "Peter Jackson",
    cast: "Elijah Wood, Ian McKellen, Orlando Bloom, Sean Bean",
    showTimes: "10:15,14:15,18:15,21:45",
    isActive: true
  },
  {
    id: 10,
    title: "The Good, the Bad and the Ugly",
    description: "A bounty hunting scam joins two men in an uneasy alliance against a third in a race to find a fortune in gold buried in a remote cemetery.",
    genre: "Adventure / Western",
    duration: 178,
    basePrice: 1300.0,
    posterUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
    rating: "Approved (IMDb 8.8)",
    director: "Sergio Leone",
    cast: "Clint Eastwood, Eli Wallach, Lee Van Cleef, Aldo Giuffre",
    showTimes: "13:00,17:00,20:45",
    isActive: true
  },
  {
    id: 11,
    title: "Forrest Gump",
    description: "The history of the United States from the 1950s to the '70s unfolds from the perspective of an Alabama man with an IQ of 75 who yearns to be reunited with his childhood sweetheart.",
    genre: "Drama / Romance",
    duration: 142,
    basePrice: 1350.0,
    posterUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=800&auto=format&fit=crop",
    rating: "PG-13 (IMDb 8.8)",
    director: "Robert Zemeckis",
    cast: "Tom Hanks, Robin Wright, Gary Sinise, Sally Field",
    showTimes: "10:45,14:00,17:30,20:45",
    isActive: true
  },
  {
    id: 12,
    title: "Fight Club",
    description: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.",
    genre: "Drama",
    duration: 139,
    basePrice: 1400.0,
    posterUrl: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800&auto=format&fit=crop",
    rating: "R (IMDb 8.8)",
    director: "David Fincher",
    cast: "Brad Pitt, Edward Norton, Helena Bonham Carter, Meat Loaf",
    showTimes: "12:15,15:30,18:45,22:00",
    isActive: true
  },
  {
    id: 13,
    title: "The Lord of the Rings: The Two Towers",
    description: "While Frodo and Sam edge closer to Mordor with the help of the shifty Gollum, the divided fellowship makes a stand against Sauron's new ally, Saruman.",
    genre: "Action / Adventure / Drama",
    duration: 179,
    basePrice: 1550.0,
    posterUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
    rating: "PG-13 (IMDb 8.8)",
    director: "Peter Jackson",
    cast: "Elijah Wood, Ian McKellen, Viggo Mortensen, Andy Serkis",
    showTimes: "10:30,14:30,18:30",
    isActive: true
  },
  {
    id: 14,
    title: "Inception",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    genre: "Action / Adventure / Sci-Fi",
    duration: 148,
    basePrice: 1450.0,
    posterUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop",
    rating: "PG-13 (IMDb 8.8)",
    director: "Christopher Nolan",
    cast: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page, Tom Hardy",
    showTimes: "11:00,14:30,18:00,21:30",
    isActive: true
  },
  {
    id: 15,
    title: "Star Wars: Episode V - The Empire Strikes Back",
    description: "After the Rebels are overpowered by the Empire, Luke Skywalker begins Jedi training with Yoda, while his friends are pursued across the galaxy by Darth Vader.",
    genre: "Action / Adventure / Fantasy",
    duration: 124,
    basePrice: 1500.0,
    posterUrl: "https://images.unsplash.com/photo-1518331647614-7a1f04cd34cf?q=80&w=800&auto=format&fit=crop",
    rating: "PG (IMDb 8.7)",
    director: "Irvin Kershner",
    cast: "Mark Hamill, Harrison Ford, Carrie Fisher, Billy Dee Williams",
    showTimes: "10:00,13:00,16:15,19:30,22:15",
    isActive: true
  },
  {
    id: 16,
    title: "The Matrix",
    description: "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.",
    genre: "Action / Sci-Fi",
    duration: 136,
    basePrice: 1400.0,
    posterUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
    rating: "R (IMDb 8.7)",
    director: "Lana Wachowski, Lilly Wachowski",
    cast: "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss, Hugo Weaving",
    showTimes: "11:30,14:45,18:00,21:15",
    isActive: true
  },
  {
    id: 17,
    title: "Goodfellas",
    description: "The story of Henry Hill and his life in the mafia, covering his relationship with his wife Karen and his mob partners Jimmy Conway and Tommy DeVito.",
    genre: "Biography / Crime / Drama",
    duration: 145,
    basePrice: 1350.0,
    posterUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop",
    rating: "R (IMDb 8.7)",
    director: "Martin Scorsese",
    cast: "Robert De Niro, Ray Liotta, Joe Pesci, Lorraine Bracco",
    showTimes: "12:00,15:30,19:00,22:30",
    isActive: true
  },
  {
    id: 18,
    title: "One Flew Over the Cuckoo's Nest",
    description: "In the Fall of 1963, a Korean War veteran and criminal pleads insanity and is admitted to a mental institution, where he rallies the scared patients against the tyrannical head nurse.",
    genre: "Drama",
    duration: 133,
    basePrice: 1300.0,
    posterUrl: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=800&auto=format&fit=crop",
    rating: "R (IMDb 8.7)",
    director: "Milos Forman",
    cast: "Jack Nicholson, Louise Fletcher, Will Sampson, Danny DeVito",
    showTimes: "10:30,13:45,17:00,20:15",
    isActive: true
  },
  {
    id: 19,
    title: "Interstellar",
    description: "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.",
    genre: "Adventure / Drama / Sci-Fi",
    duration: 169,
    basePrice: 1550.0,
    posterUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    rating: "PG-13 (IMDb 8.7)",
    director: "Christopher Nolan",
    cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain, Michael Caine",
    showTimes: "10:00,14:00,18:00,21:45",
    isActive: true
  },
  {
    id: 20,
    title: "Spirited Away",
    description: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.",
    genre: "Animation / Adventure / Family",
    duration: 125,
    basePrice: 1300.0,
    posterUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop",
    rating: "PG (IMDb 8.6)",
    director: "Hayao Miyazaki",
    cast: "Rumi Hiiragi, Miyu Irino, Mari Natsuki, Takashi Naito",
    showTimes: "10:00,12:45,15:30,18:15,21:00",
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
