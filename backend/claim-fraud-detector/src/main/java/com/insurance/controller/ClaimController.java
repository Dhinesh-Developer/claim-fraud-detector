package com.insurance.controller;

import java.util.Map;
import com.insurance.entity.Claim;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/claims")
@CrossOrigin(origins = "http://localhost:3000")
public class ClaimController {
    
    @Autowired
    private com.insurance.service.ClaimService claimService;


    @PostMapping("/submit")
    public ResponseEntity<?> submitClaim(@RequestBody Map<String, Object> claimData){
        Claim claim = new Claim();
        claim.setUserId(Long.parseLong(claimData.get("user_id").toString()));
        claim.setVehicleNumber(claimData.get("vehicle_number").toString());
        claim.setClaimAmount(new java.math.BigDecimal(claimData.get("claim_amount").toString()));
        claim.setAccidentDescription(claimData.get("accident_description").toString());

        Map<String, String> documents = (Map<String, String>) claimData.get("documents");
        Map<String, Object> res = claimService.submitClaim(claim, documents);

        return ResponseEntity.ok(res);

    }

    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboard(){
        return ResponseEntity.ok(claimService.getDashboardStats());
    }

}
