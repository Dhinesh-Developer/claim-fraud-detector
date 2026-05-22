package com.insurance.repository;
import com.insurance.entity.Claim;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;

public interface ClaimRepository extends JpaRepository<Claim,Long>{

    List<Claim> findByUserId(Long userId);
    List<Claim> findByFraudStatus(String status);
    boolean existsByVehicleNumber(String vehicleNumber);
} 
