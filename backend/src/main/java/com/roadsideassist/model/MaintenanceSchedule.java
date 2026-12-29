package com.roadsideassist.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * This is a JPA Entity (Hibernate Table).
 * It demonstrates how to use the Hibernate API alongside MongoDB.
 */
@Entity
@Table(name = "maintenance_schedules")
public class MaintenanceSchedule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String vehicleId;

    @Column(nullable = false)
    private String serviceType;

    private LocalDateTime scheduledDate;

    @Enumerated(EnumType.STRING)
    private ScheduleStatus status;

    private String notes;

    public MaintenanceSchedule() {}

    public enum ScheduleStatus {
        PENDING, COMPLETED, CANCELLED
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getVehicleId() { return vehicleId; }
    public void setVehicleId(String vehicleId) { this.vehicleId = vehicleId; }

    public String getServiceType() { return serviceType; }
    public void setServiceType(String serviceType) { this.serviceType = serviceType; }

    public LocalDateTime getScheduledDate() { return scheduledDate; }
    public void setScheduledDate(LocalDateTime scheduledDate) { this.scheduledDate = scheduledDate; }

    public ScheduleStatus getStatus() { return status; }
    public void setStatus(ScheduleStatus status) { this.status = status; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}
