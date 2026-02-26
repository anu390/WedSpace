package com.wedspace.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "halls")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Hall {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "owner_id")
    private User owner;

    private String name;
    private String city;
    private String state;
    private String neighborhood;

    @Enumerated(EnumType.STRING)
    private HallType type;

    private Integer capacity;
    private Double basePrice;
    private Double foodRatePerPerson;
    
    @Column(columnDefinition = "TEXT")
    private String amenities;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private String imageUrl;

    public enum HallType {
        HOTEL, GARDEN, BEACH
    }
}
