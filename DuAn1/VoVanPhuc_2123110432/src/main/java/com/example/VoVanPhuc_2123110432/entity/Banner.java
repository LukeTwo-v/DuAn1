package com.example.VoVanPhuc_2123110432.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "banners")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Banner {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String image;
    private String link;

    @Enumerated(EnumType.STRING)
    private Position position = Position.TOP;

    @Enumerated(EnumType.STRING)
    private Status status = Status.ACTIVE;

    private LocalDateTime createdAt = LocalDateTime.now();

    public enum Position {
        TOP, MIDDLE, BOTTOM
    }

    public enum Status {
        ACTIVE, INACTIVE
    }
}
