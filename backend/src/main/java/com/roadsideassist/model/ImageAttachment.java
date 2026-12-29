package com.roadsideassist.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "image_attachments")
public class ImageAttachment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String imageUrl;
    private String fileName;
    private String fileType;

    private Long jobId; // reference to Job id
    private Long userId; // reference to User id

    private LocalDateTime uploadedAt;

    public ImageAttachment() {}

    @PrePersist
    protected void onCreate() {
        uploadedAt = LocalDateTime.now();
    }

    public static ImageAttachmentBuilder builder() {
        return new ImageAttachmentBuilder();
    }

    public static class ImageAttachmentBuilder {
        private ImageAttachment imageAttachment = new ImageAttachment();
        public ImageAttachmentBuilder id(Long id) { imageAttachment.id = id; return this; }
        public ImageAttachmentBuilder imageUrl(String imageUrl) { imageAttachment.imageUrl = imageUrl; return this; }
        public ImageAttachmentBuilder fileName(String fileName) { imageAttachment.fileName = fileName; return this; }
        public ImageAttachmentBuilder fileType(String fileType) { imageAttachment.fileType = fileType; return this; }
        public ImageAttachmentBuilder jobId(Long jobId) { imageAttachment.jobId = jobId; return this; }
        public ImageAttachmentBuilder userId(Long userId) { imageAttachment.userId = userId; return this; }
        public ImageAttachmentBuilder uploadedAt(LocalDateTime uploadedAt) { imageAttachment.uploadedAt = uploadedAt; return this; }
        public ImageAttachment build() { return imageAttachment; }
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public String getFileName() { return fileName; }
    public void setFileName(String fileName) { this.fileName = fileName; }
    public String getFileType() { return fileType; }
    public void setFileType(String fileType) { this.fileType = fileType; }
    public Long getJobId() { return jobId; }
    public void setJobId(Long jobId) { this.jobId = jobId; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public LocalDateTime getUploadedAt() { return uploadedAt; }
    public void setUploadedAt(LocalDateTime uploadedAt) { this.uploadedAt = uploadedAt; }
}
