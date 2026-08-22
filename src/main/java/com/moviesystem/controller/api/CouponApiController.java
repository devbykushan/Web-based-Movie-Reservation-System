package com.moviesystem.controller.api;

import com.moviesystem.model.DiscountCoupon;
import com.moviesystem.repository.DiscountCouponRepository;
import com.moviesystem.service.DiscountCouponService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/coupons")
@CrossOrigin(originPatterns = "*", allowCredentials = "true")
public class CouponApiController {

    @Autowired
    private DiscountCouponService couponService;

    @Autowired
    private DiscountCouponRepository couponRepository;

    public static class CouponApplyRequest {
        private String couponCode;
        private Double amount;

        public String getCouponCode() { return couponCode; }
        public void setCouponCode(String couponCode) { this.couponCode = couponCode; }
        public Double getAmount() { return amount; }
        public void setAmount(Double amount) { this.amount = amount; }
    }

    @PostMapping("/apply")
    public ResponseEntity<?> applyCoupon(@RequestBody CouponApplyRequest request) {
        if (request.getCouponCode() == null || request.getCouponCode().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("valid", false, "message", "Coupon code is required"));
        }

        String code = request.getCouponCode().trim();
        Optional<DiscountCoupon> couponOpt = couponRepository.findByCouponCodeIgnoreCase(code);

        if (couponOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("valid", false, "message", "Invalid or inactive coupon code"));
        }

        DiscountCoupon coupon = couponOpt.get();
        if (!coupon.isValid()) {
            return ResponseEntity.badRequest().body(Map.of("valid", false, "message", "This coupon has expired or reached usage limits"));
        }

        BigDecimal amount = BigDecimal.valueOf(request.getAmount() != null ? request.getAmount() : 0.0);
        if (coupon.getMinimumAmount() != null && amount.compareTo(coupon.getMinimumAmount()) < 0) {
            return ResponseEntity.badRequest().body(Map.of(
                    "valid", false,
                    "message", "Minimum booking amount of LKR " + coupon.getMinimumAmount() + " required for this coupon"
            ));
        }

        BigDecimal discount = coupon.calculateDiscount(amount);
        BigDecimal finalAmount = amount.subtract(discount);

        Map<String, Object> response = new HashMap<>();
        response.put("valid", true);
        response.put("couponCode", coupon.getCouponCode());
        response.put("description", coupon.getDescription());
        response.put("discountAmount", discount.doubleValue());
        response.put("finalAmount", finalAmount.doubleValue());
        response.put("discountType", coupon.getDiscountType().name());

        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<DiscountCoupon>> getAllCoupons() {
        return ResponseEntity.ok(couponRepository.findAll());
    }

    @PostMapping
    public ResponseEntity<?> createCoupon(@RequestBody DiscountCoupon coupon) {
        try {
            if (coupon.getValidFrom() == null) {
                coupon.setValidFrom(java.time.LocalDate.now());
            }
            if (coupon.getValidUntil() == null) {
                coupon.setValidUntil(java.time.LocalDate.now().plusMonths(3));
            }
            DiscountCoupon saved = couponRepository.save(coupon);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCoupon(@PathVariable Long id) {
        return couponRepository.findById(id).map(coupon -> {
            coupon.setActive(!coupon.isActive());
            couponRepository.save(coupon);
            return ResponseEntity.ok(Map.of("success", true, "active", coupon.isActive()));
        }).orElse(ResponseEntity.notFound().build());
    }
}
