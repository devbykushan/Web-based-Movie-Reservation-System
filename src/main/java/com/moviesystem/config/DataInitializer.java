package com.moviesystem.config;

import com.moviesystem.model.*;
import com.moviesystem.repository.*;
import com.moviesystem.service.TheaterSeatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private MovieRepository movieRepository;

    @Autowired
    private TheaterRepository theaterRepository;

    @Autowired
    private TheaterSeatRepository seatRepository;

    @Autowired
    private TheaterSeatService seatService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DiscountCouponRepository couponRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        try {
            initUsers();
        } catch (Exception e) {
            System.out.println("⚠️ DataInitializer users note: " + e.getMessage());
        }
        try {
            initTheatersAndSeats();
        } catch (Exception e) {
            System.out.println("⚠️ DataInitializer theaters note: " + e.getMessage());
        }
        try {
            initMovies();
        } catch (Exception e) {
            System.out.println("⚠️ DataInitializer movies note: " + e.getMessage());
        }
        try {
            initCoupons();
        } catch (Exception e) {
            System.out.println("⚠️ DataInitializer coupons note: " + e.getMessage());
        }
    }

    private void initUsers() {
        if (userRepository.count() == 0) {
            User demoUser = new User();
            demoUser.setUsername("demo_user");
            demoUser.setEmail("user@cinevista.com");
            demoUser.setPassword(passwordEncoder.encode("password123"));
            demoUser.setFullName("Alexander Wright");
            demoUser.setPhoneNumber("+1 (555) 234-5678");
            demoUser.setStatus(User.UserStatus.ACTIVE);
            userRepository.save(demoUser);

            User adminUser = new User();
            adminUser.setUsername("admin");
            adminUser.setEmail("admin@cinevista.com");
            adminUser.setPassword(passwordEncoder.encode("admin123"));
            adminUser.setFullName("System Administrator");
            adminUser.setPhoneNumber("+1 (555) 999-0000");
            adminUser.setStatus(User.UserStatus.ACTIVE);
            userRepository.save(adminUser);

            System.out.println("✅ DataInitializer: Sample users initialized.");
        }
    }

    private void initTheatersAndSeats() {
        if (theaterRepository.count() == 0) {
            Theater imax = new Theater("IMAX Laser Grand Hall", "Ultimate cinematic realism with 4K laser projection & 12-channel audio", 50);
            imax.setIsActive(true);
            imax.setCurrentSeats(50);
            theaterRepository.save(imax);
            generateSampleSeats(imax, 5, 10);

            Theater dolby = new Theater("Dolby Atmos Screen 2", "Precision spatial sound and high contrast HDR cinema screen", 40);
            dolby.setIsActive(true);
            dolby.setCurrentSeats(40);
            theaterRepository.save(dolby);
            generateSampleSeats(dolby, 4, 10);

            Theater vip = new Theater("VIP Gold Class Lounge", "Ultra luxury recliners, gourmet dining service & blankets", 24);
            vip.setIsActive(true);
            vip.setCurrentSeats(24);
            theaterRepository.save(vip);
            generateSampleSeats(vip, 3, 8);

            System.out.println("✅ DataInitializer: Theaters and seats initialized.");
        }
    }

    private void generateSampleSeats(Theater theater, int rows, int cols) {
        String[] rowLetters = {"A", "B", "C", "D", "E", "F", "G"};
        for (int r = 0; r < rows; r++) {
            String rowLetter = rowLetters[r];
            TheaterSeat.SeatSection section;
            TheaterSeat.SeatType type;

            if (r == 0 || r == 1) {
                section = TheaterSeat.SeatSection.VIP;
                type = TheaterSeat.SeatType.PREMIUM;
            } else if (r == rows - 1) {
                section = TheaterSeat.SeatSection.SECTION_B;
                type = TheaterSeat.SeatType.REGULAR;
            } else {
                section = TheaterSeat.SeatSection.SECTION_A;
                type = TheaterSeat.SeatType.REGULAR;
            }

            for (int c = 1; c <= cols; c++) {
                TheaterSeat seat = new TheaterSeat();
                seat.setTheater(theater);
                seat.setSeatNumber(rowLetter + c);
                seat.setRowNumber(r + 1);
                seat.setColumnNumber(c);
                seat.setSeatSection(section);
                seat.setSeatType(type);
                seat.setSeatStatus(TheaterSeat.SeatStatus.AVAILABLE);
                seat.setIsActive(true);
                seat.setIsDeleted(false);
                seatRepository.save(seat);
            }
        }
    }

    private void initMovies() {
        if (movieRepository.count() == 0) {
            List<Movie> movies2025 = new ArrayList<>();

            // 🌟 Top Acclaimed Films of 2025
            movies2025.add(new Movie(
                    "One Battle After Another",
                    "A gritty wartime epic charting the harrowing journey of soldiers facing relentless odds on foreign soil.",
                    "Action / Drama / War",
                    145,
                    1500.0,
                    "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 3, 14),
                    "R (2025 Acclaimed)",
                    "Edward Berger",
                    "Aaron Taylor-Johnson, Paul Mescal, Mark Strong",
                    "10:30,14:00,17:30,21:00"
            ));

            movies2025.add(new Movie(
                    "Wake Up Dead Man",
                    "Benoit Blanc returns to untangle his most dangerous and atmospheric puzzle yet in a sprawling Gothic mystery.",
                    "Mystery / Crime / Comedy",
                    138,
                    1600.0,
                    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 11, 28),
                    "PG-13 (2025 Acclaimed)",
                    "Rian Johnson",
                    "Daniel Craig, Josh Brolin, Mila Kunis, Jeremy Renner, Glenn Close, Cailee Spaeny",
                    "11:00,14:30,18:00,21:30"
            ));

            movies2025.add(new Movie(
                    "Frankenstein",
                    "Guillermo del Toro's definitive Gothic vision of Mary Shelley's tragic tale of creation, obsession, and humanity.",
                    "Sci-Fi / Horror / Drama",
                    150,
                    1650.0,
                    "https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 10, 24),
                    "R (2025 Acclaimed)",
                    "Guillermo del Toro",
                    "Oscar Isaac, Jacob Elordi, Mia Goth, Christoph Waltz, Charles Dance",
                    "10:15,13:45,17:15,20:45"
            ));

            movies2025.add(new Movie(
                    "Weapons",
                    "An interconnected multi-story horror epic from the visionary director of Barbarian.",
                    "Horror / Mystery / Thriller",
                    132,
                    1550.0,
                    "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 8, 15),
                    "R (2025 Acclaimed)",
                    "Zach Cregger",
                    "Pedro Pascal, Renate Reinsve, Josh Brolin, Brian Tyree Henry, Austin Abrams",
                    "12:00,15:30,19:00,22:15"
            ));

            movies2025.add(new Movie(
                    "Marty Supreme",
                    "A fast-paced, electrifying biopic inspired by legendary table tennis champion Marty Reisman.",
                    "Biography / Comedy / Drama",
                    140,
                    1500.0,
                    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 12, 19),
                    "R (2025 Acclaimed)",
                    "Josh Safdie",
                    "Timothée Chalamet, Gwyneth Paltrow, Tyler the Creator, Odessa A'zion, Fran Drescher",
                    "10:45,14:15,17:45,21:15"
            ));

            movies2025.add(new Movie(
                    "Bugonia",
                    "Two conspiracy-obsessed young men kidnap the high-powered CEO of a major company, convinced she is an alien intent on destroying planet Earth.",
                    "Sci-Fi / Comedy / Drama",
                    128,
                    1600.0,
                    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 11, 7),
                    "R (2025 Acclaimed)",
                    "Yorgos Lanthimos",
                    "Emma Stone, Jesse Plemons, Willem Dafoe",
                    "11:30,15:00,18:30,22:00"
            ));

            movies2025.add(new Movie(
                    "Sinners",
                    "Twin brothers return to their hometown to start over, only to discover that an even greater supernatural evil is waiting to welcome them back.",
                    "Horror / Thriller / Action",
                    135,
                    1650.0,
                    "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 4, 18),
                    "R (2025 Acclaimed)",
                    "Ryan Coogler",
                    "Michael B. Jordan, Hailee Steinfeld, Jack O'Connell, Wunmi Mosaku, Delroy Lindo",
                    "10:00,13:30,17:00,20:30,23:00"
            ));

            movies2025.add(new Movie(
                    "The Secret Agent",
                    "A tense Cold War espionage thriller revolving around covert operatives caught between loyalty and survival.",
                    "Action / Thriller / Drama",
                    130,
                    1450.0,
                    "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 9, 26),
                    "PG-13 (2025 Acclaimed)",
                    "Park Chan-wook",
                    "Lee Byung-hun, Son Ye-jin, Park Hee-soon",
                    "11:15,14:45,18:15,21:45"
            ));

            movies2025.add(new Movie(
                    "Caught by the Tides",
                    "A poetic, decades-spanning exploration of love, transformation, and modern existence through changing eras.",
                    "Drama / Romance",
                    111,
                    1350.0,
                    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 5, 2),
                    "PG-13 (2025 Acclaimed)",
                    "Jia Zhangke",
                    "Zhao Tao, Li Zhubin, Zhou You",
                    "12:00,15:15,18:45"
            ));

            movies2025.add(new Movie(
                    "It Was Just an Accident",
                    "A sharp, provocative psychological thriller unraveling the escalating chaos following an innocent mishap.",
                    "Mystery / Thriller / Drama",
                    122,
                    1400.0,
                    "https://images.unsplash.com/photo-1574267432553-4b4628081c31?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 6, 20),
                    "R (2025 Acclaimed)",
                    "Ruben Östlund",
                    "Woody Harrelson, Harris Dickinson, Charlbi Dean",
                    "10:45,14:00,17:15,20:30"
            ));

            // 🚀 Notable Blockbusters & Sequels of 2025
            movies2025.add(new Movie(
                    "Superman",
                    "Superman embarks on a journey to reconcile his Kryptonian heritage with his human upbringing as Clark Kent of Smallville, Kansas.",
                    "Action / Sci-Fi / Adventure",
                    155,
                    1700.0,
                    "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 7, 11),
                    "PG-13 (2025 Blockbuster)",
                    "James Gunn",
                    "David Corenswet, Rachel Brosnahan, Nicholas Hoult, Edi Gathegi, Nathan Fillion",
                    "10:00,13:15,16:30,19:45,22:30"
            ));

            movies2025.add(new Movie(
                    "F1",
                    "A former Formula One driver returns to the grid to race alongside a rookie prodigy on the fictional APXGP team.",
                    "Action / Drama / Sport",
                    148,
                    1700.0,
                    "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 6, 27),
                    "PG-13 (2025 Blockbuster)",
                    "Joseph Kosinski",
                    "Brad Pitt, Damson Idris, Javier Bardem, Kerry Condon, Tobias Menzies",
                    "10:30,13:45,17:00,20:15,22:45"
            ));

            movies2025.add(new Movie(
                    "Zootopia 2",
                    "Detectives Judy Hopps and Nick Wilde find themselves on the twisting trail of a mysterious reptile who turns the mammal metropolis upside down.",
                    "Animation / Adventure / Comedy",
                    108,
                    1450.0,
                    "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 11, 26),
                    "PG (2025 Blockbuster)",
                    "Byron Howard, Jared Bush",
                    "Ginnifer Goodwin, Jason Bateman, Ke Huy Quan, Fortune Feimster, Shakira",
                    "10:00,12:30,15:00,17:30,20:00"
            ));

            movies2025.add(new Movie(
                    "Avatar: Fire and Ash",
                    "Jake Sully and Neytiri encounter the Ash People, a fierce and volcanic clan of Na'vi on Pandora.",
                    "Sci-Fi / Action / Adventure",
                    192,
                    1800.0,
                    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 12, 19),
                    "PG-13 (2025 Blockbuster)",
                    "James Cameron",
                    "Sam Worthington, Zoe Saldana, Sigourney Weaver, Stephen Lang, Oona Chaplin",
                    "11:00,15:30,20:00"
            ));

            movies2025.add(new Movie(
                    "Mission: Impossible - The Final Reckoning",
                    "Our lives are the sum of our choices. Ethan Hunt and his IMF team face their ultimate reckoning against the Entity.",
                    "Action / Adventure / Thriller",
                    165,
                    1750.0,
                    "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 5, 23),
                    "PG-13 (2025 Blockbuster)",
                    "Christopher McQuarrie",
                    "Tom Cruise, Hayley Atwell, Simon Pegg, Ving Rhames, Pom Klementieff, Angela Bassett",
                    "10:00,13:30,17:00,20:30,23:15"
            ));

            movies2025.add(new Movie(
                    "The Fantastic Four: First Steps",
                    "Marvel's First Family navigates a vibrant retro-futuristic 1960s world while facing the cosmic threat of Galactus.",
                    "Action / Adventure / Sci-Fi",
                    140,
                    1650.0,
                    "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 7, 25),
                    "PG-13 (2025 Blockbuster)",
                    "Matt Shakman",
                    "Pedro Pascal, Vanessa Kirby, Joseph Quinn, Ebon Moss-Bachrach, Ralph Ineson",
                    "10:15,13:30,16:45,20:00,22:30"
            ));

            movies2025.add(new Movie(
                    "28 Years Later",
                    "Nearly three decades after the initial rage virus outbreak, human survivors navigate an irrevocably transformed world.",
                    "Horror / Sci-Fi / Thriller",
                    125,
                    1550.0,
                    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 6, 20),
                    "R (2025 Blockbuster)",
                    "Danny Boyle",
                    "Cillian Murphy, Jodie Comer, Aaron Taylor-Johnson, Ralph Fiennes, Jack O'Connell",
                    "11:30,14:45,18:00,21:15,23:30"
            ));

            movies2025.add(new Movie(
                    "Tron: Ares",
                    "A highly sophisticated Program, Ares, is sent from the digital world into the real world on a perilous cross-dimensional mission.",
                    "Action / Sci-Fi / Adventure",
                    135,
                    1650.0,
                    "https://images.unsplash.com/photo-1518331647614-7a1f04cd34cf?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 10, 10),
                    "PG-13 (2025 Blockbuster)",
                    "Joachim Rønning",
                    "Jared Leto, Greta Lee, Evan Peters, Hasan Minhaj, Jodie Turner-Smith, Jeff Bridges",
                    "10:30,13:45,17:00,20:15,22:45"
            ));

            // 💥 Top Action Movies of 2025 & 2026
            movies2025.add(new Movie(
                    "Avengers: Doomsday",
                    "The Earth's Mightiest Heroes face the formidable Doctor Victor von Doom in a multiversal cataclysm.",
                    "Action / Sci-Fi / Adventure",
                    180,
                    1900.0,
                    "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2026, 5, 1),
                    "PG-13 (2026 Blockbuster)",
                    "Anthony Russo, Joe Russo",
                    "Robert Downey Jr., Benedict Cumberbatch, Pedro Pascal, Florence Pugh, Tom Holland",
                    "10:00,13:30,17:00,20:30,23:45"
            ));

            movies2025.add(new Movie(
                    "The Batman: Part II",
                    "Bruce Wayne navigates Gotham City's deep-rooted corruption and criminal underworld as a deadlier threat emerges from the shadows.",
                    "Action / Crime / Drama",
                    175,
                    1850.0,
                    "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2026, 10, 2),
                    "PG-13 (2026 Blockbuster)",
                    "Matt Reeves",
                    "Robert Pattinson, Zoë Kravitz, Andy Serkis, Jeffrey Wright, Colin Farrell",
                    "11:00,14:45,18:30,22:15"
            ));

            movies2025.add(new Movie(
                    "Ballerina (From the World of John Wick)",
                    "An assassin trained in the traditions of the Ruska Roma embarks on a brutal quest for vengeance against the killers of her family.",
                    "Action / Thriller / Crime",
                    132,
                    1650.0,
                    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 6, 6),
                    "R (2025 Action)",
                    "Len Wiseman",
                    "Ana de Armas, Keanu Reeves, Anjelica Huston, Gabriel Byrne, Lance Reddick, Ian McShane",
                    "10:45,14:00,17:15,20:45,23:15"
            ));

            movies2025.add(new Movie(
                    "Captain America: Brave New World",
                    "Sam Wilson finds himself in the middle of an international incident and must discover the motive behind a nefarious global plot.",
                    "Action / Sci-Fi / Adventure",
                    140,
                    1650.0,
                    "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 2, 14),
                    "PG-13 (2025 Action)",
                    "Julius Onah",
                    "Anthony Mackie, Harrison Ford, Danny Ramirez, Shira Haas, Giancarlo Esposito",
                    "10:15,13:30,16:45,20:00,22:30"
            ));

            movies2025.add(new Movie(
                    "Jurassic World Rebirth",
                    "A covert extraction team races against time to secure genetic material from the world's three most colossal dinosaur species.",
                    "Action / Sci-Fi / Adventure",
                    145,
                    1750.0,
                    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 7, 2),
                    "PG-13 (2025 Action)",
                    "Gareth Edwards",
                    "Scarlett Johansson, Jonathan Bailey, Mahershala Ali, Rupert Friend, Manuel Garcia-Rulfo",
                    "10:30,13:45,17:00,20:15,23:00"
            ));

            movies2025.add(new Movie(
                    "Thunderbolts*",
                    "An irreverent team-up featuring Marvel's least anticipated band of anti-heroes and reformed villains on high-stakes missions.",
                    "Action / Adventure / Sci-Fi",
                    138,
                    1600.0,
                    "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 5, 2),
                    "PG-13 (2025 Action)",
                    "Jake Schreier",
                    "Florence Pugh, Sebastian Stan, David Harbour, Wyatt Russell, Olga Kurylenko, Lewis Pullman",
                    "11:15,14:30,17:45,21:00"
            ));

            movies2025.add(new Movie(
                    "Predator: Badlands",
                    "On a remote planet in the future, two sisters discover their severed bonds are put to the ultimate test when hunted by the galaxy's apex predator.",
                    "Action / Sci-Fi / Thriller",
                    128,
                    1600.0,
                    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 11, 7),
                    "R (2025 Action)",
                    "Dan Trachtenberg",
                    "Elle Fanning",
                    "12:00,15:15,18:30,21:45"
            ));

            movies2025.add(new Movie(
                    "Mortal Kombat 2",
                    "Earthrealm's fiercest champions unite with Johnny Cage for the ultimate martial arts tournament to defend their world from Outworld.",
                    "Action / Fantasy / Martial Arts",
                    130,
                    1550.0,
                    "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 10, 24),
                    "R (2025 Action)",
                    "Simon McQuoid",
                    "Karl Urban, Lewis Tan, Jessica McNamee, Hiroyuki Sanada, Joe Taslim, Tati Gabrielle",
                    "11:30,14:45,18:00,21:30"
            ));

            movies2025.add(new Movie(
                    "Nobody 2",
                    "Hutch Mansell returns to unleash his lethal, long-dormant skills when dangerous international syndicates threaten his family.",
                    "Action / Crime / Thriller",
                    120,
                    1500.0,
                    "https://images.unsplash.com/photo-1574267432553-4b4628081c31?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 8, 15),
                    "R (2025 Action)",
                    "Timo Tjahjanto",
                    "Bob Odenkirk, Connie Nielsen, Christopher Lloyd, Sharon Stone",
                    "10:15,13:15,16:30,19:45,22:15"
            ));

            movies2025.add(new Movie(
                    "Karate Kid: Legends",
                    "Li Fong, a martial arts prodigy, moves from Beijing to New York and trains under the dual mentorship of Daniel LaRusso and Mr. Han.",
                    "Action / Drama / Martial Arts",
                    126,
                    1450.0,
                    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800&auto=format&fit=crop",
                    LocalDate.of(2025, 5, 30),
                    "PG-13 (2025 Action)",
                    "Jonathan Entwistle",
                    "Jackie Chan, Ralph Macchio, Ben Wang, Joshua Jackson, Ming-Na Wen",
                    "10:00,12:45,15:30,18:15,21:00"
            ));

            movieRepository.saveAll(movies2025);
            System.out.println("✅ DataInitializer: 2025/2026 Acclaimed, Blockbuster & Action Movies initialized.");
        }
    }

    private void initCoupons() {
        if (couponRepository.count() == 0) {
            DiscountCoupon c1 = new DiscountCoupon();
            c1.setCouponCode("CINEMA20");
            c1.setDescription("20% off all movie bookings above LKR 1,000");
            c1.setDiscountType(DiscountCoupon.DiscountType.PERCENTAGE);
            c1.setDiscountValue(new BigDecimal("20.00"));
            c1.setMinimumAmount(new BigDecimal("1000.00"));
            c1.setMaximumDiscount(new BigDecimal("1500.00"));
            c1.setValidFrom(LocalDate.now().minusDays(10));
            c1.setValidUntil(LocalDate.now().plusYears(1));
            c1.setActive(true);
            couponRepository.save(c1);

            DiscountCoupon c2 = new DiscountCoupon();
            c2.setCouponCode("WELCOME10");
            c2.setDescription("10% instant discount for new movie enthusiasts");
            c2.setDiscountType(DiscountCoupon.DiscountType.PERCENTAGE);
            c2.setDiscountValue(new BigDecimal("10.00"));
            c2.setMinimumAmount(new BigDecimal("500.00"));
            c2.setMaximumDiscount(new BigDecimal("500.00"));
            c2.setValidFrom(LocalDate.now().minusDays(10));
            c2.setValidUntil(LocalDate.now().plusYears(1));
            c2.setActive(true);
            couponRepository.save(c2);

            DiscountCoupon c3 = new DiscountCoupon();
            c3.setCouponCode("VIP500");
            c3.setDescription("Flat LKR 500 discount on premium VIP lounge tickets");
            c3.setDiscountType(DiscountCoupon.DiscountType.FIXED_AMOUNT);
            c3.setDiscountValue(new BigDecimal("500.00"));
            c3.setMinimumAmount(new BigDecimal("2000.00"));
            c3.setValidFrom(LocalDate.now().minusDays(10));
            c3.setValidUntil(LocalDate.now().plusYears(1));
            c3.setActive(true);
            couponRepository.save(c3);

            System.out.println("✅ DataInitializer: Discount coupons initialized.");
        }
    }
}
