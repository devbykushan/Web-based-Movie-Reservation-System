package com.moviesystem.controller.api;

import com.moviesystem.model.MovieBooking;
import com.moviesystem.model.TheaterSeat;
import com.moviesystem.repository.MovieBookingRepository;
import com.moviesystem.repository.TheaterSeatRepository;
import com.moviesystem.service.MovieBookingService;
import com.moviesystem.service.TheaterSeatService;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(originPatterns = "*", allowCredentials = "true")
public class BookingApiController {

    @Autowired
    private MovieBookingService bookingService;

    @Autowired
    private MovieBookingRepository bookingRepository;

    @Autowired
    private TheaterSeatRepository seatRepository;

    public static class BookingCreateRequest {
        private Long userId;
        private Long movieId;
        private Long theaterId;
        private String showtime;
        private String date;
        private List<Long> seatIds;

        public Long getUserId() { return userId; }
        public void setUserId(Long userId) { this.userId = userId; }
        public Long getMovieId() { return movieId; }
        public void setMovieId(Long movieId) { this.movieId = movieId; }
        public Long getTheaterId() { return theaterId; }
        public void setTheaterId(Long theaterId) { this.theaterId = theaterId; }
        public String getShowtime() { return showtime; }
        public void setShowtime(String showtime) { this.showtime = showtime; }
        public String getDate() { return date; }
        public void setDate(String date) { this.date = date; }
        public List<Long> getSeatIds() { return seatIds; }
        public void setSeatIds(List<Long> seatIds) { this.seatIds = seatIds; }
    }

    @PostMapping
    public ResponseEntity<?> createBooking(@RequestBody BookingCreateRequest request, HttpSession session) {
        try {
            Long userId = request.getUserId();
            if (userId == null) {
                userId = (Long) session.getAttribute("userId");
            }
            if (userId == null) {
                userId = 1L; // Fallback to default user if guest checkout
            }

            String date = request.getDate() != null ? request.getDate() : java.time.LocalDate.now().toString();

            MovieBooking booking = bookingService.createPendingBooking(
                    userId,
                    request.getMovieId(),
                    request.getTheaterId(),
                    request.getShowtime(),
                    date,
                    request.getSeatIds()
            );

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("bookingReference", booking.getBookingReference());
            response.put("bookingId", booking.getId());
            response.put("totalPrice", booking.getTotalPrice());
            response.put("totalSeats", booking.getTotalSeats());
            response.put("vipSeats", booking.getVipSeats());
            response.put("regularSeats", booking.getRegularSeats());
            response.put("expiresAt", booking.getExpiresAt());

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    @GetMapping("/{reference}")
    public ResponseEntity<?> getBookingByReference(@PathVariable String reference) {
        Optional<MovieBooking> bookingOpt = bookingRepository.findByBookingReference(reference);
        if (bookingOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        MovieBooking booking = bookingOpt.get();
        Map<String, Object> map = buildBookingDetailMap(booking);
        return ResponseEntity.ok(map);
    }

    @GetMapping("/my")
    public ResponseEntity<?> getMyBookings(@RequestParam(required = false) Long userId, HttpSession session) {
        Long resolvedUserId = userId != null ? userId : (Long) session.getAttribute("userId");
        if (resolvedUserId == null) {
            resolvedUserId = 1L; // Default demo user fallback
        }

        List<MovieBooking> bookings = bookingRepository.findByUserId(resolvedUserId);
        List<Map<String, Object>> response = bookings.stream()
                .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                .map(this::buildBookingDetailMap)
                .collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }

    @PostMapping("/{reference}/cancel")
    public ResponseEntity<?> cancelBooking(@PathVariable String reference) {
        try {
            bookingService.cancelBooking(reference);
            return ResponseEntity.ok(Map.of("success", true, "message", "Booking cancelled successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    private Map<String, Object> buildBookingDetailMap(MovieBooking booking) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", booking.getId());
        map.put("bookingReference", booking.getBookingReference());
        map.put("showtime", booking.getShowtime());
        map.put("bookingDate", booking.getBookingDate());
        map.put("totalPrice", booking.getTotalPrice());
        map.put("totalSeats", booking.getTotalSeats());
        map.put("vipSeats", booking.getVipSeats());
        map.put("regularSeats", booking.getRegularSeats());
        map.put("status", booking.getStatus().name());
        map.put("createdAt", booking.getCreatedAt());
        map.put("expiresAt", booking.getExpiresAt());
        map.put("confirmedAt", booking.getConfirmedAt());

        if (booking.getMovie() != null) {
            map.put("movieId", booking.getMovie().getId());
            map.put("movieTitle", booking.getMovie().getTitle());
            map.put("moviePoster", booking.getMovie().getPosterUrl());
            map.put("genre", booking.getMovie().getGenre());
            map.put("duration", booking.getMovie().getDuration());
        }

        if (booking.getTheater() != null) {
            map.put("theaterId", booking.getTheater().getId());
            map.put("theaterName", booking.getTheater().getTheaterName());
        }

        // Parse seat names from seat IDs
        if (booking.getSeatIds() != null && !booking.getSeatIds().isEmpty()) {
            List<Long> seatIdList = Arrays.stream(booking.getSeatIds().split(","))
                    .map(String::trim)
                    .filter(s -> !s.isEmpty())
                    .map(Long::parseLong)
                    .collect(Collectors.toList());

            List<TheaterSeat> seats = seatRepository.findAllById(seatIdList);
            List<String> seatNumbers = seats.stream().map(TheaterSeat::getSeatNumber).collect(Collectors.toList());
            map.put("seatNumbers", seatNumbers);
        } else {
            map.put("seatNumbers", List.of());
        }

        return map;
    }
}
