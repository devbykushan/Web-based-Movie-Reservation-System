package com.moviesystem.controller.api;

import com.moviesystem.model.Theater;
import com.moviesystem.model.TheaterSeat;
import com.moviesystem.service.MovieBookingService;
import com.moviesystem.service.TheaterSeatService;
import com.moviesystem.service.TheaterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/theaters")
@CrossOrigin(originPatterns = "*", allowCredentials = "true")
public class TheaterApiController {

    @Autowired
    private TheaterService theaterService;

    @Autowired
    private TheaterSeatService seatService;

    @Autowired
    private MovieBookingService bookingService;

    @GetMapping
    public ResponseEntity<List<Theater>> getAllTheaters() {
        return ResponseEntity.ok(theaterService.getActiveTheaters());
    }

    @GetMapping("/{theaterId}/seats")
    public ResponseEntity<List<TheaterSeat>> getSeats(
            @PathVariable Long theaterId,
            @RequestParam(required = false) Long movieId,
            @RequestParam(required = false) String showtime,
            @RequestParam(required = false) String date) {

        List<TheaterSeat> seats = seatService.getSeatsByTheaterId(theaterId);

        if (movieId != null && showtime != null && date != null) {
            seats = bookingService.getSeatsWithBookingStatus(seats, movieId, showtime, date);
        }

        return ResponseEntity.ok(seats);
    }

    @PostMapping
    public ResponseEntity<Theater> createTheater(@RequestBody Theater theater) {
        Theater saved = theaterService.createTheater(theater);
        return ResponseEntity.ok(saved);
    }
}
