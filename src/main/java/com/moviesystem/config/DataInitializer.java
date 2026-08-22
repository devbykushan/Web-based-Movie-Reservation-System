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
            List<Movie> top20 = new ArrayList<>();

            top20.add(new Movie(
                    "The Shawshank Redemption",
                    "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
                    "Drama / Crime",
                    142,
                    1400.0,
                    "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(120),
                    "R (IMDb 9.3)",
                    "Frank Darabont",
                    "Tim Robbins, Morgan Freeman, Bob Gunton, William Sadler",
                    "10:00,13:30,17:00,20:30"
            ));

            top20.add(new Movie(
                    "The Godfather",
                    "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
                    "Crime / Drama",
                    175,
                    1500.0,
                    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(110),
                    "R (IMDb 9.2)",
                    "Francis Ford Coppola",
                    "Marlon Brando, Al Pacino, James Caan, Robert Duvall",
                    "11:00,15:00,19:00,22:30"
            ));

            top20.add(new Movie(
                    "The Dark Knight",
                    "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological tests of his ability to fight injustice.",
                    "Action / Crime / Drama",
                    152,
                    1600.0,
                    "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(90),
                    "PG-13 (IMDb 9.0)",
                    "Christopher Nolan",
                    "Christian Bale, Heath Ledger, Aaron Eckhart, Michael Caine",
                    "10:30,13:45,17:15,20:45"
            ));

            top20.add(new Movie(
                    "The Godfather Part II",
                    "The early life and career of Vito Corleone in 1920s New York City is portrayed, while his son, Michael, expands and tightens his grip on the family crime syndicate.",
                    "Crime / Drama",
                    202,
                    1500.0,
                    "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(80),
                    "R (IMDb 9.0)",
                    "Francis Ford Coppola",
                    "Al Pacino, Robert De Niro, Robert Duvall, Diane Keaton",
                    "12:00,16:30,21:00"
            ));

            top20.add(new Movie(
                    "12 Angry Men",
                    "The jury in a New York City murder trial is frustrated by a single member whose skeptical caution forces them to more carefully consider the evidence before jumping to a hasty verdict.",
                    "Crime / Drama",
                    96,
                    1200.0,
                    "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(70),
                    "Approved (IMDb 9.0)",
                    "Sidney Lumet",
                    "Henry Fonda, Lee J. Cobb, Martin Balsam, John Fiedler",
                    "11:15,14:00,16:45,19:30"
            ));

            top20.add(new Movie(
                    "Schindler's List",
                    "In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce after witnessing their persecution by the Nazis.",
                    "Biography / Drama / History",
                    195,
                    1450.0,
                    "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(65),
                    "R (IMDb 9.0)",
                    "Steven Spielberg",
                    "Liam Neeson, Ralph Fiennes, Ben Kingsley, Caroline Goodall",
                    "10:00,14:30,19:00"
            ));

            top20.add(new Movie(
                    "The Lord of the Rings: The Return of the King",
                    "Gandalf and Aragorn lead the World of Men against Sauron's army to draw his gaze from Frodo and Sam as they approach Mount Doom with the One Ring.",
                    "Action / Adventure / Drama",
                    201,
                    1600.0,
                    "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(60),
                    "PG-13 (IMDb 9.0)",
                    "Peter Jackson",
                    "Elijah Wood, Viggo Mortensen, Ian McKellen, Orlando Bloom",
                    "11:00,15:30,20:00"
            ));

            top20.add(new Movie(
                    "Pulp Fiction",
                    "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
                    "Crime / Drama",
                    154,
                    1350.0,
                    "https://images.unsplash.com/photo-1574267432553-4b4628081c31?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(55),
                    "R (IMDb 8.9)",
                    "Quentin Tarantino",
                    "John Travolta, Uma Thurman, Samuel L. Jackson, Bruce Willis",
                    "12:30,16:00,19:30,22:45"
            ));

            top20.add(new Movie(
                    "The Lord of the Rings: The Fellowship of the Ring",
                    "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.",
                    "Action / Adventure / Drama",
                    178,
                    1550.0,
                    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(50),
                    "PG-13 (IMDb 8.9)",
                    "Peter Jackson",
                    "Elijah Wood, Ian McKellen, Orlando Bloom, Sean Bean",
                    "10:15,14:15,18:15,21:45"
            ));

            top20.add(new Movie(
                    "The Good, the Bad and the Ugly",
                    "A bounty hunting scam joins two men in an uneasy alliance against a third in a race to find a fortune in gold buried in a remote cemetery.",
                    "Adventure / Western",
                    178,
                    1300.0,
                    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(45),
                    "Approved (IMDb 8.8)",
                    "Sergio Leone",
                    "Clint Eastwood, Eli Wallach, Lee Van Cleef, Aldo Giuffre",
                    "13:00,17:00,20:45"
            ));

            top20.add(new Movie(
                    "Forrest Gump",
                    "The history of the United States from the 1950s to the '70s unfolds from the perspective of an Alabama man with an IQ of 75 who yearns to be reunited with his childhood sweetheart.",
                    "Drama / Romance",
                    142,
                    1350.0,
                    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(40),
                    "PG-13 (IMDb 8.8)",
                    "Robert Zemeckis",
                    "Tom Hanks, Robin Wright, Gary Sinise, Sally Field",
                    "10:45,14:00,17:30,20:45"
            ));

            top20.add(new Movie(
                    "Fight Club",
                    "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.",
                    "Drama",
                    139,
                    1400.0,
                    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(35),
                    "R (IMDb 8.8)",
                    "David Fincher",
                    "Brad Pitt, Edward Norton, Helena Bonham Carter, Meat Loaf",
                    "12:15,15:30,18:45,22:00"
            ));

            top20.add(new Movie(
                    "The Lord of the Rings: The Two Towers",
                    "While Frodo and Sam edge closer to Mordor with the help of the shifty Gollum, the divided fellowship makes a stand against Sauron's new ally, Saruman.",
                    "Action / Adventure / Drama",
                    179,
                    1550.0,
                    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(30),
                    "PG-13 (IMDb 8.8)",
                    "Peter Jackson",
                    "Elijah Wood, Ian McKellen, Viggo Mortensen, Andy Serkis",
                    "10:30,14:30,18:30"
            ));

            top20.add(new Movie(
                    "Inception",
                    "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
                    "Action / Adventure / Sci-Fi",
                    148,
                    1450.0,
                    "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(25),
                    "PG-13 (IMDb 8.8)",
                    "Christopher Nolan",
                    "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page, Tom Hardy",
                    "11:00,14:30,18:00,21:30"
            ));

            top20.add(new Movie(
                    "Star Wars: Episode V - The Empire Strikes Back",
                    "After the Rebels are overpowered by the Empire, Luke Skywalker begins Jedi training with Yoda, while his friends are pursued across the galaxy by Darth Vader.",
                    "Action / Adventure / Fantasy",
                    124,
                    1500.0,
                    "https://images.unsplash.com/photo-1518331647614-7a1f04cd34cf?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(20),
                    "PG (IMDb 8.7)",
                    "Irvin Kershner",
                    "Mark Hamill, Harrison Ford, Carrie Fisher, Billy Dee Williams",
                    "10:00,13:00,16:15,19:30,22:15"
            ));

            top20.add(new Movie(
                    "The Matrix",
                    "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.",
                    "Action / Sci-Fi",
                    136,
                    1400.0,
                    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(18),
                    "R (IMDb 8.7)",
                    "Lana Wachowski, Lilly Wachowski",
                    "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss, Hugo Weaving",
                    "11:30,14:45,18:00,21:15"
            ));

            top20.add(new Movie(
                    "Goodfellas",
                    "The story of Henry Hill and his life in the mafia, covering his relationship with his wife Karen and his mob partners Jimmy Conway and Tommy DeVito.",
                    "Biography / Crime / Drama",
                    145,
                    1350.0,
                    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(15),
                    "R (IMDb 8.7)",
                    "Martin Scorsese",
                    "Robert De Niro, Ray Liotta, Joe Pesci, Lorraine Bracco",
                    "12:00,15:30,19:00,22:30"
            ));

            top20.add(new Movie(
                    "One Flew Over the Cuckoo's Nest",
                    "In the Fall of 1963, a Korean War veteran and criminal pleads insanity and is admitted to a mental institution, where he rallies the scared patients against the tyrannical head nurse.",
                    "Drama",
                    133,
                    1300.0,
                    "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(12),
                    "R (IMDb 8.7)",
                    "Milos Forman",
                    "Jack Nicholson, Louise Fletcher, Will Sampson, Danny DeVito",
                    "10:30,13:45,17:00,20:15"
            ));

            top20.add(new Movie(
                    "Interstellar",
                    "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.",
                    "Adventure / Drama / Sci-Fi",
                    169,
                    1550.0,
                    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(8),
                    "PG-13 (IMDb 8.7)",
                    "Christopher Nolan",
                    "Matthew McConaughey, Anne Hathaway, Jessica Chastain, Michael Caine",
                    "10:00,14:00,18:00,21:45"
            ));

            top20.add(new Movie(
                    "Spirited Away",
                    "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.",
                    "Animation / Adventure / Family",
                    125,
                    1300.0,
                    "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(5),
                    "PG (IMDb 8.6)",
                    "Hayao Miyazaki",
                    "Rumi Hiiragi, Miyu Irino, Mari Natsuki, Takashi Naito",
                    "10:00,12:45,15:30,18:15,21:00"
            ));

            movieRepository.saveAll(top20);
            System.out.println("✅ DataInitializer: IMDb Top 20 Movies initialized.");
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
