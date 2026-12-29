package com.roadsideassist.repository;

import com.roadsideassist.model.Job;
import com.roadsideassist.model.JobStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<Job, Long> {
    List<Job> findByCustomerId(Long customerId);
    List<Job> findByMechanicId(Long mechanicId);
    List<Job> findByStatus(JobStatus status);
}
