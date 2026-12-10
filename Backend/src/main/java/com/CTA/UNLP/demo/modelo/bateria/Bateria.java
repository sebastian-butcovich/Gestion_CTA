package com.CTA.UNLP.demo.modelo.bateria;

import com.CTA.UNLP.demo.modelo.partes.Partes;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@EqualsAndHashCode(callSuper = true)
@Entity
@Getter
@Setter
@RequiredArgsConstructor
public class Bateria extends Partes {
    private int numero_celdas;
    private String nroSerie;
    private String modelo;
    @OneToMany(mappedBy="bateria", cascade=CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference
    @JsonIgnore
    private List<MagnitudFisica> magnitudesFisicas = new ArrayList<>();
}
