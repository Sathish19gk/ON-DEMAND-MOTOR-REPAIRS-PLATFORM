
package com.roadsideassist.controller;

import com.roadsideassist.model.Job;
import com.roadsideassist.model.JobStatus;
import com.roadsideassist.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "*")
public class JobController {

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @PostMapping("/request")
    public Job createJobRequest(@RequestBody Job job) {
        job.setStatus(JobStatus.REQUESTED);
        job.setRequestedAt(LocalDateTime.now());
        Job savedJob = jobRepository.save(job);

        // Broadcast to mechanics
        messagingTemplate.convertAndSend("/topic/new-jobs", savedJob);

        return savedJob;
    }

    @GetMapping("/active")
    public List<Job> getActiveJobs() {
        return jobRepository.findByStatus(JobStatus.REQUESTED);
    }

    @PutMapping("/{jobId}/accept")
    public Job acceptJob(@PathVariable @NonNull Long jobId, @RequestParam @NonNull Long mechanicId) {
        Job job = jobRepository.findById(jobId).orElseThrow();
        job.setMechanicId(mechanicId);
        job.setStatus(JobStatus.ASSIGNED);
        job.setStartedAt(LocalDateTime.now());
        Job savedJob = jobRepository.save(job);
        messagingTemplate.convertAndSend("/topic/job-status/" + jobId, savedJob);
        return savedJob;
    }

    @PutMapping("/{jobId}/location")
    public void updateLocation(@PathVariable @NonNull Long jobId, @RequestParam double lat, @RequestParam double lng) {
        Job job = jobRepository.findById(jobId).orElseThrow();
        job.setMechanicLatitude(lat);
        job.setMechanicLongitude(lng);
        jobRepository.save(job);

        // Broadcast location update to the specific job topic
        messagingTemplate.convertAndSend("/topic/job-tracking/" + jobId, job);
    }

    @PutMapping("/{jobId}/complete")
    public Job completeJob(@PathVariable @NonNull Long jobId) {
        Job job = jobRepository.findById(jobId).orElseThrow();
        job.setStatus(JobStatus.COMPLETED);
        job.setCompletedAt(LocalDateTime.now());
        Job savedJob = jobRepository.save(job);
        messagingTemplate.convertAndSend("/topic/job-status/" + jobId, savedJob);
        return savedJob;
    }

    @PutMapping("/{jobId}/progress")
    public Job updateProgress(@PathVariable @NonNull Long jobId, @RequestParam @NonNull String status) {
        Job job = jobRepository.findById(jobId).orElseThrow();
        job.setStatus(JobStatus.valueOf(status.toUpperCase()));
        Job savedJob = jobRepository.save(job);
        messagingTemplate.convertAndSend("/topic/job-status/" + jobId, savedJob);
        return savedJob;
    }

    // API for Map System - Tracking and Movement
    @PostMapping("/{jobId}/simulate-movement")
    public Job simulateMovement(@PathVariable @NonNull Long jobId) {
        Job job = jobRepository.findById(jobId).orElseThrow();
        
        // If coordinates are 0, initialize them
        if (job.getLatitude() == 0 && job.getLongitude() == 0) {
            job.setLatitude(50.0); // User Top
            job.setLongitude(33.0); // User Left
            job.setMechanicLatitude(80.0); // Mechanic Top
            job.setMechanicLongitude(80.0); // Mechanic Left
        }

        double userLat = job.getLatitude();
        double userLng = job.getLongitude();
        double mechLat = job.getMechanicLatitude();
        double mechLng = job.getMechanicLongitude();
        
        // Move mechanic 10% closer to the user
        job.setMechanicLatitude(mechLat + (userLat - mechLat) * 0.1);
        job.setMechanicLongitude(mechLng + (userLng - mechLng) * 0.1);
        
        Job savedJob = jobRepository.save(job);
        messagingTemplate.convertAndSend("/topic/job-tracking/" + jobId, savedJob);
        return savedJob;
    }

    @GetMapping("/{id}")
    public Job getJobById(@PathVariable @NonNull Long id) {
        return jobRepository.findById(id).orElseThrow();
    }

}
