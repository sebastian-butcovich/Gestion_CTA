package com.CTA.UNLP.demo.repository.bateria;

import com.CTA.UNLP.demo.modelo.bateria.CargaDescarga;
import org.springframework.data.domain.Example;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Date;
import java.util.List;

public interface CargaDescargaRespository  extends JpaRepository<CargaDescarga,Integer> {
    Example<? extends CargaDescarga> id(Long id);
    public List<CargaDescarga> findAllByBateriaId(Long idBateria);
    public List<CargaDescarga> findTop500ByBateriaId(Long idBateria);
    @Query(value="SELECT * FROM carga_descarga WHERE bateria_id =:id and fecha_entrada between :fechaIni and :fechaFin limit :limite",nativeQuery=true)
    public List<CargaDescarga> obtenerCargaDescargasFiltradasLimitadas(Long id, int limite, Date fechaIni, Date fechaFin);
}
