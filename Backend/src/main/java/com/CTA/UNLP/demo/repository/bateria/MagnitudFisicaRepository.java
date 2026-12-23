package com.CTA.UNLP.demo.repository.bateria;

import com.CTA.UNLP.demo.modelo.bateria.MagnitudFisica;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface MagnitudFisicaRepository extends JpaRepository<MagnitudFisica,Long> {
    public List<MagnitudFisica> findByBateriaId(Long idBateria);
    List<MagnitudFisica> findTop500ByBateriaIdOrderByIdDesc(Long bateriaId);
    List<MagnitudFisica> findTop100ByBateriaIdOrderByIdDesc(Long bateriaId);
    @Query("SELECT m FROM MagnitudFisica m where m.bateria.id=:id and m.fecha between :fecha1 and :fecha2")
    public List<MagnitudFisica> findByFecha(@Param("id")Long id, @Param("fecha1") LocalDateTime fecha1, @Param("fecha2")LocalDateTime fecha2);
    @Query(value = "SELECT * FROM magnitud_fisica m " +
            "WHERE m.bateria_id = :id " +
            "AND m.es_muestra = 1 " +
            "AND m.fecha BETWEEN :fecha1 AND :fecha2 " +
            "ORDER BY m.fecha ASC",
            nativeQuery = true)
    List<MagnitudFisica> findByFechaReducido(
            @Param("id") Long id,
            @Param("fecha1") LocalDateTime fecha1,
            @Param("fecha2") LocalDateTime fecha2
    );

}