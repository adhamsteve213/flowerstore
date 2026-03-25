package com.flowerstore.controller;

import com.flowerstore.service.OrderService;
import com.flowerstore.service.StripeService;
import com.stripe.model.Event;
import com.stripe.model.EventDataObjectDeserializer;
import com.stripe.model.PaymentIntent;
import com.stripe.model.StripeObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/stripe")
public class StripeWebhookController {

    private static final Logger log = LoggerFactory.getLogger(StripeWebhookController.class);

    private final StripeService stripeService;
    private final OrderService orderService;

    public StripeWebhookController(StripeService stripeService, OrderService orderService) {
        this.stripeService = stripeService;
        this.orderService = orderService;
    }

    /**
     * Returns the Stripe publishable key for the frontend to initialize Stripe.js
     * Frontend calls this to get: pk_test_...
     */
    @GetMapping("/config")
    public ResponseEntity<Map<String, String>> getStripeConfig() {
        Map<String, String> config = new HashMap<>();
        config.put("publishableKey", stripeService.getPublishableKey());
        return ResponseEntity.ok(config);
    }

    /**
     * Check the status of a payment intent (useful for frontend polling)
     */
    @GetMapping("/payment-status/{paymentIntentId}")
    public ResponseEntity<Map<String, String>> getPaymentStatus(@PathVariable String paymentIntentId) {
        try {
            PaymentIntent pi = stripeService.retrievePaymentIntent(paymentIntentId);
            Map<String, String> result = new HashMap<>();
            result.put("id", pi.getId());
            result.put("status", pi.getStatus());
            result.put("amount", String.valueOf(pi.getAmount()));
            result.put("currency", pi.getCurrency());
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            log.error("Error retrieving payment intent: {}", e.getMessage());
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    /**
     * Stripe webhook endpoint. Receives events from Stripe when payments succeed, fail, etc.
     * In test mode without a real webhook secret, signature verification is skipped.
     */
    @PostMapping("/webhook")
    public ResponseEntity<String> handleWebhook(
            @RequestBody String payload,
            @RequestHeader(value = "Stripe-Signature", required = false) String sigHeader
    ) {
        try {
            Event event = stripeService.constructEvent(payload, sigHeader);
            log.info("Received Stripe event: {}", event.getType());

            if ("payment_intent.succeeded".equals(event.getType())) {
                EventDataObjectDeserializer deserializer = event.getDataObjectDeserializer();
                if (deserializer.getObject().isPresent()) {
                    StripeObject stripeObject = deserializer.getObject().get();
                    if (stripeObject instanceof PaymentIntent paymentIntent) {
                        log.info("Payment succeeded for PaymentIntent: {}", paymentIntent.getId());
                        orderService.confirmPayment(paymentIntent.getId());
                    }
                }
            }

            return ResponseEntity.ok("Webhook received");
        } catch (Exception e) {
            log.error("Webhook error: {}", e.getMessage());
            return ResponseEntity.badRequest().body("Webhook error: " + e.getMessage());
        }
    }
}

