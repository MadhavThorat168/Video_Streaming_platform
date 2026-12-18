package com.videostreaming.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.razorpay.RazorpayException;
import com.videostreaming.service.PaymentService;

@RestController
@RequestMapping("/api/admin")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    @PostMapping("/create-order")
    public String createOrder(@RequestParam int amount,
                              @RequestParam String currency)
            throws RazorpayException {

        return paymentService.createOrder(
                amount,
                currency,
                "receipt-100"
        );
    }
}