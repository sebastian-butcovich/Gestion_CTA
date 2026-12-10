package com.CTA.UNLP.demo.controller.metricas;

import com.CTA.UNLP.demo.modelo.metricas.DistanciaCarga;
import com.CTA.UNLP.demo.service.vehiculos.metrica.DistanciaCargaServicie;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("distanciaCarga")
@RequiredArgsConstructor
public class DistanciaCargaController {

    private final DistanciaCargaServicie distanciaCargaService;
    @PostMapping
    public ResponseEntity<String> agregarCargaDistancia(DistanciaCarga dc){
       return  distanciaCargaService.agregarCargaDistancia(dc);
    }
    @GetMapping
    public  ResponseEntity<List<DistanciaCarga>>  listarDistanciaCarga(){
        return distanciaCargaService.listarDistanciaCarga();
    }
}
