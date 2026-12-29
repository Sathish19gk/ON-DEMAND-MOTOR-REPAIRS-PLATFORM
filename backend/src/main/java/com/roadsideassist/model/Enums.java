package com.roadsideassist.model;

public class Enums {
    public enum JobStatus {
        PENDING, ACCEPTED, IN_PROGRESS, COMPLETED, CANCELLED
    }

    public enum UrgencyLevel {
        LOW, MEDIUM, HIGH, CRITICAL
    }

    public enum VehicleType {
        CAR, BIKE, TRUCK, SUV, VAN, OTHER
    }

    public enum PaymentStatus {
        PENDING, PAID, FAILED
    }

    public enum Role {
        CUSTOMER, MECHANIC
    }

    public enum NotificationType {
        JOB_REQUEST, JOB_ACCEPTED, JOB_COMPLETED, PAYMENT_SUCCESS, CHAT, GENERAL
    }
}
