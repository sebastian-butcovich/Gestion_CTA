package com.CTA.UNLP.demo.modelo.metricas;

import com.CTA.UNLP.demo.modelo.bateria.Bateria;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;

import java.util.Date;

@Entity(name="distancia_carga")
@Getter
@Setter
@RequiredArgsConstructor
public class DistanciaCarga {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Double distanciaRecorrida;
    private Double cargaConsumida;
    private Date fecha;
    @ManyToOne(fetch=FetchType.LAZY, cascade=CascadeType.ALL)
    private Bateria bateria;

}
