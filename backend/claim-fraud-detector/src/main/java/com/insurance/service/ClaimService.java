package com.insurance.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.time.LocalDateTime;
import java.util.*;
import com.insurance.entity.Claim;

import com.insurance.repository.ClaimRepository;

@Service
public class ClaimService {

    @Autowired
    private ClaimRepository claimRepository;

    @Autowired
    private RestTemplate restTemplate;


    public Map<String,Object> submitClaim(Claim claim,Map<String,String> documents){
        // save claim first
        claim.setCreatedAt(LocalDateTime.now());
        claim.setFraudStatus("PROCESSING");
        Claim savedClaim = claimRepository.save(claim);

        // call FastAPI for fraud detection
        Map<String,Object> fraudRequest = new HashMap<>();
        fraudRequest.put("claim_amount", claim.getClaimAmount());
        fraudRequest.put("vehicle_number", claim.getVehicleNumber());
        fraudRequest.put("accidents_description",claim.getAccidentDescription());
        fraudRequest.put("documents", documents);

        String fastApiUrl = "http://localhost:8000/detect-fraud";
        Map<String, Object> fraudResponse = restTemplate.postForObject(
            fastApiUrl, fraudRequest, Map.class
        );

        // update claim with fraud score
        Integer fraudScore = (Integer) fraudResponse.get("fraud_score");
        String fraudStatus = getFraudStatus(fraudScore);

        savedClaim.setFraudScore(fraudScore);
        savedClaim.setFraudStatus(fraudStatus);
        claimRepository.save(savedClaim);

        Map<String, Object> result = new HashMap<>();
        result.put("claim_id", savedClaim.getClaimId());
        result.put("fraud_score", fraudScore);
        result.put("fraud_status", fraudStatus);
        result.put(fraudStatus, fraudResponse.get("reasoning"));

        return result;
    }

    private String getFraudStatus(int score){
        if(score <= 30) return "SAFE";
        else if(score <= 60) return "MEDIUM_RISK";
        else return "FRAUDULENT";


    }

     public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("total_claims", claimRepository.count());
        stats.put("fraud_claims", claimRepository.findByFraudStatus("FRAUDULENT").size());
        stats.put("pending_claims", claimRepository.findByFraudStatus("PROCESSING").size());
        stats.put("recent_claims", claimRepository.findAll().stream().limit(10).toArray());
        
        return stats;
    }

}