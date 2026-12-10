package com.CTA.UNLP.demo.modelo;

import com.CTA.UNLP.demo.modelo.bateria.Bateria;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@RequiredArgsConstructor
public class Vehiculo {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;
    private String nombre;
    @ManyToOne(cascade = CascadeType.ALL,fetch = FetchType.LAZY)
    private Ubicacion ubicacion;
    @OneToOne(cascade = CascadeType.ALL,fetch = FetchType.LAZY)
    private Bateria bateria;
}
