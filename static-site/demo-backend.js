// CineVista Static Demo Backend Interceptor for Netlify
// Simulates the Spring Boot REST APIs using localStorage so the original Thymeleaf UI runs interactively without a server.
(function () {
  const STORAGE_KEYS = {
    USER: 'cinevista_demo_user',
    USERS: 'cinevista_demo_users',
    MOVIES: 'cinevista_demo_movies',
    THEATERS: 'cinevista_demo_theaters',
    COUPONS: 'cinevista_demo_coupons',
    BOOKINGS: 'cinevista_demo_bookings',
    OCCUPIED: 'cinevista_demo_occupied_seats',
  };

  const DEFAULT_MOVIES = [
    {
      id: 1,
      title: 'Inception',
      description: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
      genre: 'Sci-Fi',
      duration: 148,
      basePrice: 12.99,
      regularPrice: 12.99,
      vipPrice: 19.49,
      posterUrl: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
      trailerUrl: 'https://www.youtube.com/embed/YoHD9XEInc0',
      releaseDate: '2010-07-16',
      rating: 'PG-13',
      director: 'Christopher Nolan',
      cast: 'Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page',
      showTimes: '10:00,13:00,16:00,19:00,22:00',
      showTimesList: ['10:00', '13:00', '16:00', '19:00', '22:00'],
    },
    {
      id: 2,
      title: 'The Dark Knight',
      description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.',
      genre: 'Action',
      duration: 152,
      basePrice: 11.99,
      regularPrice: 11.99,
      vipPrice: 17.99,
      posterUrl: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
      trailerUrl: 'https://www.youtube.com/embed/EXeTwQWrcwY',
      releaseDate: '2008-07-18',
      rating: 'PG-13',
      director: 'Christopher Nolan',
      cast: 'Christian Bale, Heath Ledger, Aaron Eckhart',
      showTimes: '11:00,14:00,17:00,20:00,23:00',
      showTimesList: ['11:00', '14:00', '17:00', '20:00', '23:00'],
    },
    {
      id: 3,
      title: 'Interstellar',
      description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      genre: 'Sci-Fi',
      duration: 169,
      basePrice: 13.99,
      regularPrice: 13.99,
      vipPrice: 20.99,
      posterUrl: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
      trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
      releaseDate: '2014-11-07',
      rating: 'PG-13',
      director: 'Christopher Nolan',
      cast: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain',
      showTimes: '10:30,14:00,17:30,21:00',
      showTimesList: ['10:30', '14:00', '17:30', '21:00'],
    },
    {
      id: 4,
      title: 'The Shawshank Redemption',
      description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
      genre: 'Drama',
      duration: 142,
      basePrice: 10.99,
      regularPrice: 10.99,
      vipPrice: 16.49,
      posterUrl: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
      trailerUrl: 'https://www.youtube.com/embed/6hB3S9bIaco',
      releaseDate: '1994-09-23',
      rating: 'R',
      director: 'Frank Darabont',
      cast: 'Tim Robbins, Morgan Freeman, Bob Gunton',
      showTimes: '12:00,15:00,18:00,21:00',
      showTimesList: ['12:00', '15:00', '18:00', '21:00'],
    },
    {
      id: 5,
      title: 'Pulp Fiction',
      description: 'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.',
      genre: 'Crime',
      duration: 154,
      basePrice: 11.49,
      regularPrice: 11.49,
      vipPrice: 17.24,
      posterUrl: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
      trailerUrl: 'https://www.youtube.com/embed/s7EdQ4FqbhY',
      releaseDate: '1994-10-14',
      rating: 'R',
      director: 'Quentin Tarantino',
      cast: 'John Travolta, Uma Thurman, Samuel L. Jackson',
      showTimes: '13:00,16:00,19:00,22:00',
      showTimesList: ['13:00', '16:00', '19:00', '22:00'],
    },
    {
      id: 6,
      title: 'Avatar',
      description: 'A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.',
      genre: 'Sci-Fi',
      duration: 162,
      basePrice: 14.99,
      regularPrice: 14.99,
      vipPrice: 22.49,
      posterUrl: 'https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg',
      trailerUrl: 'https://www.youtube.com/embed/5PSNL1qE6VY',
      releaseDate: '2009-12-18',
      rating: 'PG-13',
      director: 'James Cameron',
      cast: 'Sam Worthington, Zoe Saldana, Sigourney Weaver',
      showTimes: '10:00,13:30,17:00,20:30',
      showTimesList: ['10:00', '13:30', '17:00', '20:30'],
    },
    {
      id: 7,
      title: 'The Avengers',
      description: "Earth's mightiest heroes must come together and learn to fight as a team if they are going to stop the mischievous Loki and his alien army.",
      genre: 'Action',
      duration: 143,
      basePrice: 12.49,
      regularPrice: 12.49,
      vipPrice: 18.74,
      posterUrl: 'https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg',
      trailerUrl: 'https://www.youtube.com/embed/eOrNdBpGMv8',
      releaseDate: '2012-05-04',
      rating: 'PG-13',
      director: 'Joss Whedon',
      cast: 'Robert Downey Jr., Chris Evans, Scarlett Johansson',
      showTimes: '11:00,14:30,18:00,21:30',
      showTimesList: ['11:00', '14:30', '18:00', '21:30'],
    },
    {
      id: 8,
      title: 'Joker',
      description: 'In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society. He then embarks on a downward spiral of crime.',
      genre: 'Drama',
      duration: 122,
      basePrice: 11.99,
      regularPrice: 11.99,
      vipPrice: 17.99,
      posterUrl: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg',
      trailerUrl: 'https://www.youtube.com/embed/zAGVQLHvwOY',
      releaseDate: '2019-10-04',
      rating: 'R',
      director: 'Todd Phillips',
      cast: 'Joaquin Phoenix, Robert De Niro, Zazie Beetz',
      showTimes: '12:00,15:00,18:00,21:00',
      showTimesList: ['12:00', '15:00', '18:00', '21:00'],
    },
    {
      id: 9,
      title: 'Parasite',
      description: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
      genre: 'Thriller',
      duration: 132,
      basePrice: 10.99,
      regularPrice: 10.99,
      vipPrice: 16.49,
      posterUrl: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
      trailerUrl: 'https://www.youtube.com/embed/5xH0HfJHsaY',
      releaseDate: '2019-05-30',
      rating: 'R',
      director: 'Bong Joon Ho',
      cast: 'Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong',
      showTimes: '13:00,16:00,19:00,22:00',
      showTimesList: ['13:00', '16:00', '19:00', '22:00'],
    },
    {
      id: 10,
      title: 'Dune',
      description: "A noble family becomes embroiled in a war for control over the galaxy's most valuable asset while its heir becomes troubled by visions of a dark future.",
      genre: 'Sci-Fi',
      duration: 155,
      basePrice: 13.49,
      regularPrice: 13.49,
      vipPrice: 20.24,
      posterUrl: 'https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg',
      trailerUrl: 'https://www.youtube.com/embed/8g18jFHCLXk',
      releaseDate: '2021-10-22',
      rating: 'PG-13',
      director: 'Denis Villeneuve',
      cast: 'Timothée Chalamet, Rebecca Ferguson, Zendaya',
      showTimes: '10:30,14:00,17:30,21:00',
      showTimesList: ['10:30', '14:00', '17:30', '21:00'],
    },
  ];

  const DEFAULT_COUPONS = [
    { code: 'SAVE10', type: 'PERCENT', value: 10, label: '10% Off', active: true },
    { code: 'CINE20', type: 'PERCENT', value: 20, label: '20% Off', active: true },
    { code: 'WELCOME5', type: 'FIXED', value: 5, label: '$5 Off', active: true },
  ];

  const DEFAULT_USERS = [
    { id: 1, fullName: 'Kushan Dewmina', username: 'testuser', email: 'testuser@cinevista.com', phoneNumber: '+94 77 123 4567', role: 'CUSTOMER' },
    { id: 2, fullName: 'Theater Manager', username: 'laym', email: 'theater@cinevista.com', phoneNumber: '+94 77 234 5678', role: 'THEATER_MANAGER' },
    { id: 3, fullName: 'Marketing Manager', username: 'finm', email: 'marketing@cinevista.com', phoneNumber: '+94 77 345 6789', role: 'MARKETING_MANAGER' },
    { id: 4, fullName: 'User Manager', username: 'usem', email: 'users@cinevista.com', phoneNumber: '+94 77 456 7890', role: 'USER_MANAGER' },
  ];

  function getMovies() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.MOVIES));
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch (_) {}
    localStorage.setItem(STORAGE_KEYS.MOVIES, JSON.stringify(DEFAULT_MOVIES));
    return DEFAULT_MOVIES;
  }

  function saveMovies(list) {
    localStorage.setItem(STORAGE_KEYS.MOVIES, JSON.stringify(list));
  }

  function getCoupons() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.COUPONS));
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch (_) {}
    localStorage.setItem(STORAGE_KEYS.COUPONS, JSON.stringify(DEFAULT_COUPONS));
    return DEFAULT_COUPONS;
  }

  function saveCoupons(list) {
    localStorage.setItem(STORAGE_KEYS.COUPONS, JSON.stringify(list));
  }

  function getUsers() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS));
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch (_) {}
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_USERS));
    return DEFAULT_USERS;
  }

  function saveUsers(list) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(list));
  }

  const DEFAULT_THEATERS = [
    { id: 1, theaterName: 'Theater 1 - IMAX 3D', location: 'Main Wing - Level 2', vipRows: 2, secBRows: 4, secARows: 4, totalSeats: 100 },
    { id: 2, theaterName: 'Theater 2 - Dolby Atmos', location: 'Main Wing - Level 3', vipRows: 2, secBRows: 4, secARows: 4, totalSeats: 100 },
    { id: 3, theaterName: 'Theater 3 - VIP Lounge', location: 'Executive Suite', vipRows: 3, secBRows: 3, secARows: 3, totalSeats: 90 },
  ];

  function getTheaters() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.THEATERS));
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch (_) {}
    localStorage.setItem(STORAGE_KEYS.THEATERS, JSON.stringify(DEFAULT_THEATERS));
    return DEFAULT_THEATERS;
  }

  function saveTheaters(list) {
    localStorage.setItem(STORAGE_KEYS.THEATERS, JSON.stringify(list));
  }

  function getDefaultUser() {
    return {
      id: 1,
      fullName: 'Kushan Dewmina',
      username: 'testuser',
      email: 'testuser@cinevista.com',
      phoneNumber: '+94 77 123 4567',
      password: 'password123',
    };
  }

  function getCurrentUser() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER));
      if (saved) return saved;
    } catch (_) {}
    const def = getDefaultUser();
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(def));
    return def;
  }

  function getBookings() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKINGS));
      if (Array.isArray(saved)) return saved;
    } catch (_) {}
    const sample = [
      {
        id: 1,
        paymentId: 1001,
        bookingReference: 'MB20251120193000',
        movieId: 1,
        movieTitle: 'Inception',
        theaterId: 1,
        theaterName: 'Theater 1 - IMAX 3D',
        showtime: '19:00',
        bookingDate: new Date().toISOString().split('T')[0],
        seatIds: '104,105',
        totalSeats: 2,
        vipSeats: 2,
        regularSeats: 0,
        totalPrice: 38.98,
        originalPrice: 38.98,
        status: 'CONFIRMED',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        confirmedAt: new Date(Date.now() - 86300000).toISOString(),
      },
    ];
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(sample));
    return sample;
  }

  function saveBookings(list) {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(list));
  }

  function getOccupiedMap() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.OCCUPIED)) || {};
    } catch (_) {
      return {};
    }
  }

  function saveOccupiedMap(map) {
    localStorage.setItem(STORAGE_KEYS.OCCUPIED, JSON.stringify(map));
  }

  function generateSeatsForTheater(theaterId, showKey) {
    const occupiedMap = getOccupiedMap();
    const bookedIds = new Set(occupiedMap[showKey] || []);
    const theater = getTheaters().find((t) => t.id === Number(theaterId)) || DEFAULT_THEATERS[0];
    const vipRows = Number(theater.vipRows || 2);
    const secBRows = Number(theater.secBRows || 4);
    const secARows = Number(theater.secARows || 4);
    const seats = [];
    const baseOffset = theaterId * 1000;

    // VIP rows x 10 cols
    for (let r = 1; r <= vipRows; r++) {
      for (let c = 1; c <= 10; c++) {
        const id = baseOffset + r * 10 + c;
        const preOccupied = (r === 1 && (c === 5 || c === 6));
        seats.push({
          id,
          seatNumber: `VIP-${r}-${c}`,
          seatSection: 'VIP',
          rowNumber: r,
          columnNumber: c,
          seatStatus: bookedIds.has(id) || preOccupied ? 'OCCUPIED' : 'AVAILABLE',
        });
      }
    }

    // SECTION_B rows x 10 cols
    for (let r = 1; r <= secBRows; r++) {
      for (let c = 1; c <= 10; c++) {
        const id = baseOffset + 200 + r * 10 + c;
        const preOccupied = (r === 2 && (c === 3 || c === 4));
        seats.push({
          id,
          seatNumber: `B-${r}-${c}`,
          seatSection: 'SECTION_B',
          rowNumber: r,
          columnNumber: c,
          seatStatus: bookedIds.has(id) || preOccupied ? 'OCCUPIED' : 'AVAILABLE',
        });
      }
    }

    // SECTION_A rows x 10 cols
    for (let r = 1; r <= secARows; r++) {
      for (let c = 1; c <= 10; c++) {
        const id = baseOffset + 400 + r * 10 + c;
        const preOccupied = (r === 3 && (c === 7 || c === 8));
        seats.push({
          id,
          seatNumber: `A-${r}-${c}`,
          seatSection: 'SECTION_A',
          rowNumber: r,
          columnNumber: c,
          seatStatus: bookedIds.has(id) || preOccupied ? 'OCCUPIED' : 'AVAILABLE',
        });
      }
    }

    return seats;
  }

  function jsonResponse(data, status = 200) {
    return new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  function textResponse(text, status = 200) {
    return new Response(text, {
      status,
      headers: { 'Content-Type': 'text/plain' },
    });
  }

  function redirectResponse(targetPath) {
    return {
      ok: true,
      status: 200,
      redirected: true,
      url: window.location.origin + targetPath,
      text: async () => '',
      json: async () => ({}),
    };
  }

  // Expose helper for select-seats.html, booking-success.html, bookings.html & admin portal
  window.CINEVISTA_DEMO = {
    getMovies,
    saveMovies,
    getMovieById: (id) => getMovies().find((m) => m.id === Number(id)) || getMovies()[0],
    getTheaters,
    saveTheaters,
    generateSeatsForTheater,
    getCoupons,
    saveCoupons,
    getUsers,
    saveUsers,
    getBookings,
    saveBookings,
    getBookingByRef: (ref) => getBookings().find((b) => b.bookingReference === ref) || null,
  };

  const originalFetch = window.fetch.bind(window);

  window.fetch = async function (input, init = {}) {
    const urlStr = typeof input === 'string' ? input : input.url;
    const method = (init.method || 'GET').toUpperCase();

    // Only intercept relative / same-origin app routes
    let url;
    try {
      url = new URL(urlStr, window.location.origin);
    } catch (_) {
      return originalFetch(input, init);
    }

    if (url.origin !== window.location.origin) {
      return originalFetch(input, init);
    }

    const path = url.pathname;

    // 1. Login
    if (path === '/login' && method === 'POST') {
      const params = new URLSearchParams(init.body || '');
      const username = params.get('username') || 'testuser';
      const user = getCurrentUser();
      user.username = username;
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      sessionStorage.setItem('username', username);
      localStorage.setItem('username', username);
      return redirectResponse('/client/movies');
    }

    // 2. Admin login -> route to exact original Spring Boot admin URLs
    if (path === '/admin/authenticate' && method === 'POST') {
      const params = new URLSearchParams(init.body || '');
      const username = params.get('username') || 'laym';
      sessionStorage.setItem('username', username);
      localStorage.setItem('username', username);
      if (username === 'finm') return redirectResponse('/admin/marketing-manager/dashboard');
      if (username === 'usem') return redirectResponse('/admin/user-manager/dashboard');
      return redirectResponse('/admin/theater-manager');
    }

    // 3. Register
    if (path === '/register' && method === 'POST') {
      let fullName = 'CineVista User';
      let username = 'newuser';
      let email = 'user@cinevista.com';
      let phoneNumber = '+94 77 000 0000';
      if (init.body instanceof FormData) {
        fullName = init.body.get('fullName') || fullName;
        username = init.body.get('username') || username;
        email = init.body.get('email') || email;
        phoneNumber = init.body.get('phoneNumber') || phoneNumber;
      }
      localStorage.setItem(
        STORAGE_KEYS.USER,
        JSON.stringify({ id: Date.now(), fullName, username, email, phoneNumber, password: 'password123' })
      );
      return textResponse('Registration successful');
    }

    // 4. Logout
    if (path === '/logout' && method === 'POST') {
      return jsonResponse({ success: true });
    }

    // 5. Get all movies
    if (path === '/client/movies/api/all' && method === 'GET') {
      return jsonResponse(getMovies());
    }

    // 6. Get movie by ID
    const movieMatch = path.match(/^\/client\/movies\/api\/(\d+)$/);
    if (movieMatch && method === 'GET') {
      const movie = getMovies().find((m) => m.id === Number(movieMatch[1]));
      return movie ? jsonResponse(movie) : jsonResponse({ error: 'Not found' }, 404);
    }

    // 7. Get theaters
    if (path === '/client/movies/api/theaters' && method === 'GET') {
      return jsonResponse(getTheaters());
    }

    // 8. Get seats for theater
    const seatsMatch = path.match(/^\/client\/movies\/api\/theaters\/(\d+)\/seats$/);
    if (seatsMatch && method === 'GET') {
      const theaterId = Number(seatsMatch[1]);
      const movieId = url.searchParams.get('movieId') || '1';
      const showtime = url.searchParams.get('showtime') || '19:00';
      const date = url.searchParams.get('date') || new Date().toISOString().split('T')[0];
      const showKey = `${theaterId}_${movieId}_${date}_${showtime}`;
      return jsonResponse(generateSeatsForTheater(theaterId, showKey));
    }

    // 9. Create booking
    if (path === '/client/movies/api/bookings' && method === 'POST') {
      const body = JSON.parse(init.body || '{}');
      const movies = getMovies();
      const theaters = getTheaters();
      const movie = movies.find((m) => m.id === Number(body.movieId)) || movies[0];
      const theater = theaters.find((t) => t.id === Number(body.theaterId)) || theaters[0];
      const seatIds = Array.isArray(body.seatIds) ? body.seatIds : [];
      const baseOffset = theater.id * 1000;

      let vipCount = 0;
      let regularCount = 0;
      seatIds.forEach((id) => {
        const localId = Number(id) - baseOffset;
        if (localId < 200) vipCount++;
        else regularCount++;
      });

      const totalPrice = Number((vipCount * movie.vipPrice + regularCount * movie.regularPrice).toFixed(2));
      const ref = 'MB' + Date.now();
      const paymentId = Math.floor(100000 + Math.random() * 900000);

      const newBooking = {
        id: Date.now(),
        paymentId,
        bookingReference: ref,
        movieId: movie.id,
        movieTitle: movie.title,
        theaterId: theater.id,
        theaterName: theater.theaterName,
        showtime: body.showtime || '19:00',
        bookingDate: body.date || new Date().toISOString().split('T')[0],
        seatIds: seatIds.join(','),
        totalSeats: seatIds.length,
        vipSeats: vipCount,
        regularSeats: regularCount,
        totalPrice,
        originalPrice: totalPrice,
        status: 'PENDING',
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
      };

      const bookings = getBookings();
      bookings.unshift(newBooking);
      saveBookings(bookings);

      return jsonResponse({
        success: true,
        bookingReference: ref,
        totalPrice,
        paymentId,
      });
    }

    // 10. My bookings
    if (path === '/client/movies/api/my-bookings' && method === 'GET') {
      return jsonResponse(getBookings());
    }

    // 11. Booking details by reference
    const bookingRefMatch = path.match(/^\/client\/movies\/api\/bookings\/([^/]+)$/);
    if (bookingRefMatch && method === 'GET') {
      const ref = bookingRefMatch[1];
      const booking = getBookings().find((b) => b.bookingReference === ref);
      return booking ? jsonResponse(booking) : jsonResponse({ error: 'Booking not found' }, 404);
    }

    // 12. Confirm booking
    const confirmMatch = path.match(/^\/client\/movies\/api\/bookings\/([^/]+)\/confirm$/);
    if (confirmMatch && method === 'POST') {
      const ref = confirmMatch[1];
      const bookings = getBookings();
      const booking = bookings.find((b) => b.bookingReference === ref);
      if (!booking) return jsonResponse({ success: false, error: 'Booking not found' }, 404);

      booking.status = 'CONFIRMED';
      booking.confirmedAt = new Date().toISOString();
      saveBookings(bookings);

      // Mark seats occupied
      const showKey = `${booking.theaterId}_${booking.movieId}_${booking.bookingDate}_${booking.showtime}`;
      const occupiedMap = getOccupiedMap();
      const existing = new Set(occupiedMap[showKey] || []);
      booking.seatIds.split(',').forEach((s) => existing.add(Number(s)));
      occupiedMap[showKey] = Array.from(existing);
      saveOccupiedMap(occupiedMap);

      return jsonResponse({ success: true, message: 'Booking confirmed successfully', bookingReference: ref });
    }

    // 13. Cancel booking
    const cancelMatch = path.match(/^\/client\/movies\/api\/bookings\/([^/]+)\/cancel$/);
    if (cancelMatch && method === 'POST') {
      const ref = cancelMatch[1];
      const bookings = getBookings();
      const booking = bookings.find((b) => b.bookingReference === ref);
      if (booking) {
        booking.status = 'CANCELLED';
        saveBookings(bookings);
      }
      return jsonResponse({ success: true, message: 'Booking cancelled' });
    }

    // 14. Payment ID by booking reference
    if (path === '/payment/api/by-booking' && method === 'GET') {
      const ref = url.searchParams.get('reference');
      const booking = getBookings().find((b) => b.bookingReference === ref);
      if (!booking) return jsonResponse({ error: 'Not found' }, 404);
      return jsonResponse({ paymentId: booking.paymentId, bookingReference: ref });
    }

    // 15. Validate coupon
    if (path === '/payment/api/validate-coupon' && method === 'POST') {
      const params = new URLSearchParams(init.body || '');
      const code = (params.get('couponCode') || '').trim().toUpperCase();
      const paymentId = Number(params.get('paymentId'));
      const bookings = getBookings();
      const booking = bookings.find((b) => b.paymentId === paymentId);

      if (!booking) return jsonResponse({ success: false, message: 'Booking not found' });
      const coupon = getCoupons().find((c) => c.code.toUpperCase() === code && c.active !== false);
      if (!coupon) {
        const availableCodes = getCoupons().filter((c) => c.active !== false).map((c) => c.code).join(', ');
        return jsonResponse({
          success: false,
          message: `Invalid coupon. Try: ${availableCodes}`,
        });
      }

      const orig = booking.originalPrice || booking.totalPrice;
      const discountAmount =
        coupon.type === 'PERCENT' ? Number(((orig * coupon.value) / 100).toFixed(2)) : Math.min(orig, coupon.value);
      const finalAmount = Number(Math.max(0, orig - discountAmount).toFixed(2));
      booking.totalPrice = finalAmount;
      saveBookings(bookings);

      return jsonResponse({ success: true, discountAmount, finalAmount, message: `${coupon.label} applied!` });
    }

    // 16. Remove coupon
    if (path === '/payment/api/remove-coupon' && method === 'POST') {
      const params = new URLSearchParams(init.body || '');
      const paymentId = Number(params.get('paymentId'));
      const bookings = getBookings();
      const booking = bookings.find((b) => b.paymentId === paymentId);
      if (!booking) return jsonResponse({ success: false, message: 'Booking not found' });

      const finalAmount = booking.originalPrice || booking.totalPrice;
      booking.totalPrice = finalAmount;
      saveBookings(bookings);
      return jsonResponse({ success: true, finalAmount });
    }

    // 17. User profile GET / PUT
    if (path === '/api/user/profile') {
      if (method === 'GET') {
        return jsonResponse(getCurrentUser());
      }
      if (method === 'PUT') {
        const updated = JSON.parse(init.body || '{}');
        const merged = { ...getCurrentUser(), ...updated };
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(merged));
        sessionStorage.setItem('username', merged.username);
        localStorage.setItem('username', merged.username);
        return jsonResponse(merged);
      }
    }

    return originalFetch(input, init);
  };
})();
