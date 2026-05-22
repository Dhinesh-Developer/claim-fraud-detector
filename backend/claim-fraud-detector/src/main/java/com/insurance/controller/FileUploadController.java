// backend/src/main/java/com/insurance/controller/FileUploadController.java
package com.insurance.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/upload")
@CrossOrigin(origins = "http://localhost:3000")
public class FileUploadController {
    
    private final String UPLOAD_DIR = "uploads/";
    
    @PostMapping("/documents")
    public Map<String, String> uploadDocuments(
            @RequestParam("accidentImage") MultipartFile accidentImage,
            @RequestParam("firDocument") MultipartFile firDocument,
            @RequestParam("garageBill") MultipartFile garageBill) {
        
        Map<String, String> response = new HashMap<>();
        
        try {
            // Create upload directory if not exists
            new File(UPLOAD_DIR).mkdirs();
            
            // Save files
            String accidentPath = saveFile(accidentImage);
            String firPath = saveFile(firDocument);
            String garagePath = saveFile(garageBill);
            
            response.put("accident_image", accidentPath);
            response.put("fir_document", firPath);
            response.put("garage_bill", garagePath);
            response.put("status", "success");
            
        } catch (IOException e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
        }
        
        return response;
    }
    
    private String saveFile(MultipartFile file) throws IOException {
        String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
        String filePath = UPLOAD_DIR + fileName;
        file.transferTo(new File(filePath));
        return filePath;
    }
}