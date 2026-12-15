package com.CTA.UNLP.demo.service.vehiculos.metrica;

import com.CTA.UNLP.demo.modelo.metricas.DistanciaCarga;
import com.CTA.UNLP.demo.repository.metricas.DistanciaCargaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DistanciaCargaServicie {
    private final DistanciaCargaRepository distanciaCargaRepository;

    public ResponseEntity<String> agregarCargaDistancia(DistanciaCarga dc){
        if(dc == null || dc.getCargaConsumida() == 0 || dc.getDistanciaRecorrida() == 0){
            if(dc != null){
                return  ResponseEntity.badRequest().body("Los valores distancia o carga consumida son 0. Distancia: "
                        + dc.getDistanciaRecorrida()
                        + " Carga consumida: "+ dc.getCargaConsumida());
            }
            return ResponseEntity.badRequest().body("Se envío un objeto DistanciaCarga nulo");
        }
        distanciaCargaRepository.save(dc);
        return ResponseEntity.ok("Se agrego un nuevo dc");
    }
    public ResponseEntity<List<DistanciaCarga>> listarDistanciaCarga(Long idBateria) {
        List<DistanciaCarga> distanciasCargas = distanciaCargaRepository.obtenerDistanciaCargaPorIdBateriaLimitado(idBateria,100);
        if(distanciasCargas.isEmpty()){
            return ResponseEntity.ok(null);
        }
        return ResponseEntity.ok(distanciasCargas);
    }
}
