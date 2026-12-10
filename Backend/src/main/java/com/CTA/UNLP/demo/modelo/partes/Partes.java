package com.CTA.UNLP.demo.modelo.partes;

import com.CTA.UNLP.demo.modelo.Vehiculo;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@RequiredArgsConstructor
@Inheritance(strategy =InheritanceType.TABLE_PER_CLASS)
public abstract class Partes {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;
    private String nombre;
    @OneToOne(cascade = CascadeType.ALL,fetch = FetchType.LAZY)
    private Vehiculo vehiculo;
}
