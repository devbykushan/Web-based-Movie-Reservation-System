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
            Movie m1 = new Movie(
                    "Dune: Part Two",
                    "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future.",
                    "Sci-Fi / Action / Adventure",
                    166,
                    1400.0,
                    "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(10),
                    "PG-13",
                    "Denis Villeneuve",
                    "Timothée Chalamet, Zendaya, Rebecca Ferguson, Javier Bardem",
                    "10:00,13:30,17:00,20:30"
            );
            movieRepository.save(m1);

            Movie m2 = new Movie(
                    "Oppenheimer",
                    "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.",
                    "Biography / Drama / History",
                    180,
                    1300.0,
                    "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(25),
                    "R",
                    "Christopher Nolan",
                    "Cillian Murphy, Emily Blunt, Matt Damon, Robert Downey Jr.",
                    "11:00,15:00,19:00,22:15"
            );
            movieRepository.save(m2);

            Movie m3 = new Movie(
                    "Inception",
                    "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
                    "Sci-Fi / Action / Thriller",
                    148,
                    1200.0,
                    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(60),
                    "PG-13",
                    "Christopher Nolan",
                    "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page, Tom Hardy",
                    "10:30,14:00,17:30,21:00"
            );
            movieRepository.save(m3);

            Movie m4 = new Movie(
                    "Interstellar",
                    "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.",
                    "Sci-Fi / Adventure / Drama",
                    169,
                    1250.0,
                    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(90),
                    "PG-13",
                    "Christopher Nolan",
                    "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
                    "12:00,16:00,19:30"
            );
            movieRepository.save(m4);

            Movie m5 = new Movie(
                    "Spider-Man: Across the Spider-Verse",
                    "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.",
                    "Animation / Action / Adventure",
                    140,
                    1100.0,
                    "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().minusDays(15),
                    "PG",
                    "Joaquim Dos Santos, Kemp Powers",
                    "Shameik Moore, Hailee Steinfeld, Oscar Isaac",
                    "10:15,13:00,15:45,18:30,21:15"
            );
            movieRepository.save(m5);

            Movie m6 = new Movie(
                    "Deadpool & Wolverine",
                    "Wolverine is recovering from his injuries when he crosses paths with the loudmouth Deadpool. They team up to defeat a common enemy.",
                    "Action / Comedy / Sci-Fi",
                    128,
                    1500.0,
                    "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
                    LocalDate.now().plusDays(5),
                    "R",
                    "Shawn Levy",
                    "Ryan Reynolds, Hugh Jackman, Emma Corrin",
                    "11:30,14:30,17:45,21:00"
            );
            movieRepository.save(m6);

            System.out.println("✅ DataInitializer: Movies initialized.");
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
