package com.moviesystem.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import com.moviesystem.model.Movie;
import com.moviesystem.service.MovieService;
import com.moviesystem.service.TheaterService;
import com.moviesystem.service.TheaterSeatService;
import com.moviesystem.model.Theater;
import com.moviesystem.model.TheaterSeat;
import com.moviesystem.model.TheaterSeat.SeatSection;
import com.moviesystem.model.TheaterSeat.SeatStatus;

import jakarta.servlet.http.HttpSession;

@Controller
@RequestMapping("/admin/theater-manager")
public class TheaterManagerController {

    @Autowired
    private TheaterService theaterService;

    @Autowired
    private TheaterSeatService theaterSeatService;

    @Autowired
    private MovieService movieService;

    // Check if user is theater manager
    private boolean isTheaterManager(HttpSession session) {
        Boolean isAdmin = (Boolean) session.getAttribute("isAdmin");
        String role = (String) session.getAttribute("adminRole");
        return isAdmin != null && isAdmin && "THEATER_MANAGER".equals(role);
    }

    @GetMapping("")
    public String showDashboard(HttpSession session, Model model) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }

        var theaters = theaterService.getAllTheaters();
        var allSeats = theaters.stream()
                .flatMap(t -> theaterSeatService.getSeatsByTheaterId(t.getId()).stream())
                .toList();

        // Add dashboard statistics
        model.addAttribute("totalTheaters", theaters.size());
        model.addAttribute("totalSeats", allSeats.size());
        model.addAttribute("reservedSeats", allSeats.stream()
                .filter(seat -> seat.getSeatStatus() == SeatStatus.RESERVED)
                .count());
        model.addAttribute("occupiedSeats", allSeats.stream()
                .filter(seat -> seat.getSeatStatus() == SeatStatus.OCCUPIED)
                .count());
        model.addAttribute("recentTheaters", theaters.stream().limit(5).toList());

        return "admin/theater-manager/dashboard";
    }

    @GetMapping("/theaters")
    public String viewAllTheaters(HttpSession session, Model model) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }

        model.addAttribute("theaters", theaterService.getAllTheaters());
        return "admin/theater-manager/theaters";
    }

    @GetMapping("/create-theater")
    public String showCreateTheaterForm(HttpSession session) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }

        return "admin/theater-manager/create-theater";
    }

    @org.springframework.web.bind.annotation.PostMapping("/create-theater")
    public String createTheater(
            @org.springframework.web.bind.annotation.RequestParam("theaterName") String theaterName,
            @org.springframework.web.bind.annotation.RequestParam("description") String description,
            @org.springframework.web.bind.annotation.RequestParam("totalSeats") Integer totalSeats,
            HttpSession session,
            RedirectAttributes redirectAttributes) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }

        try {
            Theater theater = new Theater();
            theater.setTheaterName(theaterName);
            theater.setDescription(description);
            theater.setTotalSeats(totalSeats);
            theater.setIsActive(true);

            Theater savedTheater = theaterService.createTheater(theater);
            redirectAttributes.addFlashAttribute("successMessage", "Theater created successfully!");
            return "redirect:/admin/theater-manager/theaters";
        } catch (Exception e) {
            redirectAttributes.addFlashAttribute("errorMessage", "Error creating theater: " + e.getMessage());
            return "redirect:/admin/theater-manager/create-theater";
        }
    }

    @org.springframework.web.bind.annotation.PostMapping("/api/theaters")
    @org.springframework.web.bind.annotation.ResponseBody
    public Theater createTheaterApi(@org.springframework.web.bind.annotation.RequestBody java.util.Map<String, Object> payload,
                                    HttpSession session) {
        if (!isTheaterManager(session)) {
            throw new RuntimeException("Unauthorized");
        }

        try {
            Theater theater = new Theater();
            Object name = payload.get("theaterName");
            if (name != null) theater.setTheaterName(name.toString());
            Object desc = payload.get("description");
            if (desc != null) theater.setDescription(desc.toString());
            Object total = payload.get("totalSeats");
            if (total != null) {
                try {
                    theater.setTotalSeats(Integer.valueOf(total.toString()));
                } catch (Exception ignored) {
                }
            }
            theater.setIsActive(true);
            Theater saved = theaterService.createTheater(theater);
            return saved;
        } catch (Exception e) {
            throw new RuntimeException("Error creating theater: " + e.getMessage());
        }
    }

    @org.springframework.web.bind.annotation.PutMapping("/theaters/{theaterId}")
    @org.springframework.web.bind.annotation.ResponseBody
    public Theater updateTheater(
            @PathVariable Long theaterId,
            @org.springframework.web.bind.annotation.RequestBody Theater theaterDetails) {
        return theaterService.updateTheater(theaterId, theaterDetails);
    }

    @org.springframework.web.bind.annotation.DeleteMapping("/theaters/{theaterId}")
    @org.springframework.web.bind.annotation.ResponseBody
    public void deleteTheater(@PathVariable Long theaterId) {
        theaterService.deleteTheater(theaterId);
    }

    @GetMapping("/theater/{theaterId}/layout")
    public String viewTheaterLayout(@PathVariable Long theaterId,
                                   HttpSession session,
                                   Model model,
                                   RedirectAttributes redirectAttributes) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }

        var theaterOpt = theaterService.getTheaterById(theaterId);
        if (theaterOpt.isEmpty()) {
            redirectAttributes.addFlashAttribute("errorMessage", "Theater not found!");
            return "redirect:/admin/theater-manager/theaters";
        }

        var theater = theaterOpt.get();
        var seats = theaterSeatService.getSeatsByTheaterId(theaterId);

        model.addAttribute("theater", theater);
        model.addAttribute("seats", seats);
        model.addAttribute("seatSections", SeatSection.values());
        model.addAttribute("seatStatuses", SeatStatus.values());

        // Group seats by section for layout display
        var seatsBySection = seats.stream()
                .collect(Collectors.groupingBy(TheaterSeat::getSeatSection));
        model.addAttribute("seatsBySection", seatsBySection);

        // Get capacity info
        var capacityInfo = theaterSeatService.getSeatCapacityInfo(theaterId);
        model.addAttribute("capacityInfo", capacityInfo);

        return "admin/theater-manager/layout";
    }

    @org.springframework.web.bind.annotation.PostMapping("/theater/{theaterId}/generate-section")
    public String generateSeatsForSection(
            @PathVariable Long theaterId,
            @org.springframework.web.bind.annotation.RequestParam SeatSection section,
            @org.springframework.web.bind.annotation.RequestParam Integer numberOfSeats,
            @org.springframework.web.bind.annotation.RequestParam Integer seatsPerRow,
            HttpSession session,
            RedirectAttributes redirectAttributes) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }

        try {
            theaterSeatService.generateSeatsForSection(theaterId, section, numberOfSeats, seatsPerRow);
            redirectAttributes.addFlashAttribute("successMessage",
                "Successfully generated " + numberOfSeats + " seats for " + section.getDisplayName());
        } catch (Exception e) {
            redirectAttributes.addFlashAttribute("errorMessage", "Error generating seats: " + e.getMessage());
        }

        return "redirect:/admin/theater-manager/theater/" + theaterId + "/layout";
    }

    @org.springframework.web.bind.annotation.PostMapping("/theater/{theaterId}/replace-section")
    public String replaceSeatsForSection(
            @PathVariable Long theaterId,
            @org.springframework.web.bind.annotation.RequestParam SeatSection section,
            @org.springframework.web.bind.annotation.RequestParam Integer numberOfSeats,
            @org.springframework.web.bind.annotation.RequestParam Integer seatsPerRow,
            HttpSession session,
            RedirectAttributes redirectAttributes) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }

        try {
            theaterSeatService.replaceSeatSection(theaterId, section, numberOfSeats, seatsPerRow);
            redirectAttributes.addFlashAttribute("successMessage",
                "Successfully replaced seats for " + section.getDisplayName());
        } catch (Exception e) {
            redirectAttributes.addFlashAttribute("errorMessage", "Error replacing seats: " + e.getMessage());
        }

        return "redirect:/admin/theater-manager/theater/" + theaterId + "/layout";
    }

    @org.springframework.web.bind.annotation.DeleteMapping("/theater/{theaterId}/section/{section}")
    @org.springframework.web.bind.annotation.ResponseBody
    public Map<String, String> deleteSectionSeats(
            @PathVariable Long theaterId,
            @PathVariable SeatSection section,
            HttpSession session) {
        if (!isTheaterManager(session)) {
            throw new RuntimeException("Unauthorized");
        }

        try {
            theaterSeatService.deleteSectionSeats(theaterId, section);
            return Map.of("status", "success", "message", "Section deleted successfully");
        } catch (Exception e) {
            return Map.of("status", "error", "message", e.getMessage());
        }
    }

    @org.springframework.web.bind.annotation.PutMapping("/api/theater/seats/{seatId}/status")
    @org.springframework.web.bind.annotation.ResponseBody
    public TheaterSeat updateSeatStatus(
            @PathVariable Long seatId,
            @org.springframework.web.bind.annotation.RequestParam SeatStatus status) {

        return theaterSeatService.updateSeatStatus(seatId, status);
    }

    @org.springframework.web.bind.annotation.DeleteMapping("/api/theater/seats/{seatId}")
    @org.springframework.web.bind.annotation.ResponseBody
    public Map<String, String> deleteSeat(@PathVariable Long seatId) {
        try {
            theaterSeatService.deleteSeat(seatId);
            return Map.of("status", "success", "message", "Seat deleted successfully");
        } catch (Exception e) {
            return Map.of("status", "error", "message", e.getMessage());
        }
    }

    @GetMapping("/api/theater/{theaterId}/capacity")
    @org.springframework.web.bind.annotation.ResponseBody
    public TheaterSeatService.SeatCapacityInfo getCapacityInfo(@PathVariable Long theaterId) {
        return theaterSeatService.getSeatCapacityInfo(theaterId);
    }

    @GetMapping("/api/theater/{theaterId}/statistics")
    @org.springframework.web.bind.annotation.ResponseBody
    public TheaterSeatService.SeatStatistics getSeatStatistics(@PathVariable Long theaterId) {
        return theaterSeatService.getSeatStatistics(theaterId);
    }

    // New endpoints matching SlotManagerController structure
    @GetMapping("/theaters-list")
    public String viewAvailableTheaters(HttpSession session, Model model) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }

        List<Theater> theaters = theaterSeatService.getAvailableTheatersForSeats();
        model.addAttribute("theaters", theaters);
        return "admin/theater-manager/theaters-list";
    }

    @GetMapping("/theater/{theaterId}/seats")
    public String viewTheaterSeats(@PathVariable Long theaterId, HttpSession session, Model model,
            RedirectAttributes redirectAttributes) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }

        Optional<Theater> theaterOpt = theaterService.getTheaterById(theaterId);
        if (theaterOpt.isEmpty()) {
            redirectAttributes.addFlashAttribute("errorMessage", "Theater not found!");
            return "redirect:/admin/theater-manager/theaters";
        }

        model.addAttribute("theater", theaterOpt.get());
        model.addAttribute("seats", theaterSeatService.getSeatsByTheaterId(theaterId));
        model.addAttribute("statistics", theaterSeatService.getSeatStatistics(theaterId));

        return "admin/theater-manager/view-theater-seats";
    }

    @GetMapping("/theater/{theaterId}/generate-seats")
    public String showGenerateSeatsForm(@PathVariable Long theaterId, HttpSession session, Model model,
            RedirectAttributes redirectAttributes) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }

        try {
            Optional<Theater> theaterOpt = theaterService.getTheaterById(theaterId);
            if (theaterOpt.isEmpty()) {
                redirectAttributes.addFlashAttribute("errorMessage", "Theater not found!");
                return "redirect:/admin/theater-manager/theaters";
            }

            Theater theater = theaterOpt.get();

            // Debug logging
            System.out.println("Theater ID: " + theaterId);
            System.out.println("Theater Total Seats: " + theater.getTotalSeats());

            // Get capacity info
            TheaterSeatService.SeatCapacityInfo capacityInfo = theaterSeatService.getSeatCapacityInfo(theaterId);
            System.out.println("Capacity Info - Max: " + capacityInfo.getMaxCapacity()
                    + ", Current: " + capacityInfo.getCurrentSeats()
                    + ", Available: " + capacityInfo.getAvailableCapacity());

            // Add all required attributes
            model.addAttribute("theater", theater);
            model.addAttribute("sections", SeatSection.values());
            model.addAttribute("capacityInfo", capacityInfo);
            model.addAttribute("existingSeats", theaterSeatService.getSeatsByTheaterId(theaterId));

            return "admin/theater-manager/generate-seats";

        } catch (Exception e) {
            System.err.println("Error in showGenerateSeatsForm: " + e.getMessage());
            e.printStackTrace();
            redirectAttributes.addFlashAttribute("errorMessage", "Error loading page: " + e.getMessage());
            return "redirect:/admin/theater-manager/theaters";
        }
    }

    @org.springframework.web.bind.annotation.PostMapping("/theater/{theaterId}/generate-seats")
    public String generateSeats(@PathVariable Long theaterId,
            @org.springframework.web.bind.annotation.RequestParam SeatSection section,
            @org.springframework.web.bind.annotation.RequestParam int numberOfSeats,
            @org.springframework.web.bind.annotation.RequestParam(defaultValue = "10") int seatsPerRow,
            @org.springframework.web.bind.annotation.RequestParam(required = false, defaultValue = "false") boolean replace,
            HttpSession session,
            RedirectAttributes redirectAttributes) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }

        try {
            List<TheaterSeat> generatedSeats;

            if (replace) {
                // Replace existing section
                generatedSeats = theaterSeatService.replaceSeatSection(theaterId, section, numberOfSeats, seatsPerRow);
                redirectAttributes.addFlashAttribute("successMessage",
                        "Successfully replaced " + section.getDisplayName() + " with " + generatedSeats.size() + " new seats");
            } else {
                // Generate new seats
                generatedSeats = theaterSeatService.generateSeatsForSection(theaterId, section, numberOfSeats, seatsPerRow);
                redirectAttributes.addFlashAttribute("successMessage",
                        "Successfully generated " + generatedSeats.size() + " seats for " + section.getDisplayName());
            }

        } catch (RuntimeException e) {
            redirectAttributes.addFlashAttribute("errorMessage", e.getMessage());
            return "redirect:/admin/theater-manager/theater/" + theaterId + "/generate-seats";
        }

        return "redirect:/admin/theater-manager/theater/" + theaterId + "/seats";
    }

    @org.springframework.web.bind.annotation.PostMapping("/seat/{seatId}/delete")
    public String deleteSeat(@PathVariable Long seatId, HttpSession session,
            RedirectAttributes redirectAttributes) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }

        try {
            // Get theater ID before deletion
            Optional<TheaterSeat> seatOpt = theaterSeatService.getSeatById(seatId);
            if (seatOpt.isEmpty()) {
                redirectAttributes.addFlashAttribute("errorMessage", "Seat not found!");
                return "redirect:/admin/theater-manager/theaters";
            }

            Long theaterId = seatOpt.get().getTheater().getId();
            String seatNumber = seatOpt.get().getSeatNumber();

            theaterSeatService.deleteSeat(seatId);

            redirectAttributes.addFlashAttribute("successMessage",
                    "Successfully deleted seat: " + seatNumber);

            return "redirect:/admin/theater-manager/theater/" + theaterId + "/seats";

        } catch (RuntimeException e) {
            redirectAttributes.addFlashAttribute("errorMessage", e.getMessage());
            return "redirect:/admin/theater-manager/theaters";
        }
    }

    @org.springframework.web.bind.annotation.PostMapping("/theater/{theaterId}/section/{section}/delete")
    public String deleteSectionSeats(@PathVariable Long theaterId, @PathVariable SeatSection section,
            HttpSession session, RedirectAttributes redirectAttributes) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }

        try {
            theaterSeatService.deleteSectionSeats(theaterId, section);
            redirectAttributes.addFlashAttribute("successMessage",
                    "Successfully deleted all seats in " + section.getDisplayName() + " section");
        } catch (RuntimeException e) {
            redirectAttributes.addFlashAttribute("errorMessage", e.getMessage());
        }

        return "redirect:/admin/theater-manager/theater/" + theaterId + "/seats";
    }

    // ==================== MOVIE MANAGEMENT ENDPOINTS ====================

    @GetMapping("/movies")
    public String showMovies(HttpSession session, Model model) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }
        List<Movie> movies = movieService.getAllMovies();
        long activeCount = movies.stream().filter(m -> Boolean.TRUE.equals(m.getIsActive())).count();
        model.addAttribute("movies", movies);
        model.addAttribute("totalMovies", movies.size());
        model.addAttribute("activeMovies", activeCount);
        model.addAttribute("inactiveMovies", movies.size() - activeCount);
        return "admin/theater-manager/movies";
    }

    @GetMapping("/create-movie")
    public String showCreateMovieForm(HttpSession session, Model model) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }
        if (!model.containsAttribute("movie")) {
            model.addAttribute("movie", new Movie());
        }
        return "admin/theater-manager/create-movie";
    }

    @PostMapping("/create-movie")
    public String createMovie(@ModelAttribute Movie movie,
                             HttpSession session,
                             RedirectAttributes redirectAttributes) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }
        try {
            if (movie.getIsActive() == null) {
                movie.setIsActive(true);
            }
            movieService.saveMovie(movie);
            redirectAttributes.addFlashAttribute("successMessage", "Movie '" + movie.getTitle() + "' created successfully!");
            return "redirect:/admin/theater-manager/movies";
        } catch (Exception e) {
            redirectAttributes.addFlashAttribute("errorMessage", "Error creating movie: " + e.getMessage());
            redirectAttributes.addFlashAttribute("movie", movie);
            return "redirect:/admin/theater-manager/create-movie";
        }
    }

    @GetMapping("/edit-movie/{id}")
    public String showEditMovieForm(@PathVariable Long id,
                                   HttpSession session,
                                   Model model,
                                   RedirectAttributes redirectAttributes) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }
        Optional<Movie> movieOpt = movieService.getMovieById(id);
        if (movieOpt.isEmpty()) {
            redirectAttributes.addFlashAttribute("errorMessage", "Movie not found!");
            return "redirect:/admin/theater-manager/movies";
        }
        model.addAttribute("movie", movieOpt.get());
        return "admin/theater-manager/edit-movie";
    }

    @PostMapping("/edit-movie/{id}")
    public String updateMovie(@PathVariable Long id,
                             @ModelAttribute Movie movie,
                             HttpSession session,
                             RedirectAttributes redirectAttributes) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }
        try {
            Optional<Movie> existingOpt = movieService.getMovieById(id);
            if (existingOpt.isEmpty()) {
                redirectAttributes.addFlashAttribute("errorMessage", "Movie not found!");
                return "redirect:/admin/theater-manager/movies";
            }
            Movie existing = existingOpt.get();
            existing.setTitle(movie.getTitle());
            existing.setDescription(movie.getDescription());
            existing.setGenre(movie.getGenre());
            existing.setDuration(movie.getDuration());
            existing.setBasePrice(movie.getBasePrice());
            existing.setPosterUrl(movie.getPosterUrl());
            existing.setReleaseDate(movie.getReleaseDate());
            existing.setRating(movie.getRating());
            existing.setDirector(movie.getDirector());
            existing.setCast(movie.getCast());
            existing.setShowTimes(movie.getShowTimes());
            if (movie.getIsActive() != null) {
                existing.setIsActive(movie.getIsActive());
            }

            movieService.saveMovie(existing);
            redirectAttributes.addFlashAttribute("successMessage", "Movie '" + existing.getTitle() + "' updated successfully!");
            return "redirect:/admin/theater-manager/movies";
        } catch (Exception e) {
            redirectAttributes.addFlashAttribute("errorMessage", "Error updating movie: " + e.getMessage());
            return "redirect:/admin/theater-manager/edit-movie/" + id;
        }
    }

    @PostMapping("/movie/{id}/toggle-status")
    public String toggleMovieStatus(@PathVariable Long id,
                                   HttpSession session,
                                   RedirectAttributes redirectAttributes) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }
        try {
            movieService.toggleMovieStatus(id);
            redirectAttributes.addFlashAttribute("successMessage", "Movie status toggled successfully!");
        } catch (Exception e) {
            redirectAttributes.addFlashAttribute("errorMessage", "Error updating movie status: " + e.getMessage());
        }
        return "redirect:/admin/theater-manager/movies";
    }

    @PostMapping("/movie/{id}/delete")
    public String deleteMovie(@PathVariable Long id,
                             HttpSession session,
                             RedirectAttributes redirectAttributes) {
        if (!isTheaterManager(session)) {
            return "redirect:/admin/login";
        }
        try {
            movieService.deleteMovie(id);
            redirectAttributes.addFlashAttribute("successMessage", "Movie deleted successfully!");
        } catch (Exception e) {
            redirectAttributes.addFlashAttribute("errorMessage", "Error deleting movie: " + e.getMessage());
        }
        return "redirect:/admin/theater-manager/movies";
    }
}