package com.CTA.UNLP.demo.repository.metricas;
import com.CTA.UNLP.demo.modelo.metricas.DistanciaCarga;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Date;
import java.util.List;

public interface DistanciaCargaRepository extends JpaRepository<DistanciaCarga,Long> {
    @Query(value="SELECT * FROM proyecto_cta.distancia_carga WHERE bateria_id=:idBateria LIMIT :numeroDeFilas",nativeQuery=true)
    public List<DistanciaCarga> obtenerDistanciaCargaPorIdBateriaLimitado(Long idBateria, int numeroDeFilas);
    @Query(value="SELECT * FROM distancia_carga WHERE bateria_id=:idBateria AND fecha BETWEEN :fechaInicio AND :fechaFin ",nativeQuery=true)
    public List<DistanciaCarga> obtenerDistanciaCargaPorIdBateriaFiltradaLimitada(Long idBateria, int numeroDeFilas, Date fechaInicio, Date fechaFin);

}
