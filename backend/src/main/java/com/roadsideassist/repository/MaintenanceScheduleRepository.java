package com.roadsideassist.repository;

import com.roadsideassist.model.MaintenanceSchedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * This is a Spring Data JPA Repository (Hibernate).
 * It manages the 'maintenance_schedules' table in the SQL database.
 */
@Repository
public interface MaintenanceScheduleRepository extends JpaRepository<MaintenanceSchedule, Long> {
    List<MaintenanceSchedule> findByVehicleId(String vehicleId);
}
