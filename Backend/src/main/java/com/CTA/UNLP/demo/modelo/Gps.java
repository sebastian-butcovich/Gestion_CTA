package com.CTA.UNLP.demo.modelo;

import jakarta.persistence.*;
import jdk.jfr.Registered;
import lombok.Data;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;

import java.util.Date;

@Entity(name="gps")
@Getter
@Setter
@RequiredArgsConstructor
@Registered
public class Gps {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;
    private Date fecha;
    private Double latitud;
    private Double longitud;
    private Double velocidad;
    private Double sentido;
    @ManyToOne(cascade = {CascadeType.PERSIST, CascadeType.MERGE}, fetch = FetchType.LAZY)
    @JoinColumn(name="vehiculo_id")
    private Vehiculo vehiculo;
}
