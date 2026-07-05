package com.ridehailing.controller;

import com.ridehailing.dto.payment.PaymentResponse;
import com.ridehailing.entity.UserAccount;
import com.ridehailing.service.PaymentService;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @GetMapping
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public List<PaymentResponse> getAllPayments() {
        return paymentService.getAllPayments();
    }

    @GetMapping("/my")
    public List<PaymentResponse> getMyPayments(@AuthenticationPrincipal UserAccount currentUser) {
        return paymentService.getMyPayments(currentUser);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public PaymentResponse getPaymentById(@PathVariable Long id) {
        return paymentService.getPaymentById(id);
    }

    @GetMapping("/ride/{rideId}")
    public PaymentResponse getPaymentByRideId(@PathVariable Long rideId,
                                              @AuthenticationPrincipal UserAccount currentUser) {
        return paymentService.getPaymentByRideId(rideId, currentUser);
    }
}
