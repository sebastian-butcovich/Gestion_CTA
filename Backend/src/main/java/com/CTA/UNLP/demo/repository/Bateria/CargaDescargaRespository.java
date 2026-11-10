package com.CTA.UNLP.demo.repository.Bateria;

import com.CTA.UNLP.demo.modelo.Bateria.CargaDescarga;
import org.springframework.data.domain.Example;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CargaDescargaRespository  extends JpaRepository<CargaDescarga,Integer> {
    Example<? extends CargaDescarga> id(Long id);
    public List<CargaDescarga> findAllByBateriaId(Long idBateria);
    public List<CargaDescarga> findTop500ByBateriaId(Long idBateria);
}
