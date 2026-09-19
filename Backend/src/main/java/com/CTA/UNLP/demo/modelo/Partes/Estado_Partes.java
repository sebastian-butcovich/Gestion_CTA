package com.CTA.UNLP.demo.modelo.Partes;

import jakarta.persistence.*;
import lombok.Data;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;

import java.util.Date;

@Entity
@Getter
@Setter
@RequiredArgsConstructor
public class Estado_Partes {
    public enum Estado{
        BUENO,
        REGULAR,
        MALO
    }
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Estado estado;
    private String descripcion;
    private Date fecha;
    @ManyToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL)
    private Partes partes;
}
