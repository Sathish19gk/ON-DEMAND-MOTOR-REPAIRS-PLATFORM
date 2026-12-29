package com.roadsideassist.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.roadsideassist.model.MaintenanceSchedule;
import com.roadsideassist.repository.JobRepository;
import com.roadsideassist.repository.MaintenanceScheduleRepository;
import com.roadsideassist.repository.UserRepository;

/**
 * This controller provides statistics for the application.
 */
@RestController
@RequestMapping("/api/db-control")
@CrossOrigin(origins = "*")
public class DatabaseControlController {


    private final JobRepository jobRepository;
    private final MaintenanceScheduleRepository scheduleRepository;
    private final UserRepository userRepository;

    @Autowired
    public DatabaseControlController(JobRepository jobRepository,
                                     MaintenanceScheduleRepository scheduleRepository,
                                     UserRepository userRepository) {
        this.jobRepository = jobRepository;
        this.scheduleRepository = scheduleRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/stats")
    public Map<String, Object> getDatabaseStats() {
        Map<String, Object> stats = new HashMap<>();
        
        stats.put("jobs_count", jobRepository.count());
        stats.put("schedules_count", scheduleRepository.count());
        stats.put("users_count", userRepository.count());
        
        stats.put("status", "The database (MySQL) is connected and running.");
        return stats;
    }

    @PostMapping("/schedule")
    public MaintenanceSchedule createSchedule(@RequestBody @NonNull MaintenanceSchedule schedule) {
        return scheduleRepository.save(schedule);
    }

    @GetMapping("/schedules")
    public List<MaintenanceSchedule> getAllSchedules() {
        return scheduleRepository.findAll();
    }
}
