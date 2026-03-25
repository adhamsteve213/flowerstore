package com.flowerstore.dto.order;

import jakarta.validation.constraints.NotBlank;

public class CheckoutRequest {
    @NotBlank(message = "Shipping address is required")
    private String shippingAddress;

    @NotBlank(message = "Shipping phone is required")
    private String shippingPhone;

    @NotBlank(message = "Shipping name is required")
    private String shippingName;

    public CheckoutRequest() {}
    public CheckoutRequest(String shippingAddress, String shippingPhone, String shippingName) {
        this.shippingAddress = shippingAddress; this.shippingPhone = shippingPhone; this.shippingName = shippingName;
    }

    public String getShippingAddress() { return shippingAddress; }
    public void setShippingAddress(String shippingAddress) { this.shippingAddress = shippingAddress; }
    public String getShippingPhone() { return shippingPhone; }
    public void setShippingPhone(String shippingPhone) { this.shippingPhone = shippingPhone; }
    public String getShippingName() { return shippingName; }
    public void setShippingName(String shippingName) { this.shippingName = shippingName; }
}

