package com.CTA.UNLP.demo.controller.bateria;

import com.CTA.UNLP.demo.fileRequest.request.CargaDescargaIn;
import com.CTA.UNLP.demo.fileRequest.request.FiltroRequest;
import com.CTA.UNLP.demo.fileRequest.response.bateria.RespuestaGenerica;
import com.CTA.UNLP.demo.service.vehiculos.bateria.CargaDescargaService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/cargaDescarga")
@AllArgsConstructor
public class CargaDescargaController {
    private  CargaDescargaService cargaDescargaService;
    @PostMapping
    public ResponseEntity<RespuestaGenerica> agregarCargaDescarga(@RequestBody CargaDescargaIn cd){
        return cargaDescargaService.agregarCargaDescarga(cd);
    }
    @GetMapping
    public ResponseEntity<List<CargaDescargaIn>> obtenerCargasDescargas(@RequestParam("idBateria") Long idBateria){
        return cargaDescargaService.obtenerCargasDescargas(idBateria);
    }
    @PostMapping("/filtro/{id}")
    public ResponseEntity<?> obtenerCargasDescargasFiltradas(@PathVariable("id") Long id, @RequestBody FiltroRequest filtro){
        return cargaDescargaService.obtenerCargasDescargasFiltradas(id,filtro);
    }
}
