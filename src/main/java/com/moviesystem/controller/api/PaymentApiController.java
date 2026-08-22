package com.moviesystem.controller.api;

import com.moviesystem.model.MovieBooking;
import com.moviesystem.model.Payment;
import com.moviesystem.model.TheaterSeat;
import com.moviesystem.repository.MovieBookingRepository;
import com.moviesystem.repository.PaymentRepository;
import com.moviesystem.repository.TheaterSeatRepository;
import com.moviesystem.service.MovieBookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/payment")
@CrossOrigin(originPatterns = "*", allowCredentials = "true")
public class PaymentApiController {

    @Autowired
    private MovieBookingService bookingService;

    @Autowired
    private MovieBookingRepository bookingRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private TheaterSeatRepository seatRepository;

    public static class PaymentProcessRequest {
        private String bookingReference;
        private String paymentMethod;
        private Double discountAmount;
        private String couponCode;
        private String cardHolderName;
        private String cardNumber;

        public String getBookingReference() { return bookingReference; }
        public void setBookingReference(String bookingReference) { this.bookingReference = bookingReference; }
        public String getPaymentMethod() { return paymentMethod; }
        public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
        public Double getDiscountAmount() { return discountAmount; }
        public void setDiscountAmount(Double discountAmount) { this.discountAmount = discountAmount; }
        public String getCouponCode() { return couponCode; }
        public void setCouponCode(String couponCode) { this.couponCode = couponCode; }
        public String getCardHolderName() { return cardHolderName; }
        public void setCardHolderName(String cardHolderName) { this.cardHolderName = cardHolderName; }
        public String getCardNumber() { return cardNumber; }
        public void setCardNumber(String cardNumber) { this.cardNumber = cardNumber; }
    }

    @PostMapping("/process")
    public ResponseEntity<?> processPayment(@RequestBody PaymentProcessRequest request) {
        try {
            if (request.getBookingReference() == null) {
                return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Booking reference required"));
            }

            Optional<MovieBooking> bookingOpt = bookingRepository.findByBookingReference(request.getBookingReference());
            if (bookingOpt.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Booking not found"));
            }

            MovieBooking booking = bookingOpt.get();

            // Confirm booking
            booking = bookingService.confirmBooking(request.getBookingReference());

            double total = booking.getTotalPrice() != null ? booking.getTotalPrice() : 0.0;
            double discount = request.getDiscountAmount() != null ? request.getDiscountAmount() : 0.0;
            double finalAmount = Math.max(0.0, total - discount);

            String paymentCode = "PAY-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
            String transactionId = "TXN-" + System.currentTimeMillis();

            Payment payment = new Payment();
            payment.setBooking(booking);
            payment.setUser(booking.getUser());
            payment.setPaymentCode(paymentCode);
            payment.setTotalAmount(BigDecimal.valueOf(total));
            payment.setDiscountAmount(BigDecimal.valueOf(discount));
            payment.setFinalAmount(BigDecimal.valueOf(finalAmount));
            payment.setPaymentStatus(Payment.PaymentStatus.COMPLETED);
            payment.setPaymentMethod(Payment.PaymentMethod.CREDIT_CARD);
            payment.setTransactionId(transactionId);
            payment.setPaymentProcessedAt(LocalDateTime.now());
            paymentRepository.save(payment);

            // Fetch seats
            List<String> seatNumbers = new ArrayList<>();
            if (booking.getSeatIds() != null && !booking.getSeatIds().isEmpty()) {
                List<Long> seatIdList = Arrays.stream(booking.getSeatIds().split(","))
                        .map(String::trim)
                        .filter(s -> !s.isEmpty())
                        .map(Long::parseLong)
                        .collect(Collectors.toList());
                List<TheaterSeat> seats = seatRepository.findAllById(seatIdList);
                seatNumbers = seats.stream().map(TheaterSeat::getSeatNumber).collect(Collectors.toList());
            }

            Map<String, Object> ticket = new HashMap<>();
            ticket.put("bookingReference", booking.getBookingReference());
            ticket.put("movieTitle", booking.getMovie() != null ? booking.getMovie().getTitle() : "Cinema Movie");
            ticket.put("moviePoster", booking.getMovie() != null ? booking.getMovie().getPosterUrl() : "");
            ticket.put("theaterName", booking.getTheater() != null ? booking.getTheater().getTheaterName() : "Main Hall");
            ticket.put("showtime", booking.getShowtime());
            ticket.put("bookingDate", booking.getBookingDate());
            ticket.put("seatNumbers", seatNumbers);
            ticket.put("totalPaid", finalAmount);
            ticket.put("discount", discount);
            ticket.put("paymentCode", paymentCode);
            ticket.put("transactionId", transactionId);
            ticket.put("confirmedAt", booking.getConfirmedAt());
            ticket.put("qrCodeData", "CINEVISTA:" + booking.getBookingReference() + ":" + booking.getShowtime() + ":" + String.join("-", seatNumbers));

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Payment processed successfully! Your tickets are confirmed.");
            response.put("ticket", ticket);

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", e.getMessage()));
        }
    }
}
