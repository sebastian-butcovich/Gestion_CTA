package com.CTA.UNLP.demo.controller.metricas;

import com.CTA.UNLP.demo.fileRequest.request.FiltroRequest;
import com.CTA.UNLP.demo.modelo.metricas.DistanciaCarga;
import com.CTA.UNLP.demo.service.vehiculos.metrica.DistanciaCargaServicie;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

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
    @GetMapping("/{bateriaId}")
    public  ResponseEntity<List<DistanciaCarga>>  listarDistanciaCarga(@PathVariable("bateriaId") Long bateriaId){
        return distanciaCargaService.listarDistanciaCarga(bateriaId);
    }
    @GetMapping("/filtro/{bateriaId}")
    public ResponseEntity<?> listarDistancasCargaFiltrada(@PathVariable("bateriaId") Long idBateria,@RequestBody FiltroRequest filtro){
        return distanciaCargaService.listarDistanciaCargaFiltrada(idBateria,filtro);
    }
}
