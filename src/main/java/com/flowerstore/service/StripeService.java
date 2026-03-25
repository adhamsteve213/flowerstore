package com.flowerstore.service;

import com.stripe.exception.StripeException;
import com.stripe.model.Event;
import com.stripe.model.PaymentIntent;
import com.stripe.net.ApiResource;
import com.stripe.net.Webhook;
import com.stripe.param.PaymentIntentCreateParams;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
public class StripeService {

    private static final Logger log = LoggerFactory.getLogger(StripeService.class);

    @Value("${app.stripe.publishable-key}")
    private String publishableKey;

    @Value("${app.stripe.webhook-secret}")
    private String webhookSecret;

    public String getPublishableKey() {
        return publishableKey;
    }

    public PaymentIntent createPaymentIntent(BigDecimal amount, String currency, String orderId) throws StripeException {
        long amountInCents = amount.multiply(BigDecimal.valueOf(100)).longValue();
        PaymentIntentCreateParams params = PaymentIntentCreateParams.builder()
                .setAmount(amountInCents)
                .setCurrency(currency)
                .putMetadata("orderId", orderId)
                .setAutomaticPaymentMethods(
                        PaymentIntentCreateParams.AutomaticPaymentMethods.builder().setEnabled(true).build()
                )
                .build();
        return PaymentIntent.create(params);
    }

    /**
     * Retrieve an existing PaymentIntent by ID (useful for checking payment status)
     */
    public PaymentIntent retrievePaymentIntent(String paymentIntentId) throws StripeException {
        return PaymentIntent.retrieve(paymentIntentId);
    }

    public Event constructEvent(String payload, String sigHeader) throws StripeException {
        // If webhook secret is not configured (placeholder), skip signature verification for testing
        if (webhookSecret == null || webhookSecret.isBlank()
                || webhookSecret.equals("whsec_your_webhook_secret")) {
            log.warn("Stripe webhook secret not configured — skipping signature verification (TEST MODE)");
            return ApiResource.GSON.fromJson(payload, Event.class);
        }
        return Webhook.constructEvent(payload, sigHeader, webhookSecret);
    }
}

