package com.roadsideassist.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "messages")
public class Message {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long jobId;       // reference to Job id
    private Long senderId;    // reference to User id

    @Column(columnDefinition = "TEXT")
    private String content;
    private LocalDateTime timestamp;

    public Message() {}

    public Message(Long id, Long jobId, Long senderId, String content, LocalDateTime timestamp) {
        this.id = id;
        this.jobId = jobId;
        this.senderId = senderId;
        this.content = content;
        this.timestamp = timestamp;
    }

    @PrePersist
    protected void onCreate() {
        timestamp = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getJobId() { return jobId; }
    public void setJobId(Long jobId) { this.jobId = jobId; }

    public Long getSenderId() { return senderId; }
    public void setSenderId(Long senderId) { this.senderId = senderId; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }

    public static MessageBuilder builder() {
        return new MessageBuilder();
    }

    public static class MessageBuilder {
        private Long id;
        private Long jobId;
        private Long senderId;
        private String content;
        private LocalDateTime timestamp;

        public MessageBuilder id(Long id) { this.id = id; return this; }
        public MessageBuilder jobId(Long jobId) { this.jobId = jobId; return this; }
        public MessageBuilder senderId(Long senderId) { this.senderId = senderId; return this; }
        public MessageBuilder content(String content) { this.content = content; return this; }
        public MessageBuilder timestamp(LocalDateTime timestamp) { this.timestamp = timestamp; return this; }

        public Message build() {
            return new Message(id, jobId, senderId, content, timestamp);
        }
    }
}
