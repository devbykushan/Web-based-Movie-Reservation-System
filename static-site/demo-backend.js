// CineVista Static Demo Backend Interceptor for Netlify
// Simulates the Spring Boot REST APIs using localStorage so the original Thymeleaf UI runs interactively without a server.
(function () {
  const STORAGE_KEYS = {
    USER: 'cinevista_demo_user',
    USERS: 'cinevista_demo_users',
    MOVIES: 'cinevista_demo_movies_v4',
    THEATERS: 'cinevista_demo_theaters',
    COUPONS: 'cinevista_demo_coupons',
    BOOKINGS: 'cinevista_demo_bookings',
    OCCUPIED: 'cinevista_demo_occupied_seats',
  };

  const DEFAULT_MOVIES = [
  {
    "id": 1,
    "title": "Breaking Bad",
    "contentType": "TV Series",
    "description": "A chemistry teacher diagnosed with cancer turns to manufacturing methamphetamine to secure his family's future.",
    "genre": "TV Series",
    "duration": 150,
    "basePrice": 13.99,
    "regularPrice": 13.99,
    "vipPrice": 20.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg",
    "trailerUrl": "https://www.youtube.com/embed/HhesaQXLuRY",
    "releaseDate": "2008-01-20",
    "rating": "TV-MA",
    "imdbRating": "9.5",
    "director": "Vince Gilligan",
    "cast": "Bryan Cranston, Aaron Paul, Anna Gunn",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 2,
    "title": "Game of Thrones",
    "contentType": "TV Series",
    "description": "Nine noble families fight for control over the lands of Westeros while an ancient enemy returns.",
    "genre": "TV Series",
    "duration": 160,
    "basePrice": 14.49,
    "regularPrice": 14.49,
    "vipPrice": 21.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg",
    "trailerUrl": "https://www.youtube.com/embed/KPLWWIOCOOQ",
    "releaseDate": "2011-04-17",
    "rating": "TV-MA",
    "imdbRating": "9.2",
    "director": "David Benioff & D.B. Weiss",
    "cast": "Emilia Clarke, Kit Harington, Peter Dinklage",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 3,
    "title": "Chernobyl",
    "contentType": "TV Series",
    "description": "In April 1986, an explosion at the Chernobyl nuclear power plant becomes one of the world's worst man-made catastrophes.",
    "genre": "TV Series",
    "duration": 145,
    "basePrice": 13.49,
    "regularPrice": 13.49,
    "vipPrice": 20.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/hlLXt2tOPT6RRnjiUmoxyG1LTFi.jpg",
    "trailerUrl": "https://www.youtube.com/embed/s9APLXM9Ei8",
    "releaseDate": "2019-05-06",
    "rating": "TV-MA",
    "imdbRating": "9.3",
    "director": "Craig Mazin",
    "cast": "Jared Harris, Stellan Skarsgård, Emily Watson",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 4,
    "title": "Stranger Things",
    "contentType": "TV Series",
    "description": "When a young boy vanishes, a small town uncovers a mystery involving secret experiments and supernatural forces.",
    "genre": "TV Series",
    "duration": 140,
    "basePrice": 12.99,
    "regularPrice": 12.99,
    "vipPrice": 19.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
    "trailerUrl": "https://www.youtube.com/embed/b9EkMc79ZSU",
    "releaseDate": "2016-07-15",
    "rating": "TV-14",
    "imdbRating": "8.7",
    "director": "The Duffer Brothers",
    "cast": "Millie Bobby Brown, Finn Wolfhard, Winona Ryder",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 5,
    "title": "Dark",
    "contentType": "TV Series",
    "description": "A family saga with a supernatural twist set in a German town where missing children expose time-traveling secrets.",
    "genre": "TV Series",
    "duration": 135,
    "basePrice": 13.49,
    "regularPrice": 13.49,
    "vipPrice": 20.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg",
    "trailerUrl": "https://www.youtube.com/embed/rrwycJ08PSA",
    "releaseDate": "2017-12-01",
    "rating": "TV-MA",
    "imdbRating": "8.7",
    "director": "Baran bo Odar & Jantje Friese",
    "cast": "Louis Hofmann, Lisa Vicari, Maja Schöne",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 6,
    "title": "The Last of Us",
    "contentType": "TV Series",
    "description": "After a global pandemic destroys civilization, a hardened survivor takes charge of a 14-year-old girl.",
    "genre": "TV Series",
    "duration": 125,
    "basePrice": 13.49,
    "regularPrice": 13.49,
    "vipPrice": 20.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg",
    "trailerUrl": "https://www.youtube.com/embed/uLtkt8BonwM",
    "releaseDate": "2023-01-15",
    "rating": "TV-MA",
    "imdbRating": "8.7",
    "director": "Craig Mazin & Neil Druckmann",
    "cast": "Pedro Pascal, Bella Ramsey, Anna Torv",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 7,
    "title": "Peaky Blinders",
    "contentType": "TV Series",
    "description": "A gangster family epic set in 1900s England, centering on a gang who sew razor blades in the peaks of their caps.",
    "genre": "TV Series",
    "duration": 130,
    "basePrice": 12.99,
    "regularPrice": 12.99,
    "vipPrice": 19.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg",
    "trailerUrl": "https://www.youtube.com/embed/oVzVdvGIC7U",
    "releaseDate": "2013-09-12",
    "rating": "TV-MA",
    "imdbRating": "8.8",
    "director": "Steven Knight",
    "cast": "Cillian Murphy, Paul Anderson, Helen McCrory",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 8,
    "title": "Sherlock",
    "contentType": "TV Series",
    "description": "A modern update finds the famous sleuth and his doctor partner solving crime in 21st-century London.",
    "genre": "TV Series",
    "duration": 135,
    "basePrice": 12.99,
    "regularPrice": 12.99,
    "vipPrice": 19.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/7WTsnHkbA0FaG6R9twfFde0I9hl.jpg",
    "trailerUrl": "https://www.youtube.com/embed/xK7S9mrFWL4",
    "releaseDate": "2010-07-25",
    "rating": "TV-14",
    "imdbRating": "9.1",
    "director": "Mark Gatiss & Steven Moffat",
    "cast": "Benedict Cumberbatch, Martin Freeman",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 9,
    "title": "Money Heist",
    "contentType": "TV Series",
    "description": "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history at the Royal Mint.",
    "genre": "TV Series",
    "duration": 135,
    "basePrice": 12.49,
    "regularPrice": 12.49,
    "vipPrice": 18.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
    "trailerUrl": "https://www.youtube.com/embed/_InqQJRqGW4",
    "releaseDate": "2017-05-02",
    "rating": "TV-MA",
    "imdbRating": "8.2",
    "director": "Álex Pina",
    "cast": "Úrsula Corberó, Álvaro Morte, Itziar Ituño",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 10,
    "title": "Squid Game",
    "contentType": "TV Series",
    "description": "Hundreds of cash-strapped players accept a strange invitation to compete in children's games for a massive prize.",
    "genre": "TV Series",
    "duration": 130,
    "basePrice": 12.99,
    "regularPrice": 12.99,
    "vipPrice": 19.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg",
    "trailerUrl": "https://www.youtube.com/embed/oqxAJKy0ii4",
    "releaseDate": "2021-09-17",
    "rating": "TV-MA",
    "imdbRating": "8.0",
    "director": "Hwang Dong-hyuk",
    "cast": "Lee Jung-jae, Park Hae-soo, Wi Ha-joon",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 11,
    "title": "The Dark Knight",
    "contentType": "Movie",
    "description": "When the Joker wreaks havoc on Gotham, Batman must accept one of the greatest psychological and physical tests.",
    "genre": "Action",
    "duration": 152,
    "basePrice": 12.49,
    "regularPrice": 12.49,
    "vipPrice": 18.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    "trailerUrl": "https://www.youtube.com/embed/EXeTwQWrcwY",
    "releaseDate": "2008-07-18",
    "rating": "PG-13",
    "imdbRating": "9.0",
    "director": "Christopher Nolan",
    "cast": "Christian Bale, Heath Ledger, Aaron Eckhart",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 12,
    "title": "Gladiator",
    "contentType": "Movie",
    "description": "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family.",
    "genre": "Action",
    "duration": 155,
    "basePrice": 11.99,
    "regularPrice": 11.99,
    "vipPrice": 17.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    "trailerUrl": "https://www.youtube.com/embed/owK1qxDselE",
    "releaseDate": "2000-05-05",
    "rating": "R",
    "imdbRating": "8.5",
    "director": "Ridley Scott",
    "cast": "Russell Crowe, Joaquin Phoenix, Connie Nielsen",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 13,
    "title": "Avengers: Endgame",
    "contentType": "Movie",
    "description": "Adrift in space, the Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.",
    "genre": "Action",
    "duration": 181,
    "basePrice": 13.99,
    "regularPrice": 13.99,
    "vipPrice": 20.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    "trailerUrl": "https://www.youtube.com/embed/TcMBFSGVi1c",
    "releaseDate": "2019-04-26",
    "rating": "PG-13",
    "imdbRating": "8.4",
    "director": "Anthony & Joe Russo",
    "cast": "Robert Downey Jr., Chris Evans, Scarlett Johansson",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 14,
    "title": "The Avengers",
    "contentType": "Movie",
    "description": "Earth's mightiest heroes must come together and learn to fight as a team to stop Loki and his alien army.",
    "genre": "Action",
    "duration": 143,
    "basePrice": 12.49,
    "regularPrice": 12.49,
    "vipPrice": 18.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
    "trailerUrl": "https://www.youtube.com/embed/eOrNdBpGMv8",
    "releaseDate": "2012-05-04",
    "rating": "PG-13",
    "imdbRating": "8.0",
    "director": "Joss Whedon",
    "cast": "Robert Downey Jr., Chris Evans, Mark Ruffalo",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 15,
    "title": "Mad Max: Fury Road",
    "contentType": "Movie",
    "description": "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search of her homeland.",
    "genre": "Action",
    "duration": 120,
    "basePrice": 12.49,
    "regularPrice": 12.49,
    "vipPrice": 18.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
    "trailerUrl": "https://www.youtube.com/embed/hEJnMQG9ev8",
    "releaseDate": "2015-05-15",
    "rating": "R",
    "imdbRating": "8.1",
    "director": "George Miller",
    "cast": "Tom Hardy, Charlize Theron, Nicholas Hoult",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 16,
    "title": "Top Gun: Maverick",
    "contentType": "Movie",
    "description": "After thirty years of service, Maverick pushes the envelope as a courageous test pilot training Top Gun graduates.",
    "genre": "Action",
    "duration": 130,
    "basePrice": 13.49,
    "regularPrice": 13.49,
    "vipPrice": 20.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
    "trailerUrl": "https://www.youtube.com/embed/giXco2jaZ_4",
    "releaseDate": "2022-05-27",
    "rating": "PG-13",
    "imdbRating": "8.2",
    "director": "Joseph Kosinski",
    "cast": "Tom Cruise, Miles Teller, Jennifer Connelly",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 17,
    "title": "John Wick: Chapter 4",
    "contentType": "Movie",
    "description": "John Wick uncovers a path to defeating The High Table while facing a powerful new enemy across the globe.",
    "genre": "Action",
    "duration": 169,
    "basePrice": 13.49,
    "regularPrice": 13.49,
    "vipPrice": 20.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
    "trailerUrl": "https://www.youtube.com/embed/qEVUtrk8_B4",
    "releaseDate": "2023-03-24",
    "rating": "R",
    "imdbRating": "7.7",
    "director": "Chad Stahelski",
    "cast": "Keanu Reeves, Donnie Yen, Bill Skarsgård",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 18,
    "title": "Die Hard",
    "contentType": "Movie",
    "description": "A New York City police officer tries to save his estranged wife and others taken hostage by terrorists in a skyscraper.",
    "genre": "Action",
    "duration": 132,
    "basePrice": 10.99,
    "regularPrice": 10.99,
    "vipPrice": 16.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/yFihWxQcmqcaBR31QM6Y8gT6aYV.jpg",
    "trailerUrl": "https://www.youtube.com/embed/jaJuwKCmJbY",
    "releaseDate": "1988-07-15",
    "rating": "R",
    "imdbRating": "8.2",
    "director": "John McTiernan",
    "cast": "Bruce Willis, Alan Rickman, Bonnie Bedelia",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 19,
    "title": "Mission: Impossible - Fallout",
    "contentType": "Movie",
    "description": "Ethan Hunt and his IMF team race against time after a mission goes wrong.",
    "genre": "Action",
    "duration": 147,
    "basePrice": 12.49,
    "regularPrice": 12.49,
    "vipPrice": 18.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/AkJQpZp9WoNdj7pLYSj1L0RcMMN.jpg",
    "trailerUrl": "https://www.youtube.com/embed/wb49-oV0F78",
    "releaseDate": "2018-07-27",
    "rating": "PG-13",
    "imdbRating": "7.7",
    "director": "Christopher McQuarrie",
    "cast": "Tom Cruise, Henry Cavill, Rebecca Ferguson",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 20,
    "title": "The Batman",
    "contentType": "Movie",
    "description": "When a sadistic serial killer begins murdering key political figures in Gotham, Batman investigates the city's corruption.",
    "genre": "Action",
    "duration": 176,
    "basePrice": 13.49,
    "regularPrice": 13.49,
    "vipPrice": 20.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    "trailerUrl": "https://www.youtube.com/embed/mqqft2x_Aa4",
    "releaseDate": "2022-03-04",
    "rating": "PG-13",
    "imdbRating": "7.8",
    "director": "Matt Reeves",
    "cast": "Robert Pattinson, Zoë Kravitz, Jeffrey Wright",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 21,
    "title": "Inception",
    "contentType": "Movie",
    "description": "A thief who steals corporate secrets through dream-sharing technology is tasked with planting an idea into a C.E.O.'s mind.",
    "genre": "Sci-Fi",
    "duration": 148,
    "basePrice": 12.99,
    "regularPrice": 12.99,
    "vipPrice": 19.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    "trailerUrl": "https://www.youtube.com/embed/YoHD9XEInc0",
    "releaseDate": "2010-07-16",
    "rating": "PG-13",
    "imdbRating": "8.8",
    "director": "Christopher Nolan",
    "cast": "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 22,
    "title": "Interstellar",
    "contentType": "Movie",
    "description": "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    "genre": "Sci-Fi",
    "duration": 169,
    "basePrice": 13.99,
    "regularPrice": 13.99,
    "vipPrice": 20.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    "trailerUrl": "https://www.youtube.com/embed/zSWdZVtXT7E",
    "releaseDate": "2014-11-07",
    "rating": "PG-13",
    "imdbRating": "8.7",
    "director": "Christopher Nolan",
    "cast": "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 23,
    "title": "The Matrix",
    "contentType": "Movie",
    "description": "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    "genre": "Sci-Fi",
    "duration": 136,
    "basePrice": 11.99,
    "regularPrice": 11.99,
    "vipPrice": 17.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    "trailerUrl": "https://www.youtube.com/embed/vKQi3bBA1y8",
    "releaseDate": "1999-03-31",
    "rating": "R",
    "imdbRating": "8.7",
    "director": "Lana & Lilly Wachowski",
    "cast": "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 24,
    "title": "Dune: Part Two",
    "contentType": "Movie",
    "description": "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
    "genre": "Sci-Fi",
    "duration": 166,
    "basePrice": 14.49,
    "regularPrice": 14.49,
    "vipPrice": 21.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    "trailerUrl": "https://www.youtube.com/embed/Way9Dexny3w",
    "releaseDate": "2024-03-01",
    "rating": "PG-13",
    "imdbRating": "8.5",
    "director": "Denis Villeneuve",
    "cast": "Timothée Chalamet, Zendaya, Rebecca Ferguson",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 25,
    "title": "Blade Runner 2049",
    "contentType": "Movie",
    "description": "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard.",
    "genre": "Sci-Fi",
    "duration": 164,
    "basePrice": 12.99,
    "regularPrice": 12.99,
    "vipPrice": 19.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    "trailerUrl": "https://www.youtube.com/embed/gCcx85zbxz4",
    "releaseDate": "2017-10-06",
    "rating": "R",
    "imdbRating": "8.0",
    "director": "Denis Villeneuve",
    "cast": "Ryan Gosling, Harrison Ford, Ana de Armas",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 26,
    "title": "Avatar",
    "contentType": "Movie",
    "description": "A paraplegic Marine dispatched to the moon Pandora becomes torn between following orders and protecting his new home.",
    "genre": "Sci-Fi",
    "duration": 162,
    "basePrice": 14.99,
    "regularPrice": 14.99,
    "vipPrice": 22.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg",
    "trailerUrl": "https://www.youtube.com/embed/5PSNL1qE6VY",
    "releaseDate": "2009-12-18",
    "rating": "PG-13",
    "imdbRating": "7.9",
    "director": "James Cameron",
    "cast": "Sam Worthington, Zoe Saldana, Sigourney Weaver",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 27,
    "title": "Arrival",
    "contentType": "Movie",
    "description": "A linguist works with the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world.",
    "genre": "Sci-Fi",
    "duration": 116,
    "basePrice": 11.99,
    "regularPrice": 11.99,
    "vipPrice": 17.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg",
    "trailerUrl": "https://www.youtube.com/embed/tFMo3UJ4B4g",
    "releaseDate": "2016-11-11",
    "rating": "PG-13",
    "imdbRating": "7.9",
    "director": "Denis Villeneuve",
    "cast": "Amy Adams, Jeremy Renner, Forest Whitaker",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 28,
    "title": "The Martian",
    "contentType": "Movie",
    "description": "An astronaut becomes stranded on Mars after his team assume him dead, and must rely on his ingenuity to survive.",
    "genre": "Sci-Fi",
    "duration": 144,
    "basePrice": 12.49,
    "regularPrice": 12.49,
    "vipPrice": 18.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/5BHuvQ6p9kfc091Z8RiFNhCwL4b.jpg",
    "trailerUrl": "https://www.youtube.com/embed/ej3ioOneTy8",
    "releaseDate": "2015-10-02",
    "rating": "PG-13",
    "imdbRating": "8.0",
    "director": "Ridley Scott",
    "cast": "Matt Damon, Jessica Chastain, Kristen Wiig",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 29,
    "title": "Terminator 2: Judgment Day",
    "contentType": "Movie",
    "description": "A cyborg identical to the one who failed to kill Sarah Connor must now protect her teenage son from a more advanced cyborg.",
    "genre": "Sci-Fi",
    "duration": 137,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/5M0j0B18abtBI5gi2RhfjjurTqb.jpg",
    "trailerUrl": "https://www.youtube.com/embed/CRRlbK5w8AE",
    "releaseDate": "1991-07-03",
    "rating": "R",
    "imdbRating": "8.6",
    "director": "James Cameron",
    "cast": "Arnold Schwarzenegger, Linda Hamilton, Edward Furlong",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 30,
    "title": "Ex Machina",
    "contentType": "Movie",
    "description": "A young programmer is selected to participate in a ground-breaking experiment in synthetic intelligence by evaluating a humanoid A.I.",
    "genre": "Sci-Fi",
    "duration": 108,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/dmJW8IAKHKxFNiUnoDR7JfsK7Rp.jpg",
    "trailerUrl": "https://www.youtube.com/embed/EoQuVnKhxaM",
    "releaseDate": "2015-04-10",
    "rating": "R",
    "imdbRating": "7.7",
    "director": "Alex Garland",
    "cast": "Alicia Vikander, Domhnall Gleeson, Oscar Isaac",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 31,
    "title": "The Shawshank Redemption",
    "contentType": "Movie",
    "description": "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    "genre": "Drama",
    "duration": 142,
    "basePrice": 10.99,
    "regularPrice": 10.99,
    "vipPrice": 16.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    "trailerUrl": "https://www.youtube.com/embed/6hB3S9bIaco",
    "releaseDate": "1994-09-23",
    "rating": "R",
    "imdbRating": "9.3",
    "director": "Frank Darabont",
    "cast": "Tim Robbins, Morgan Freeman, Bob Gunton",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 32,
    "title": "Forrest Gump",
    "contentType": "Movie",
    "description": "The history of the United States from the 1950s to the 70s unfolds from the perspective of an Alabama man with an extraordinary heart.",
    "genre": "Drama",
    "duration": 142,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
    "trailerUrl": "https://www.youtube.com/embed/bLvqoHBptjg",
    "releaseDate": "1994-07-06",
    "rating": "PG-13",
    "imdbRating": "8.8",
    "director": "Robert Zemeckis",
    "cast": "Tom Hanks, Robin Wright, Gary Sinise",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 33,
    "title": "Schindler's List",
    "contentType": "Movie",
    "description": "In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce.",
    "genre": "Drama",
    "duration": 195,
    "basePrice": 11.99,
    "regularPrice": 11.99,
    "vipPrice": 17.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg",
    "trailerUrl": "https://www.youtube.com/embed/gG22XNhtnoY",
    "releaseDate": "1993-12-15",
    "rating": "R",
    "imdbRating": "9.0",
    "director": "Steven Spielberg",
    "cast": "Liam Neeson, Ralph Fiennes, Ben Kingsley",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 34,
    "title": "Fight Club",
    "contentType": "Movie",
    "description": "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.",
    "genre": "Drama",
    "duration": 139,
    "basePrice": 11.99,
    "regularPrice": 11.99,
    "vipPrice": 17.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    "trailerUrl": "https://www.youtube.com/embed/qtRKdVHc-cE",
    "releaseDate": "1999-10-15",
    "rating": "R",
    "imdbRating": "8.8",
    "director": "David Fincher",
    "cast": "Brad Pitt, Edward Norton, Helena Bonham Carter",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 35,
    "title": "Whiplash",
    "contentType": "Movie",
    "description": "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an abusive instructor.",
    "genre": "Drama",
    "duration": 106,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
    "trailerUrl": "https://www.youtube.com/embed/7d_jQycdQGo",
    "releaseDate": "2014-10-10",
    "rating": "R",
    "imdbRating": "8.5",
    "director": "Damien Chazelle",
    "cast": "Miles Teller, J.K. Simmons, Melissa Benoist",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 36,
    "title": "The Green Mile",
    "contentType": "Movie",
    "description": "The lives of guards on Death Row are affected by one of their charges: a gentle giant with a mysterious gift.",
    "genre": "Drama",
    "duration": 189,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/8VG8fDNiy50H4FedGwdSVUPoaJe.jpg",
    "trailerUrl": "https://www.youtube.com/embed/Ki4haFrqSrw",
    "releaseDate": "1999-12-10",
    "rating": "R",
    "imdbRating": "8.6",
    "director": "Frank Darabont",
    "cast": "Tom Hanks, Michael Clarke Duncan, David Morse",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 37,
    "title": "Oppenheimer",
    "contentType": "Movie",
    "description": "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
    "genre": "Drama",
    "duration": 180,
    "basePrice": 13.99,
    "regularPrice": 13.99,
    "vipPrice": 20.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    "trailerUrl": "https://www.youtube.com/embed/uYPbbksJxIg",
    "releaseDate": "2023-07-21",
    "rating": "R",
    "imdbRating": "8.3",
    "director": "Christopher Nolan",
    "cast": "Cillian Murphy, Emily Blunt, Matt Damon",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 38,
    "title": "Joker",
    "contentType": "Movie",
    "description": "In Gotham City, mentally troubled comedian Arthur Fleck is disregarded by society and embarks on a downward spiral of crime.",
    "genre": "Drama",
    "duration": 122,
    "basePrice": 11.99,
    "regularPrice": 11.99,
    "vipPrice": 17.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    "trailerUrl": "https://www.youtube.com/embed/zAGVQLHvwOY",
    "releaseDate": "2019-10-04",
    "rating": "R",
    "imdbRating": "8.4",
    "director": "Todd Phillips",
    "cast": "Joaquin Phoenix, Robert De Niro, Zazie Beetz",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 39,
    "title": "Good Will Hunting",
    "contentType": "Movie",
    "description": "Will Hunting, a janitor at M.I.T., has a gift for mathematics, but needs help from a psychologist to find direction in his life.",
    "genre": "Drama",
    "duration": 126,
    "basePrice": 10.99,
    "regularPrice": 10.99,
    "vipPrice": 16.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/bABCBKYBK7A5G1x0FzoeoNfuj2.jpg",
    "trailerUrl": "https://www.youtube.com/embed/PaZVjZEFkRs",
    "releaseDate": "1997-12-05",
    "rating": "R",
    "imdbRating": "8.3",
    "director": "Gus Van Sant",
    "cast": "Robin Williams, Matt Damon, Ben Affleck",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 40,
    "title": "The Pursuit of Happyness",
    "contentType": "Movie",
    "description": "A struggling salesman takes custody of his son as he's poised to begin a life-changing professional career.",
    "genre": "Drama",
    "duration": 117,
    "basePrice": 10.99,
    "regularPrice": 10.99,
    "vipPrice": 16.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/lBYOKAMcxIvuk9s9hMuecB9dPBV.jpg",
    "trailerUrl": "https://www.youtube.com/embed/DMOBlEcRuw8",
    "releaseDate": "2006-12-15",
    "rating": "PG-13",
    "imdbRating": "8.0",
    "director": "Gabriele Muccino",
    "cast": "Will Smith, Jaden Smith, Thandiwe Newton",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 41,
    "title": "The Godfather",
    "contentType": "Movie",
    "description": "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant youngest son.",
    "genre": "Crime",
    "duration": 175,
    "basePrice": 12.49,
    "regularPrice": 12.49,
    "vipPrice": 18.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    "trailerUrl": "https://www.youtube.com/embed/UaVTIH8mujA",
    "releaseDate": "1972-03-24",
    "rating": "R",
    "imdbRating": "9.2",
    "director": "Francis Ford Coppola",
    "cast": "Marlon Brando, Al Pacino, James Caan",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 42,
    "title": "The Godfather Part II",
    "contentType": "Movie",
    "description": "The early life and career of Vito Corleone in 1920s New York City is portrayed, while his son Michael tightens his grip on the family syndicate.",
    "genre": "Crime",
    "duration": 202,
    "basePrice": 12.49,
    "regularPrice": 12.49,
    "vipPrice": 18.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/hek3koDUyRQk7FIhPXsa6mT2Zc3.jpg",
    "trailerUrl": "https://www.youtube.com/embed/9O1Iy9od7-A",
    "releaseDate": "1974-12-20",
    "rating": "R",
    "imdbRating": "9.0",
    "director": "Francis Ford Coppola",
    "cast": "Al Pacino, Robert De Niro, Robert Duvall",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 43,
    "title": "Pulp Fiction",
    "contentType": "Movie",
    "description": "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
    "genre": "Crime",
    "duration": 154,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    "trailerUrl": "https://www.youtube.com/embed/s7EdQ4FqbhY",
    "releaseDate": "1994-10-14",
    "rating": "R",
    "imdbRating": "8.9",
    "director": "Quentin Tarantino",
    "cast": "John Travolta, Uma Thurman, Samuel L. Jackson",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 44,
    "title": "Goodfellas",
    "contentType": "Movie",
    "description": "The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen and his mob partners.",
    "genre": "Crime",
    "duration": 145,
    "basePrice": 11.99,
    "regularPrice": 11.99,
    "vipPrice": 17.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg",
    "trailerUrl": "https://www.youtube.com/embed/qo5jJpHtI1Y",
    "releaseDate": "1990-09-19",
    "rating": "R",
    "imdbRating": "8.7",
    "director": "Martin Scorsese",
    "cast": "Robert De Niro, Ray Liotta, Joe Pesci",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 45,
    "title": "The Departed",
    "contentType": "Movie",
    "description": "An undercover cop and a mole in the police attempt to identify each other while infiltrating an Irish gang in South Boston.",
    "genre": "Crime",
    "duration": 151,
    "basePrice": 11.99,
    "regularPrice": 11.99,
    "vipPrice": 17.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/nT97ifVT2J1yMQmeq20Qblg61T.jpg",
    "trailerUrl": "https://www.youtube.com/embed/iojhqm0JTW4",
    "releaseDate": "2006-10-06",
    "rating": "R",
    "imdbRating": "8.5",
    "director": "Martin Scorsese",
    "cast": "Leonardo DiCaprio, Matt Damon, Jack Nicholson",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 46,
    "title": "The Wolf of Wall Street",
    "contentType": "Movie",
    "description": "Based on the true story of Jordan Belfort, from his rise to a wealthy stock-broker living the high life to his fall involving crime and corruption.",
    "genre": "Crime",
    "duration": 180,
    "basePrice": 12.49,
    "regularPrice": 12.49,
    "vipPrice": 18.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/34m2tygAYBGqA9MXKhRDtzYd4MR.jpg",
    "trailerUrl": "https://www.youtube.com/embed/iszwuX1AK6A",
    "releaseDate": "2013-12-25",
    "rating": "R",
    "imdbRating": "8.2",
    "director": "Martin Scorsese",
    "cast": "Leonardo DiCaprio, Jonah Hill, Margot Robbie",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 47,
    "title": "Catch Me If You Can",
    "contentType": "Movie",
    "description": "Barely 21 yet, Frank is a skilled forger who has passed as a doctor, lawyer and pilot while an FBI agent pursues him.",
    "genre": "Crime",
    "duration": 141,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/ctjEj2xM32tBTRq9jT5T3m1q5xX.jpg",
    "trailerUrl": "https://www.youtube.com/embed/s-7pyIxz8Qg",
    "releaseDate": "2002-12-25",
    "rating": "PG-13",
    "imdbRating": "8.1",
    "director": "Steven Spielberg",
    "cast": "Leonardo DiCaprio, Tom Hanks, Christopher Walken",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 48,
    "title": "Heat",
    "contentType": "Movie",
    "description": "A group of high-end professional thieves start to feel the heat from the LAPD when they unknowingly leave a clue at their latest heist.",
    "genre": "Crime",
    "duration": 170,
    "basePrice": 11.99,
    "regularPrice": 11.99,
    "vipPrice": 17.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/umSVjVdbVwtx5ryCA2QXL44Durm.jpg",
    "trailerUrl": "https://www.youtube.com/embed/2GfZl4kuVNI",
    "releaseDate": "1995-12-15",
    "rating": "R",
    "imdbRating": "8.3",
    "director": "Michael Mann",
    "cast": "Al Pacino, Robert De Niro, Val Kilmer",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 49,
    "title": "Scarface",
    "contentType": "Movie",
    "description": "In 1980 Miami, a determined Cuban immigrant takes over a drug cartel and succumbs to greed.",
    "genre": "Crime",
    "duration": 170,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/iQ5ztdjvteGeboxtmRdXEChJOHh.jpg",
    "trailerUrl": "https://www.youtube.com/embed/7pQQHnqBa2E",
    "releaseDate": "1983-12-09",
    "rating": "R",
    "imdbRating": "8.3",
    "director": "Brian De Palma",
    "cast": "Al Pacino, Michelle Pfeiffer, Steven Bauer",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 50,
    "title": "Reservoir Dogs",
    "contentType": "Movie",
    "description": "When a simple jewelry heist goes horribly wrong, the surviving criminals begin to suspect that one of them is a police informant.",
    "genre": "Crime",
    "duration": 99,
    "basePrice": 10.99,
    "regularPrice": 10.99,
    "vipPrice": 16.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/xi8Iu6qyTfyZVDVy60raIOYJJmk.jpg",
    "trailerUrl": "https://www.youtube.com/embed/vayksn4Y93A",
    "releaseDate": "1992-10-23",
    "rating": "R",
    "imdbRating": "8.3",
    "director": "Quentin Tarantino",
    "cast": "Harvey Keitel, Tim Roth, Michael Madsen",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 51,
    "title": "Se7en",
    "contentType": "Movie",
    "description": "Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motives.",
    "genre": "Thriller",
    "duration": 127,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/6yoghtyTpznpBik8EngEmJskVUO.jpg",
    "trailerUrl": "https://www.youtube.com/embed/znmZoVkCjpI",
    "releaseDate": "1995-09-22",
    "rating": "R",
    "imdbRating": "8.6",
    "director": "David Fincher",
    "cast": "Morgan Freeman, Brad Pitt, Kevin Spacey",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 52,
    "title": "The Silence of the Lambs",
    "contentType": "Movie",
    "description": "A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to catch another serial killer.",
    "genre": "Thriller",
    "duration": 118,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg",
    "trailerUrl": "https://www.youtube.com/embed/W6Mm8Sbe__o",
    "releaseDate": "1991-02-14",
    "rating": "R",
    "imdbRating": "8.6",
    "director": "Jonathan Demme",
    "cast": "Jodie Foster, Anthony Hopkins, Scott Glenn",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 53,
    "title": "Parasite",
    "contentType": "Movie",
    "description": "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    "genre": "Thriller",
    "duration": 132,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    "trailerUrl": "https://www.youtube.com/embed/5xH0HfJHsaY",
    "releaseDate": "2019-05-30",
    "rating": "R",
    "imdbRating": "8.5",
    "director": "Bong Joon Ho",
    "cast": "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 54,
    "title": "Shutter Island",
    "contentType": "Movie",
    "description": "In 1954, a U.S. Marshal investigates the disappearance of a murderer who escaped from a hospital for the criminally insane.",
    "genre": "Thriller",
    "duration": 138,
    "basePrice": 11.99,
    "regularPrice": 11.99,
    "vipPrice": 17.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/4GDy0PHYX3VRXUtwK5ysFbg3kEx.jpg",
    "trailerUrl": "https://www.youtube.com/embed/5iaYLCiq5RM",
    "releaseDate": "2010-02-19",
    "rating": "R",
    "imdbRating": "8.2",
    "director": "Martin Scorsese",
    "cast": "Leonardo DiCaprio, Emily Mortimer, Mark Ruffalo",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 55,
    "title": "Gone Girl",
    "contentType": "Movie",
    "description": "With his wife's disappearance having become the focus of an intense media circus, a man sees the spotlight turned on him.",
    "genre": "Thriller",
    "duration": 149,
    "basePrice": 11.99,
    "regularPrice": 11.99,
    "vipPrice": 17.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/lv5xShBIDPe7m4ufdlV0IAc7Avk.jpg",
    "trailerUrl": "https://www.youtube.com/embed/2-_-1nJf8Vg",
    "releaseDate": "2014-10-03",
    "rating": "R",
    "imdbRating": "8.1",
    "director": "David Fincher",
    "cast": "Ben Affleck, Rosamund Pike, Neil Patrick Harris",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 56,
    "title": "Prisoners",
    "contentType": "Movie",
    "description": "When Keller Dover's daughter and her friend go missing, he takes matters into his own hands as the police pursue multiple leads.",
    "genre": "Thriller",
    "duration": 153,
    "basePrice": 11.99,
    "regularPrice": 11.99,
    "vipPrice": 17.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/tuZhZ6biFMr5n9YSVuHOJnNL1uU.jpg",
    "trailerUrl": "https://www.youtube.com/embed/bpXfcTF6iVk",
    "releaseDate": "2013-09-20",
    "rating": "R",
    "imdbRating": "8.1",
    "director": "Denis Villeneuve",
    "cast": "Hugh Jackman, Jake Gyllenhaal, Viola Davis",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 57,
    "title": "The Prestige",
    "contentType": "Movie",
    "description": "After a tragic accident, two stage magicians in 1890s London engage in a battle to create the ultimate illusion.",
    "genre": "Thriller",
    "duration": 130,
    "basePrice": 12.49,
    "regularPrice": 12.49,
    "vipPrice": 18.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/tRNlZbgNCNOpLpbPEz5L8G8A0JN.jpg",
    "trailerUrl": "https://www.youtube.com/embed/o4gHCmTQDVI",
    "releaseDate": "2006-10-20",
    "rating": "PG-13",
    "imdbRating": "8.5",
    "director": "Christopher Nolan",
    "cast": "Christian Bale, Hugh Jackman, Scarlett Johansson",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 58,
    "title": "Memento",
    "contentType": "Movie",
    "description": "A man with short-term memory loss attempts to track down his wife's murderer using notes and tattoos.",
    "genre": "Thriller",
    "duration": 113,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/yuNs09hvpHVU1cBTCAk9zxsL2oW.jpg",
    "trailerUrl": "https://www.youtube.com/embed/4CV41hoyS8A",
    "releaseDate": "2000-10-11",
    "rating": "R",
    "imdbRating": "8.4",
    "director": "Christopher Nolan",
    "cast": "Guy Pearce, Carrie-Anne Moss, Joe Pantoliano",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 59,
    "title": "No Country for Old Men",
    "contentType": "Movie",
    "description": "Violence and mayhem ensue after a hunter stumbles upon a drug deal gone wrong and more than two million dollars in cash.",
    "genre": "Thriller",
    "duration": 122,
    "basePrice": 11.99,
    "regularPrice": 11.99,
    "vipPrice": 17.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/bj1v6YKF8yHqA489VFfnQvOJpnc.jpg",
    "trailerUrl": "https://www.youtube.com/embed/38A__WT3-o0",
    "releaseDate": "2007-11-09",
    "rating": "R",
    "imdbRating": "8.2",
    "director": "Joel & Ethan Coen",
    "cast": "Tommy Lee Jones, Javier Bardem, Josh Brolin",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 60,
    "title": "Zodiac",
    "contentType": "Movie",
    "description": "Between 1968 and 1983, a San Francisco cartoonist becomes an amateur detective obsessed with tracking down the Zodiac Killer.",
    "genre": "Thriller",
    "duration": 157,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/6YmeO4pVIYVqbgS30m4c77s0F9E.jpg",
    "trailerUrl": "https://www.youtube.com/embed/yNncHPl1UXg",
    "releaseDate": "2007-03-02",
    "rating": "R",
    "imdbRating": "7.7",
    "director": "David Fincher",
    "cast": "Jake Gyllenhaal, Robert Downey Jr., Mark Ruffalo",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 61,
    "title": "Spirited Away",
    "contentType": "Animation",
    "description": "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits.",
    "genre": "Animation",
    "duration": 125,
    "basePrice": 10.99,
    "regularPrice": 10.99,
    "vipPrice": 16.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    "trailerUrl": "https://www.youtube.com/embed/ByXuk9QqQkk",
    "releaseDate": "2001-07-20",
    "rating": "PG",
    "imdbRating": "8.6",
    "director": "Hayao Miyazaki",
    "cast": "Rumi Hiiragi, Miyu Irino, Mari Natsuki",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 62,
    "title": "Spider-Man: Across the Spider-Verse",
    "contentType": "Animation",
    "description": "Miles Morales catapults across the Multiverse, encountering a team of Spider-People charged with protecting its very existence.",
    "genre": "Animation",
    "duration": 140,
    "basePrice": 12.49,
    "regularPrice": 12.49,
    "vipPrice": 18.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    "trailerUrl": "https://www.youtube.com/embed/cqGjhVJWtEg",
    "releaseDate": "2023-06-02",
    "rating": "PG",
    "imdbRating": "8.6",
    "director": "Joaquim Dos Santos",
    "cast": "Shameik Moore, Hailee Steinfeld, Oscar Isaac",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 63,
    "title": "Spider-Man: Into the Spider-Verse",
    "contentType": "Animation",
    "description": "Teen Miles Morales becomes the Spider-Man of his universe and must join with five spider-powered individuals from other dimensions.",
    "genre": "Animation",
    "duration": 117,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
    "trailerUrl": "https://www.youtube.com/embed/g4Hbz2jLxvQ",
    "releaseDate": "2018-12-14",
    "rating": "PG",
    "imdbRating": "8.4",
    "director": "Bob Persichetti",
    "cast": "Shameik Moore, Jake Johnson, Hailee Steinfeld",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 64,
    "title": "Your Name",
    "contentType": "Animation",
    "description": "Two strangers find themselves linked in a bizarre way when a connection forms across distance and time.",
    "genre": "Animation",
    "duration": 106,
    "basePrice": 10.99,
    "regularPrice": 10.99,
    "vipPrice": 16.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/q719jXXEzOoYaps6babgKnONONX.jpg",
    "trailerUrl": "https://www.youtube.com/embed/xU47nhruN-Q",
    "releaseDate": "2016-08-26",
    "rating": "PG",
    "imdbRating": "8.4",
    "director": "Makoto Shinkai",
    "cast": "Ryunosuke Kamiki, Mone Kamishiraishi",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 65,
    "title": "The Lion King",
    "contentType": "Animation",
    "description": "Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself.",
    "genre": "Animation",
    "duration": 88,
    "basePrice": 10.49,
    "regularPrice": 10.49,
    "vipPrice": 15.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
    "trailerUrl": "https://www.youtube.com/embed/4sj1MT05lAA",
    "releaseDate": "1994-06-24",
    "rating": "G",
    "imdbRating": "8.5",
    "director": "Roger Allers & Rob Minkoff",
    "cast": "Matthew Broderick, Jeremy Irons, James Earl Jones",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 66,
    "title": "WALL·E",
    "contentType": "Animation",
    "description": "In the distant future, a small waste-collecting robot inadvertently embarks on a space journey that will decide the fate of mankind.",
    "genre": "Animation",
    "duration": 98,
    "basePrice": 10.49,
    "regularPrice": 10.49,
    "vipPrice": 15.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/hbhFnRzzg6ZDmm8YAmxBnQpQIPh.jpg",
    "trailerUrl": "https://www.youtube.com/embed/CZ1CATNbXg0",
    "releaseDate": "2008-06-27",
    "rating": "G",
    "imdbRating": "8.4",
    "director": "Andrew Stanton",
    "cast": "Ben Burtt, Elissa Knight, Jeff Garlin",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 67,
    "title": "Coco",
    "contentType": "Animation",
    "description": "Aspiring musician Miguel enters the Land of the Dead to find his great-great-grandfather, a legendary singer.",
    "genre": "Animation",
    "duration": 105,
    "basePrice": 10.99,
    "regularPrice": 10.99,
    "vipPrice": 16.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",
    "trailerUrl": "https://www.youtube.com/embed/Ga6RYejo6Hk",
    "releaseDate": "2017-11-22",
    "rating": "PG",
    "imdbRating": "8.4",
    "director": "Lee Unkrich",
    "cast": "Anthony Gonzalez, Gael García Bernal, Benjamin Bratt",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 68,
    "title": "Toy Story",
    "contentType": "Animation",
    "description": "A cowboy doll is profoundly threatened and jealous when a new spaceman action figure supplants him as top toy.",
    "genre": "Animation",
    "duration": 81,
    "basePrice": 9.99,
    "regularPrice": 9.99,
    "vipPrice": 14.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg",
    "trailerUrl": "https://www.youtube.com/embed/v-PjgYDrg70",
    "releaseDate": "1995-11-22",
    "rating": "G",
    "imdbRating": "8.3",
    "director": "John Lasseter",
    "cast": "Tom Hanks, Tim Allen, Don Rickles",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 69,
    "title": "Up",
    "contentType": "Animation",
    "description": "78-year-old Carl Fredricksen travels to Paradise Falls in his house equipped with balloons, inadvertently taking a young stowaway.",
    "genre": "Animation",
    "duration": 96,
    "basePrice": 10.49,
    "regularPrice": 10.49,
    "vipPrice": 15.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/vpbaStTMt8qqXaEgnOR2EE4DNJk.jpg",
    "trailerUrl": "https://www.youtube.com/embed/ORFWdXl_zJ4",
    "releaseDate": "2009-05-29",
    "rating": "PG",
    "imdbRating": "8.3",
    "director": "Pete Docter",
    "cast": "Edward Asner, Jordan Nagai, John Ratzenberger",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 70,
    "title": "Howl's Moving Castle",
    "contentType": "Animation",
    "description": "When an unconfident young woman is cursed with an old body by a spiteful witch, her only chance lies with a young wizard in a walking castle.",
    "genre": "Animation",
    "duration": 119,
    "basePrice": 10.99,
    "regularPrice": 10.99,
    "vipPrice": 16.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/6pZgH10jhpToPcf0uvyTCPFhWpI.jpg",
    "trailerUrl": "https://www.youtube.com/embed/iwROgK94zcM",
    "releaseDate": "2004-11-20",
    "rating": "PG",
    "imdbRating": "8.2",
    "director": "Hayao Miyazaki",
    "cast": "Chieko Baisho, Takuya Kimura, Akihiro Miwa",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 71,
    "title": "The Hangover",
    "contentType": "Movie",
    "description": "Three buddies wake up from a bachelor party in Las Vegas with no memory of the previous night and the bachelor missing.",
    "genre": "Comedy",
    "duration": 100,
    "basePrice": 10.49,
    "regularPrice": 10.49,
    "vipPrice": 15.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWDAYP.jpg",
    "trailerUrl": "https://www.youtube.com/embed/tcdUhdOlz9M",
    "releaseDate": "2009-06-05",
    "rating": "R",
    "imdbRating": "7.7",
    "director": "Todd Phillips",
    "cast": "Bradley Cooper, Ed Helms, Zach Galifianakis",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 72,
    "title": "Superbad",
    "contentType": "Movie",
    "description": "Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a party goes awry.",
    "genre": "Comedy",
    "duration": 113,
    "basePrice": 10.49,
    "regularPrice": 10.49,
    "vipPrice": 15.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg",
    "trailerUrl": "https://www.youtube.com/embed/4eaZ_48ZYog",
    "releaseDate": "2007-08-17",
    "rating": "R",
    "imdbRating": "7.6",
    "director": "Greg Mottola",
    "cast": "Jonah Hill, Michael Cera, Christopher Mintz-Plasse",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 73,
    "title": "The Grand Budapest Hotel",
    "contentType": "Movie",
    "description": "A writer encounters the owner of an aging high-class hotel, who tells him of his early years serving as a lobby boy.",
    "genre": "Comedy",
    "duration": 99,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg",
    "trailerUrl": "https://www.youtube.com/embed/1Fg5iWmQjwk",
    "releaseDate": "2014-03-28",
    "rating": "R",
    "imdbRating": "8.1",
    "director": "Wes Anderson",
    "cast": "Ralph Fiennes, F. Murray Abraham, Tony Revolori",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 74,
    "title": "Deadpool",
    "contentType": "Movie",
    "description": "A wisecracking mercenary gets experimented on and becomes immortal yet hideously scarred, setting out to track down the man who ruined his looks.",
    "genre": "Comedy",
    "duration": 108,
    "basePrice": 11.99,
    "regularPrice": 11.99,
    "vipPrice": 17.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/3E53WEZJqP6aM84D8CckXx4pIHw.jpg",
    "trailerUrl": "https://www.youtube.com/embed/ONHBaC-pfsk",
    "releaseDate": "2016-02-12",
    "rating": "R",
    "imdbRating": "8.0",
    "director": "Tim Miller",
    "cast": "Ryan Reynolds, Morena Baccarin, T.J. Miller",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 75,
    "title": "21 Jump Street",
    "contentType": "Movie",
    "description": "A pair of underachieving cops are sent back to a local high school to blend in and bring down a synthetic drug ring.",
    "genre": "Comedy",
    "duration": 109,
    "basePrice": 10.49,
    "regularPrice": 10.49,
    "vipPrice": 15.73,
    "posterUrl": "https://image.tmdb.org/t/p/w500/8v3Sqv9UcIUC4ebmpKWROqPBINZ.jpg",
    "trailerUrl": "https://www.youtube.com/embed/RLoKtb4c4W0",
    "releaseDate": "2012-03-16",
    "rating": "R",
    "imdbRating": "7.2",
    "director": "Phil Lord & Christopher Miller",
    "cast": "Jonah Hill, Channing Tatum, Ice Cube",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 76,
    "title": "Home Alone",
    "contentType": "Movie",
    "description": "An eight-year-old troublemaker, mistakenly left home alone, must defend his home against a pair of burglars on Christmas Eve.",
    "genre": "Comedy",
    "duration": 103,
    "basePrice": 9.99,
    "regularPrice": 9.99,
    "vipPrice": 14.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/9wSbe4CwObACCQvaUVhWQyLR5Vz.jpg",
    "trailerUrl": "https://www.youtube.com/embed/jEDaVHmw7r4",
    "releaseDate": "1990-11-16",
    "rating": "PG",
    "imdbRating": "7.7",
    "director": "Chris Columbus",
    "cast": "Macaulay Culkin, Joe Pesci, Daniel Stern",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 77,
    "title": "The Truman Show",
    "contentType": "Movie",
    "description": "An insurance salesman discovers his whole life is actually a reality TV show.",
    "genre": "Comedy",
    "duration": 103,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/vuza0WqY239yBXOadKlGwJsZJFE.jpg",
    "trailerUrl": "https://www.youtube.com/embed/dlnmQbPGuls",
    "releaseDate": "1998-06-05",
    "rating": "PG",
    "imdbRating": "8.2",
    "director": "Peter Weir",
    "cast": "Jim Carrey, Ed Harris, Laura Linney",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 78,
    "title": "3 Idiots",
    "contentType": "Movie",
    "description": "Two friends search for their long lost companion, revisiting their college days and recalling the friend who inspired them to think differently.",
    "genre": "Comedy",
    "duration": 170,
    "basePrice": 10.99,
    "regularPrice": 10.99,
    "vipPrice": 16.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/66A9MqXOyVFCssoloscw79z8Tew.jpg",
    "trailerUrl": "https://www.youtube.com/embed/K0eDlFX9GMc",
    "releaseDate": "2009-12-25",
    "rating": "PG-13",
    "imdbRating": "8.4",
    "director": "Rajkumar Hirani",
    "cast": "Aamir Khan, Madhavan, Sharman Joshi",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 79,
    "title": "Knives Out",
    "contentType": "Movie",
    "description": "A detective investigates the death of the patriarch of an eccentric, combative family.",
    "genre": "Comedy",
    "duration": 130,
    "basePrice": 11.99,
    "regularPrice": 11.99,
    "vipPrice": 17.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/pThyQovXQrw2m0s9x82twj48Jq4.jpg",
    "trailerUrl": "https://www.youtube.com/embed/qGqiHJTsRkQ",
    "releaseDate": "2019-11-27",
    "rating": "PG-13",
    "imdbRating": "7.9",
    "director": "Rian Johnson",
    "cast": "Daniel Craig, Chris Evans, Ana de Armas",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 80,
    "title": "Barbie",
    "contentType": "Movie",
    "description": "Barbie and Ken are having the time of their lives in Barbie Land until they get a chance to go to the real world.",
    "genre": "Comedy",
    "duration": 114,
    "basePrice": 11.99,
    "regularPrice": 11.99,
    "vipPrice": 17.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
    "trailerUrl": "https://www.youtube.com/embed/pBk4NYhWNMM",
    "releaseDate": "2023-07-21",
    "rating": "PG-13",
    "imdbRating": "6.9",
    "director": "Greta Gerwig",
    "cast": "Margot Robbie, Ryan Gosling, America Ferrera",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 81,
    "title": "The Conjuring",
    "contentType": "Movie",
    "description": "Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse.",
    "genre": "Horror",
    "duration": 112,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
    "trailerUrl": "https://www.youtube.com/embed/k10ETZ41q5o",
    "releaseDate": "2013-07-19",
    "rating": "R",
    "imdbRating": "7.5",
    "director": "James Wan",
    "cast": "Vera Farmiga, Patrick Wilson, Lili Taylor",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 82,
    "title": "A Quiet Place",
    "contentType": "Movie",
    "description": "A family struggles for survival in a world where most humans have been killed by blind but noise-sensitive creatures.",
    "genre": "Horror",
    "duration": 90,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg",
    "trailerUrl": "https://www.youtube.com/embed/WR7cc5t7tv8",
    "releaseDate": "2018-04-06",
    "rating": "PG-13",
    "imdbRating": "7.5",
    "director": "John Krasinski",
    "cast": "Emily Blunt, John Krasinski, Millicent Simmonds",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 83,
    "title": "Get Out",
    "contentType": "Movie",
    "description": "A young African-American visits his white girlfriend's parents for the weekend, where his simmering uneasiness turns into a nightmare.",
    "genre": "Horror",
    "duration": 104,
    "basePrice": 11.99,
    "regularPrice": 11.99,
    "vipPrice": 17.98,
    "posterUrl": "https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg",
    "trailerUrl": "https://www.youtube.com/embed/DzfpyUB60YY",
    "releaseDate": "2017-02-24",
    "rating": "R",
    "imdbRating": "7.8",
    "director": "Jordan Peele",
    "cast": "Daniel Kaluuya, Allison Williams, Bradley Whitford",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 84,
    "title": "The Shining",
    "contentType": "Movie",
    "description": "A family heads to an isolated hotel for the winter where a sinister presence influences the father into violence.",
    "genre": "Horror",
    "duration": 146,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/xazWoLealQwEgqZ89MLZklLZD3k.jpg",
    "trailerUrl": "https://www.youtube.com/embed/5Cb3ik6zP2I",
    "releaseDate": "1980-05-23",
    "rating": "R",
    "imdbRating": "8.4",
    "director": "Stanley Kubrick",
    "cast": "Jack Nicholson, Shelley Duvall, Danny Lloyd",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 85,
    "title": "It",
    "contentType": "Movie",
    "description": "In the summer of 1989, a group of bullied kids band together to destroy a shape-shifting monster disguised as a clown.",
    "genre": "Horror",
    "duration": 135,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/9E2y5Q7WlCVNEhP5GiVTjhEhx1o.jpg",
    "trailerUrl": "https://www.youtube.com/embed/FnCdOQsX5kc",
    "releaseDate": "2017-09-08",
    "rating": "R",
    "imdbRating": "7.3",
    "director": "Andy Muschietti",
    "cast": "Bill Skarsgård, Jaeden Martell, Finn Wolfhard",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 86,
    "title": "Hereditary",
    "contentType": "Movie",
    "description": "A grieving family is haunted by tragic and disturbing occurrences after the death of their secretive grandmother.",
    "genre": "Horror",
    "duration": 127,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/p9fmuz2Oj3HtEJEqbIwkFGUhVUu.jpg",
    "trailerUrl": "https://www.youtube.com/embed/V6wWKNij_1M",
    "releaseDate": "2018-06-08",
    "rating": "R",
    "imdbRating": "7.3",
    "director": "Ari Aster",
    "cast": "Toni Collette, Milly Shapiro, Gabriel Byrne",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 87,
    "title": "The Exorcist",
    "contentType": "Movie",
    "description": "When a teenage girl is possessed by a mysterious entity, her mother seeks the help of two priests to save her daughter.",
    "genre": "Horror",
    "duration": 122,
    "basePrice": 10.99,
    "regularPrice": 10.99,
    "vipPrice": 16.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/5x0CeVHJI8tcDx8tUUwYHQSNILq.jpg",
    "trailerUrl": "https://www.youtube.com/embed/YDGw1MTEe9k",
    "releaseDate": "1973-12-26",
    "rating": "R",
    "imdbRating": "8.1",
    "director": "William Friedkin",
    "cast": "Ellen Burstyn, Max von Sydow, Linda Blair",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 88,
    "title": "Insidious",
    "contentType": "Movie",
    "description": "A family looks to prevent evil spirits from trapping their comatose child in a realm called The Further.",
    "genre": "Horror",
    "duration": 103,
    "basePrice": 10.99,
    "regularPrice": 10.99,
    "vipPrice": 16.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/tmlDFIUpGRKiuZr9Iuiy3G6k4b5.jpg",
    "trailerUrl": "https://www.youtube.com/embed/zuZnRUcoWos",
    "releaseDate": "2011-04-01",
    "rating": "PG-13",
    "imdbRating": "6.8",
    "director": "James Wan",
    "cast": "Patrick Wilson, Rose Byrne, Ty Simpkins",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  },
  {
    "id": 89,
    "title": "Alien",
    "contentType": "Movie",
    "description": "The crew of a commercial spacecraft encounter a deadly lifeform after investigating an unknown transmission.",
    "genre": "Horror",
    "duration": 117,
    "basePrice": 11.49,
    "regularPrice": 11.49,
    "vipPrice": 17.23,
    "posterUrl": "https://image.tmdb.org/t/p/w500/vfrQk5IPloGg1v9Rzbh2Eg3VGyM.jpg",
    "trailerUrl": "https://www.youtube.com/embed/LjLamj-b0I8",
    "releaseDate": "1979-05-25",
    "rating": "R",
    "imdbRating": "8.5",
    "director": "Ridley Scott",
    "cast": "Sigourney Weaver, Tom Skerritt, John Hurt",
    "showTimes": "11:00,14:30,18:00,21:30",
    "showTimesList": [
      "11:00",
      "14:30",
      "18:00",
      "21:30"
    ],
    "active": true
  },
  {
    "id": 90,
    "title": "Scream",
    "contentType": "Movie",
    "description": "A year after the murder of her mother, a teenage girl is terrorized by a masked killer who targets her and her friends.",
    "genre": "Horror",
    "duration": 111,
    "basePrice": 10.99,
    "regularPrice": 10.99,
    "vipPrice": 16.48,
    "posterUrl": "https://image.tmdb.org/t/p/w500/3O3klyyYpAZBZU4n7tLLNNv4J0T.jpg",
    "trailerUrl": "https://www.youtube.com/embed/AWm_mkbdpCA",
    "releaseDate": "1996-12-20",
    "rating": "R",
    "imdbRating": "7.4",
    "director": "Wes Craven",
    "cast": "Neve Campbell, Courteney Cox, David Arquette",
    "showTimes": "10:30,14:00,17:30,21:00",
    "showTimesList": [
      "10:30",
      "14:00",
      "17:30",
      "21:00"
    ],
    "active": true
  }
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
