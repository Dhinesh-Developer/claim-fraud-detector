package com.insurance.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "claims")
public class Claim {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long claimId;

    private Long userId;
    private String vehicleNumber;
    private BigDecimal claimAmount;
    private String accidentDescription;
    private Integer fraudScore;
    private String fraudStatus;
    private LocalDateTime createdAt;

    

    public Claim() {
    }

    public Claim(Long userId, String vehicleNumber, BigDecimal claimAmount, String accidentDescription,
            Integer fraudScore, String fraudStatus, LocalDateTime createdAt) {
        this.userId = userId;
        this.vehicleNumber = vehicleNumber;
        this.claimAmount = claimAmount;
        this.accidentDescription = accidentDescription;
        this.fraudScore = fraudScore;
        this.fraudStatus = fraudStatus;
        this.createdAt = createdAt;
    }

    public Claim(Long claimId, Long userId, String vehicleNumber, BigDecimal claimAmount, String accidentDescription,
            Integer fraudScore, String fraudStatus, LocalDateTime createdAt) {
        this.claimId = claimId;
        this.userId = userId;
        this.vehicleNumber = vehicleNumber;
        this.claimAmount = claimAmount;
        this.accidentDescription = accidentDescription;
        this.fraudScore = fraudScore;
        this.fraudStatus = fraudStatus;
        this.createdAt = createdAt;
    }
    public Long getClaimId() {
        return claimId;
    }
    public void setClaimId(Long claimId) {
        this.claimId = claimId;
    }
    public Long getUserId() {
        return userId;
    }
    public void setUserId(Long userId) {
        this.userId = userId;
    }
    public String getVehicleNumber() {
        return vehicleNumber;
    }
    public void setVehicleNumber(String vehicleNumber) {
        this.vehicleNumber = vehicleNumber;
    }
    public BigDecimal getClaimAmount() {
        return claimAmount;
    }
    public void setClaimAmount(BigDecimal claimAmount) {
        this.claimAmount = claimAmount;
    }
    public String getAccidentDescription() {
        return accidentDescription;
    }
    public void setAccidentDescription(String accidentDescription) {
        this.accidentDescription = accidentDescription;
    }
    public Integer getFraudScore() {
        return fraudScore;
    }
    public void setFraudScore(Integer fraudScore) {
        this.fraudScore = fraudScore;
    }
    public String getFraudStatus() {
        return fraudStatus;
    }
    public void setFraudStatus(String fraudStatus) {
        this.fraudStatus = fraudStatus;
    }
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    @Override
    public String toString() {
        return "Claim [claimId=" + claimId + ", userId=" + userId + ", vehicleNumber=" + vehicleNumber
                + ", claimAmount=" + claimAmount + ", accidentDescription=" + accidentDescription + ", fraudScore="
                + fraudScore + ", fraudStatus=" + fraudStatus + ", createdAt=" + createdAt + "]";
    }

}
