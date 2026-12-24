// CineVista Static Demo Backend Interceptor for Netlify
// Simulates the Spring Boot REST APIs using localStorage so the original Thymeleaf UI runs interactively without a server.
(function () {
  const STORAGE_KEYS = {
    USER: 'cinevista_demo_user',
    USERS: 'cinevista_demo_users',
    MOVIES: 'cinevista_demo_movies_v3',
    THEATERS: 'cinevista_demo_theaters',
    COUPONS: 'cinevista_demo_coupons',
    BOOKINGS: 'cinevista_demo_bookings',
    OCCUPIED: 'cinevista_demo_occupied_seats',
  };

  const DEFAULT_MOVIES = [
    // --- SCI-FI ---
    {
      id: 1,
      title: 'Inception',
      contentType: 'Movie',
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
      imdbRating: '8.8',
      director: 'Christopher Nolan',
      cast: 'Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page',
      showTimes: '10:00,13:00,16:00,19:00,22:00',
      showTimesList: ['10:00', '13:00', '16:00', '19:00', '22:00'],
      active: true,
    },
    {
      id: 2,
      title: 'Interstellar',
      contentType: 'Movie',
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
      imdbRating: '8.7',
      director: 'Christopher Nolan',
      cast: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain',
      showTimes: '10:30,14:00,17:30,21:00',
      showTimesList: ['10:30', '14:00', '17:30', '21:00'],
      active: true,
    },
    {
      id: 3,
      title: 'Dune: Part Two',
      contentType: 'Movie',
      description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
      genre: 'Sci-Fi',
      duration: 166,
      basePrice: 14.49,
      regularPrice: 14.49,
      vipPrice: 21.74,
      posterUrl: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
      trailerUrl: 'https://www.youtube.com/embed/Way9Dexny3w',
      releaseDate: '2024-03-01',
      rating: 'PG-13',
      imdbRating: '8.5',
      director: 'Denis Villeneuve',
      cast: 'Timothée Chalamet, Zendaya, Rebecca Ferguson',
      showTimes: '10:30,14:00,17:30,21:00',
      showTimesList: ['10:30', '14:00', '17:30', '21:00'],
      active: true,
    },
    {
      id: 4,
      title: 'Avatar',
      contentType: 'Movie',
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
      imdbRating: '7.9',
      director: 'James Cameron',
      cast: 'Sam Worthington, Zoe Saldana, Sigourney Weaver',
      showTimes: '10:00,13:30,17:00,20:30',
      showTimesList: ['10:00', '13:30', '17:00', '20:30'],
      active: true,
    },
    {
      id: 5,
      title: 'The Matrix',
      contentType: 'Movie',
      description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
      genre: 'Sci-Fi',
      duration: 136,
      basePrice: 11.99,
      regularPrice: 11.99,
      vipPrice: 17.99,
      posterUrl: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
      trailerUrl: 'https://www.youtube.com/embed/vKQi3bBA1y8',
      releaseDate: '1999-03-31',
      rating: 'R',
      imdbRating: '8.7',
      director: 'Lana & Lilly Wachowski',
      cast: 'Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss',
      showTimes: '11:30,15:00,18:30,22:00',
      showTimesList: ['11:30', '15:00', '18:30', '22:00'],
      active: true,
    },

    // --- ACTION ---
    {
      id: 6,
      title: 'The Dark Knight',
      contentType: 'Movie',
      description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.',
      genre: 'Action',
      duration: 152,
      basePrice: 12.49,
      regularPrice: 12.49,
      vipPrice: 18.74,
      posterUrl: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
      trailerUrl: 'https://www.youtube.com/embed/EXeTwQWrcwY',
      releaseDate: '2008-07-18',
      rating: 'PG-13',
      imdbRating: '9.0',
      director: 'Christopher Nolan',
      cast: 'Christian Bale, Heath Ledger, Aaron Eckhart',
      showTimes: '11:00,14:00,17:00,20:00,23:00',
      showTimesList: ['11:00', '14:00', '17:00', '20:00', '23:00'],
      active: true,
    },
    {
      id: 7,
      title: 'The Avengers',
      contentType: 'Movie',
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
      imdbRating: '8.0',
      director: 'Joss Whedon',
      cast: 'Robert Downey Jr., Chris Evans, Scarlett Johansson',
      showTimes: '11:00,14:30,18:00,21:30',
      showTimesList: ['11:00', '14:30', '18:00', '21:30'],
      active: true,
    },
    {
      id: 8,
      title: 'Gladiator',
      contentType: 'Movie',
      description: 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.',
      genre: 'Action',
      duration: 155,
      basePrice: 11.99,
      regularPrice: 11.99,
      vipPrice: 17.99,
      posterUrl: 'https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg',
      trailerUrl: 'https://www.youtube.com/embed/owK1qxDselE',
      releaseDate: '2000-05-05',
      rating: 'R',
      imdbRating: '8.5',
      director: 'Ridley Scott',
      cast: 'Russell Crowe, Joaquin Phoenix, Connie Nielsen',
      showTimes: '12:00,15:30,19:00,22:15',
      showTimesList: ['12:00', '15:30', '19:00', '22:15'],
      active: true,
    },
    {
      id: 9,
      title: 'John Wick: Chapter 4',
      contentType: 'Movie',
      description: 'John Wick uncovers a path to defeating The High Table, facing off against a new enemy with powerful alliances across the globe.',
      genre: 'Action',
      duration: 169,
      basePrice: 13.49,
      regularPrice: 13.49,
      vipPrice: 20.24,
      posterUrl: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg',
      trailerUrl: 'https://www.youtube.com/embed/qEVUtrk8_B4',
      releaseDate: '2023-03-24',
      rating: 'R',
      imdbRating: '7.7',
      director: 'Chad Stahelski',
      cast: 'Keanu Reeves, Donnie Yen, Bill Skarsgård',
      showTimes: '13:00,16:30,20:00,23:00',
      showTimesList: ['13:00', '16:30', '20:00', '23:00'],
      active: true,
    },

    // --- DRAMA ---
    {
      id: 10,
      title: 'The Shawshank Redemption',
      contentType: 'Movie',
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
      imdbRating: '9.3',
      director: 'Frank Darabont',
      cast: 'Tim Robbins, Morgan Freeman, Bob Gunton',
      showTimes: '12:00,15:00,18:00,21:00',
      showTimesList: ['12:00', '15:00', '18:00', '21:00'],
      active: true,
    },
    {
      id: 11,
      title: 'Oppenheimer',
      contentType: 'Movie',
      description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
      genre: 'Drama',
      duration: 180,
      basePrice: 13.99,
      regularPrice: 13.99,
      vipPrice: 20.99,
      posterUrl: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
      trailerUrl: 'https://www.youtube.com/embed/uYPbbksJxIg',
      releaseDate: '2023-07-21',
      rating: 'R',
      imdbRating: '8.3',
      director: 'Christopher Nolan',
      cast: 'Cillian Murphy, Emily Blunt, Matt Damon, Robert Downey Jr.',
      showTimes: '11:00,14:45,18:30,22:00',
      showTimesList: ['11:00', '14:45', '18:30', '22:00'],
      active: true,
    },
    {
      id: 12,
      title: 'Joker',
      contentType: 'Movie',
      description: 'In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society, embarking on a downward spiral of crime.',
      genre: 'Drama',
      duration: 122,
      basePrice: 11.99,
      regularPrice: 11.99,
      vipPrice: 17.99,
      posterUrl: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg',
      trailerUrl: 'https://www.youtube.com/embed/zAGVQLHvwOY',
      releaseDate: '2019-10-04',
      rating: 'R',
      imdbRating: '8.4',
      director: 'Todd Phillips',
      cast: 'Joaquin Phoenix, Robert De Niro, Zazie Beetz',
      showTimes: '12:00,15:00,18:00,21:00',
      showTimesList: ['12:00', '15:00', '18:00', '21:00'],
      active: true,
    },

    // --- CRIME ---
    {
      id: 13,
      title: 'The Godfather',
      contentType: 'Movie',
      description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant youngest son.',
      genre: 'Crime',
      duration: 175,
      basePrice: 12.49,
      regularPrice: 12.49,
      vipPrice: 18.74,
      posterUrl: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
      trailerUrl: 'https://www.youtube.com/embed/UaVTIH8mujA',
      releaseDate: '1972-03-24',
      rating: 'R',
      imdbRating: '9.2',
      director: 'Francis Ford Coppola',
      cast: 'Marlon Brando, Al Pacino, James Caan',
      showTimes: '12:30,16:00,19:30,22:30',
      showTimesList: ['12:30', '16:00', '19:30', '22:30'],
      active: true,
    },
    {
      id: 14,
      title: 'Pulp Fiction',
      contentType: 'Movie',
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
      imdbRating: '8.9',
      director: 'Quentin Tarantino',
      cast: 'John Travolta, Uma Thurman, Samuel L. Jackson',
      showTimes: '13:00,16:00,19:00,22:00',
      showTimesList: ['13:00', '16:00', '19:00', '22:00'],
      active: true,
    },

    // --- THRILLER ---
    {
      id: 15,
      title: 'Parasite',
      contentType: 'Movie',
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
      imdbRating: '8.5',
      director: 'Bong Joon Ho',
      cast: 'Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong',
      showTimes: '13:00,16:00,19:00,22:00',
      showTimesList: ['13:00', '16:00', '19:00', '22:00'],
      active: true,
    },
    {
      id: 16,
      title: 'Se7en',
      contentType: 'Movie',
      description: 'Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motives.',
      genre: 'Thriller',
      duration: 127,
      basePrice: 11.49,
      regularPrice: 11.49,
      vipPrice: 17.24,
      posterUrl: 'https://image.tmdb.org/t/p/w500/6yoghtyTpznpBik8EngEmJskVUO.jpg',
      trailerUrl: 'https://www.youtube.com/embed/znmZoVkCjpI',
      releaseDate: '1995-09-22',
      rating: 'R',
      imdbRating: '8.6',
      director: 'David Fincher',
      cast: 'Morgan Freeman, Brad Pitt, Kevin Spacey',
      showTimes: '14:00,17:00,20:00,22:45',
      showTimesList: ['14:00', '17:00', '20:00', '22:45'],
      active: true,
    },

    // --- TV SERIES (Special Cinema Screenings) ---
    {
      id: 17,
      title: 'Breaking Bad (Finale Screening)',
      contentType: 'TV Series',
      description: 'A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine to secure his family’s future.',
      genre: 'TV Series',
      duration: 150,
      basePrice: 13.99,
      regularPrice: 13.99,
      vipPrice: 20.99,
      posterUrl: 'https://image.tmdb.org/t/p/w500/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg',
      trailerUrl: 'https://www.youtube.com/embed/HhesaQXLuRY',
      releaseDate: '2008-01-20',
      rating: 'TV-MA',
      imdbRating: '9.5',
      director: 'Vince Gilligan',
      cast: 'Bryan Cranston, Aaron Paul, Anna Gunn',
      showTimes: '14:00,17:30,21:00',
      showTimesList: ['14:00', '17:30', '21:00'],
      active: true,
    },
    {
      id: 18,
      title: 'Stranger Things (IMAX Marathon)',
      contentType: 'TV Series',
      description: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.',
      genre: 'TV Series',
      duration: 140,
      basePrice: 12.99,
      regularPrice: 12.99,
      vipPrice: 19.49,
      posterUrl: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',
      trailerUrl: 'https://www.youtube.com/embed/b9EkMc79ZSU',
      releaseDate: '2016-07-15',
      rating: 'TV-14',
      imdbRating: '8.7',
      director: 'The Duffer Brothers',
      cast: 'Millie Bobby Brown, Finn Wolfhard, Winona Ryder',
      showTimes: '12:00,15:30,19:00,22:00',
      showTimesList: ['12:00', '15:30', '19:00', '22:00'],
      active: true,
    },
    {
      id: 19,
      title: 'Game of Thrones (Battle Screening)',
      contentType: 'TV Series',
      description: 'Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for millennia.',
      genre: 'TV Series',
      duration: 160,
      basePrice: 14.49,
      regularPrice: 14.49,
      vipPrice: 21.74,
      posterUrl: 'https://image.tmdb.org/t/p/w500/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg',
      trailerUrl: 'https://www.youtube.com/embed/KPLWWIOCOOQ',
      releaseDate: '2011-04-17',
      rating: 'TV-MA',
      imdbRating: '9.2',
      director: 'David Benioff & D.B. Weiss',
      cast: 'Emilia Clarke, Kit Harington, Peter Dinklage',
      showTimes: '13:00,16:30,20:00',
      showTimesList: ['13:00', '16:30', '20:00'],
      active: true,
    },
    {
      id: 20,
      title: 'Money Heist (La Casa de Papel)',
      contentType: 'TV Series',
      description: 'An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history — stealing 2.4 billion euros from the Royal Mint of Spain.',
      genre: 'TV Series',
      duration: 135,
      basePrice: 12.49,
      regularPrice: 12.49,
      vipPrice: 18.74,
      posterUrl: 'https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg',
      trailerUrl: 'https://www.youtube.com/embed/_InqQJRqGW4',
      releaseDate: '2017-05-02',
      rating: 'TV-MA',
      imdbRating: '8.2',
      director: 'Álex Pina',
      cast: 'Úrsula Corberó, Álvaro Morte, Itziar Ituño',
      showTimes: '11:30,15:00,18:30,21:30',
      showTimesList: ['11:30', '15:00', '18:30', '21:30'],
      active: true,
    },
    {
      id: 21,
      title: 'Squid Game (Special Cut)',
      contentType: 'TV Series',
      description: 'Hundreds of cash-strapped players accept a strange invitation to compete in children’s games for a tempting prize with deadly high stakes.',
      genre: 'TV Series',
      duration: 130,
      basePrice: 12.99,
      regularPrice: 12.99,
      vipPrice: 19.49,
      posterUrl: 'https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg',
      trailerUrl: 'https://www.youtube.com/embed/oqxAJKy0ii4',
      releaseDate: '2021-09-17',
      rating: 'TV-MA',
      imdbRating: '8.0',
      director: 'Hwang Dong-hyuk',
      cast: 'Lee Jung-jae, Park Hae-soo, Wi Ha-joon',
      showTimes: '12:30,16:00,19:30,22:30',
      showTimesList: ['12:30', '16:00', '19:30', '22:30'],
      active: true,
    },
    {
      id: 22,
      title: 'The Last of Us (Premiere Event)',
      contentType: 'TV Series',
      description: 'After a global pandemic destroys civilization, a hardened survivor takes charge of a 14-year-old girl who may be humanity’s last hope.',
      genre: 'TV Series',
      duration: 125,
      basePrice: 13.49,
      regularPrice: 13.49,
      vipPrice: 20.24,
      posterUrl: 'https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg',
      trailerUrl: 'https://www.youtube.com/embed/uLtkt8BonwM',
      releaseDate: '2023-01-15',
      rating: 'TV-MA',
      imdbRating: '8.7',
      director: 'Craig Mazin & Neil Druckmann',
      cast: 'Pedro Pascal, Bella Ramsey, Anna Torv',
      showTimes: '13:30,17:00,20:30',
      showTimesList: ['13:30', '17:00', '20:30'],
      active: true,
    },

    // --- ANIMATION ---
    {
      id: 23,
      title: 'Spider-Man: Across the Spider-Verse',
      contentType: 'Animation',
      description: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.',
      genre: 'Animation',
      duration: 140,
      basePrice: 11.99,
      regularPrice: 11.99,
      vipPrice: 17.99,
      posterUrl: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
      trailerUrl: 'https://www.youtube.com/embed/cqGjhVJWtEg',
      releaseDate: '2023-06-02',
      rating: 'PG',
      imdbRating: '8.6',
      director: 'Joaquim Dos Santos',
      cast: 'Shameik Moore, Hailee Steinfeld, Oscar Isaac',
      showTimes: '10:00,13:00,16:00,19:00',
      showTimesList: ['10:00', '13:00', '16:00', '19:00'],
      active: true,
    },
    {
      id: 24,
      title: 'Spirited Away',
      contentType: 'Animation',
      description: 'During her family’s move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits.',
      genre: 'Animation',
      duration: 125,
      basePrice: 10.99,
      regularPrice: 10.99,
      vipPrice: 16.49,
      posterUrl: 'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
      trailerUrl: 'https://www.youtube.com/embed/ByXuk9QqQkk',
      releaseDate: '2001-07-20',
      rating: 'PG',
      imdbRating: '8.6',
      director: 'Hayao Miyazaki',
      cast: 'Rumi Hiiragi, Miyu Irino, Mari Natsuki',
      showTimes: '10:30,13:30,16:30,19:30',
      showTimesList: ['10:30', '13:30', '16:30', '19:30'],
      active: true,
    },
    {
      id: 25,
      title: 'Your Name (Kimi no Na wa)',
      contentType: 'Animation',
      description: 'Two strangers find themselves linked in a bizarre way when a connection forms across distance and time.',
      genre: 'Animation',
      duration: 106,
      basePrice: 10.99,
      regularPrice: 10.99,
      vipPrice: 16.49,
      posterUrl: 'https://image.tmdb.org/t/p/w500/q719jXXEzOoYaps6babgKnONONX.jpg',
      trailerUrl: 'https://www.youtube.com/embed/xU47nhruN-Q',
      releaseDate: '2016-08-26',
      rating: 'PG',
      imdbRating: '8.4',
      director: 'Makoto Shinkai',
      cast: 'Ryunosuke Kamiki, Mone Kamishiraishi',
      showTimes: '11:00,14:00,17:00,20:00',
      showTimesList: ['11:00', '14:00', '17:00', '20:00'],
      active: true,
    },

    // --- HORROR ---
    {
      id: 26,
      title: 'The Conjuring',
      contentType: 'Movie',
      description: 'Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse.',
      genre: 'Horror',
      duration: 112,
      basePrice: 11.49,
      regularPrice: 11.49,
      vipPrice: 17.24,
      posterUrl: 'https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg',
      trailerUrl: 'https://www.youtube.com/embed/k10ETZ41q5o',
      releaseDate: '2013-07-19',
      rating: 'R',
      imdbRating: '7.5',
      director: 'James Wan',
      cast: 'Vera Farmiga, Patrick Wilson, Lili Taylor',
      showTimes: '15:00,18:00,21:00,23:30',
      showTimesList: ['15:00', '18:00', '21:00', '23:30'],
      active: true,
    },
    {
      id: 27,
      title: 'A Quiet Place',
      contentType: 'Movie',
      description: 'A family struggles for survival in a world where most humans have been killed by blind but noise-sensitive creatures.',
      genre: 'Horror',
      duration: 90,
      basePrice: 11.49,
      regularPrice: 11.49,
      vipPrice: 17.24,
      posterUrl: 'https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg',
      trailerUrl: 'https://www.youtube.com/embed/WR7cc5t7tv8',
      releaseDate: '2018-04-06',
      rating: 'PG-13',
      imdbRating: '7.5',
      director: 'John Krasinski',
      cast: 'Emily Blunt, John Krasinski, Millicent Simmonds',
      showTimes: '14:30,17:30,20:30,23:00',
      showTimesList: ['14:30', '17:30', '20:30', '23:00'],
      active: true,
    },
    {
      id: 28,
      title: 'Get Out',
      contentType: 'Movie',
      description: 'A young African-American visits his white girlfriend’s parents for the weekend, where his simmering uneasiness turns into a nightmare.',
      genre: 'Horror',
      duration: 104,
      basePrice: 11.99,
      regularPrice: 11.99,
      vipPrice: 17.99,
      posterUrl: 'https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg',
      trailerUrl: 'https://www.youtube.com/embed/DzfpyUB60YY',
      releaseDate: '2017-02-24',
      rating: 'R',
      imdbRating: '7.8',
      director: 'Jordan Peele',
      cast: 'Daniel Kaluuya, Allison Williams, Bradley Whitford',
      showTimes: '13:30,16:30,19:30,22:30',
      showTimesList: ['13:30', '16:30', '19:30', '22:30'],
      active: true,
    },

    // --- COMEDY ---
    {
      id: 29,
      title: 'The Hangover',
      contentType: 'Movie',
      description: 'Three buddies wake up from a bachelor party in Las Vegas with no memory of the previous night and the bachelor missing.',
      genre: 'Comedy',
      duration: 100,
      basePrice: 10.49,
      regularPrice: 10.49,
      vipPrice: 15.74,
      posterUrl: 'https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWDAYP.jpg',
      trailerUrl: 'https://www.youtube.com/embed/tcdUhdOlz9M',
      releaseDate: '2009-06-05',
      rating: 'R',
      imdbRating: '7.7',
      director: 'Todd Phillips',
      cast: 'Bradley Cooper, Ed Helms, Zach Galifianakis',
      showTimes: '11:30,14:30,17:30,20:30',
      showTimesList: ['11:30', '14:30', '17:30', '20:30'],
      active: true,
    },
    {
      id: 30,
      title: 'Superbad',
      contentType: 'Movie',
      description: 'Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-soaked party goes awry.',
      genre: 'Comedy',
      duration: 113,
      basePrice: 10.49,
      regularPrice: 10.49,
      vipPrice: 15.74,
      posterUrl: 'https://image.tmdb.org/t/p/w500/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg',
      trailerUrl: 'https://www.youtube.com/embed/4eaZ_48ZYog',
      releaseDate: '2007-08-17',
      rating: 'R',
      imdbRating: '7.6',
      director: 'Greg Mottola',
      cast: 'Jonah Hill, Michael Cera, Christopher Mintz-Plasse',
      showTimes: '12:00,15:00,18:00,21:00',
      showTimesList: ['12:00', '15:00', '18:00', '21:00'],
      active: true,
    },
    {
      id: 31,
      title: 'Forrest Gump',
      contentType: 'Movie',
      description: 'The history of the United States from the 1950s to the 70s unfolds from the perspective of an Alabama man with an extraordinary heart.',
      genre: 'Drama',
      duration: 142,
      basePrice: 11.49,
      regularPrice: 11.49,
      vipPrice: 17.24,
      posterUrl: 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg',
      trailerUrl: 'https://www.youtube.com/embed/bLvqoHBptjg',
      releaseDate: '1994-07-06',
      rating: 'PG-13',
      imdbRating: '8.8',
      director: 'Robert Zemeckis',
      cast: 'Tom Hanks, Robin Wright, Gary Sinise',
      showTimes: '10:30,13:45,17:00,20:15',
      showTimesList: ['10:30', '13:45', '17:00', '20:15'],
      active: true,
    },
    {
      id: 32,
      title: 'Dark (Time-Loop Special)',
      contentType: 'TV Series',
      description: 'A family saga with a supernatural twist set in a German town where the disappearance of two young children exposes double lives and fractured relationships.',
      genre: 'TV Series',
      duration: 135,
      basePrice: 13.49,
      regularPrice: 13.49,
      vipPrice: 20.24,
      posterUrl: 'https://image.tmdb.org/t/p/w500/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg',
      trailerUrl: 'https://www.youtube.com/embed/rrwycJ08PSA',
      releaseDate: '2017-12-01',
      rating: 'TV-MA',
      imdbRating: '8.7',
      director: 'Baran bo Odar & Jantje Friese',
      cast: 'Louis Hofmann, Lisa Vicari, Maja Schöne',
      showTimes: '14:00,17:30,21:00',
      showTimesList: ['14:00', '17:30', '21:00'],
      active: true,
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
    resetDefaultMovies: () => {
      localStorage.setItem(STORAGE_KEYS.MOVIES, JSON.stringify(DEFAULT_MOVIES));
      return DEFAULT_MOVIES;
    },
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

    // 5. Get all active movies
    if (path === '/client/movies/api/all' && method === 'GET') {
      return jsonResponse(getMovies().filter((m) => m.active !== false));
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
