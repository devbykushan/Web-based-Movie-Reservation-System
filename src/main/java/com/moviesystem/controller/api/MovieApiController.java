package com.moviesystem.controller.api;

import com.moviesystem.model.Movie;
import com.moviesystem.service.MovieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/movies")
@CrossOrigin(originPatterns = "*", allowCredentials = "true")
public class MovieApiController {

    @Autowired
    private MovieService movieService;

    @GetMapping
    public ResponseEntity<List<Movie>> getAllMovies(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String genre) {
        List<Movie> movies = movieService.getAllActiveMovies();

        if (genre != null && !genre.isBlank() && !"ALL".equalsIgnoreCase(genre)) {
            movies = movies.stream()
                    .filter(m -> m.getGenre() != null && m.getGenre().toLowerCase().contains(genre.toLowerCase()))
                    .collect(Collectors.toList());
        }

        if (search != null && !search.isBlank()) {
            String query = search.toLowerCase();
            movies = movies.stream()
                    .filter(m -> (m.getTitle() != null && m.getTitle().toLowerCase().contains(query))
                            || (m.getCast() != null && m.getCast().toLowerCase().contains(query))
                            || (m.getDirector() != null && m.getDirector().toLowerCase().contains(query)))
                    .collect(Collectors.toList());
        }

        return ResponseEntity.ok(movies);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Movie> getMovieById(@PathVariable Long id) {
        return movieService.getMovieById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Movie> createMovie(@RequestBody Movie movie) {
        if (movie.getIsActive() == null) {
            movie.setIsActive(true);
        }
        Movie saved = movieService.saveMovie(movie);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateMovie(@PathVariable Long id, @RequestBody Movie movieDetails) {
        return movieService.getMovieById(id).map(existing -> {
            existing.setTitle(movieDetails.getTitle());
            existing.setDescription(movieDetails.getDescription());
            existing.setGenre(movieDetails.getGenre());
            existing.setDuration(movieDetails.getDuration());
            existing.setBasePrice(movieDetails.getBasePrice());
            existing.setPosterUrl(movieDetails.getPosterUrl());
            existing.setRating(movieDetails.getRating());
            existing.setDirector(movieDetails.getDirector());
            existing.setCast(movieDetails.getCast());
            existing.setShowTimes(movieDetails.getShowTimes());
            if (movieDetails.getIsActive() != null) {
                existing.setIsActive(movieDetails.getIsActive());
            }
            Movie updated = movieService.saveMovie(existing);
            return ResponseEntity.ok(updated);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteMovie(@PathVariable Long id) {
        try {
            movieService.deleteMovie(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
