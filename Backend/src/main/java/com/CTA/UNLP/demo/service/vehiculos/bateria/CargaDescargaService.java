package com.CTA.UNLP.demo.service.vehiculos.bateria;

import com.CTA.UNLP.demo.fileRequest.request.CargaDescargaIn;
import com.CTA.UNLP.demo.fileRequest.request.FiltroRequest;
import com.CTA.UNLP.demo.fileRequest.response.bateria.RespuestaGenerica;
import com.CTA.UNLP.demo.modelo.bateria.Bateria;
import com.CTA.UNLP.demo.modelo.bateria.CargaDescarga;
import com.CTA.UNLP.demo.repository.bateria.BateriaRepository;
import com.CTA.UNLP.demo.repository.bateria.CargaDescargaRespository;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

@Service
@RequiredArgsConstructor
@Data
public class CargaDescargaService {
    private final BateriaRepository bateriaRepository;
    private final CargaDescargaRespository cargaDescargaRepository;
    public ResponseEntity<RespuestaGenerica> agregarCargaDescarga(CargaDescargaIn cd){
        if(!verificarDatos(cd)){
            return ResponseEntity.badRequest().body(new RespuestaGenerica(1,"Datos incorrectos"));
        }else{
            CargaDescarga cargaDescarga = new CargaDescarga();
            Bateria bateria = bateriaRepository.findById(cd.idBateria()).orElse(null);
            if(bateria == null){
                return ResponseEntity.badRequest().body(new RespuestaGenerica(2,"El bateria no existe"));
            }
            cargaDescarga.setFechaEntrada(cd.fechaEntrada());
            cargaDescarga.setFechaInicioCarga(cd.inicioCarga());
            cargaDescarga.setFechaFinCarga(cd.finCarga());
            cargaDescarga.setCarga(cd.carga());
            cargaDescarga.setFechaInicioDescarga(cd.inicioDescarga());
            cargaDescarga.setFechaFinDescarga(cd.finDescarga());
            cargaDescarga.setDescarga(cd.descarga());
            cargaDescarga.setDiferenciaCarga(cd.diferenciaCarga());
            cargaDescarga.setDiferenciaDescarga(cd.diferenciaDescarga());
            cargaDescarga.setBateria(bateria);
            cargaDescargaRepository.save(cargaDescarga);
            return ResponseEntity.status(HttpStatus.CREATED).body(new RespuestaGenerica(cargaDescarga.getId().intValue(),"Carga descarga agregada"));
        }
    }
    private boolean verificarDatos(CargaDescargaIn cd){
        return cd != null && (
                cd.idBateria() != null &&
                cd.idBateria() > 0 ||
                cd.finCarga() != null &&
                cd.inicioCarga()!= null &&
                cd.inicioDescarga() != null &&
                cd.finDescarga() !=null &&
                cd.fechaEntrada() != null &&
                cd.carga() > 0.0 &&
                cd.descarga() < 0.0);
    }
    public ResponseEntity<List<CargaDescargaIn>> obtenerCargasDescargas(Long idBateria){
        List<CargaDescarga> cargaDescargas = cargaDescargaRepository.findTop500ByBateriaId(idBateria);
        if(cargaDescargas.isEmpty()){
            return ResponseEntity.notFound().build();
        }
        List<CargaDescargaIn> cargaDescargasIn = new ArrayList<>();
        for(CargaDescarga cd : cargaDescargas){
            cargaDescargasIn.add(new CargaDescargaIn(cd.getId(),
                    cd.getFechaEntrada(),
                    cd.getFechaInicioDescarga(),
                    cd.getFechaFinDescarga(),
                    cd.getDescarga(),
                    cd.getFechaInicioCarga(),
                    cd.getFechaFinCarga(),
                    cd.getCarga(),
                    cd.getDiferenciaDescarga(),
                    cd.getDiferenciaCarga(),
                    cd.getBateria().getId()));
        }
        return ResponseEntity.ok(cargaDescargasIn);
    }
    public ResponseEntity<?> obtenerCargasDescargasFiltradas(Long idBateria, FiltroRequest f){
        if(idBateria == null || idBateria <=0L){
            return ResponseEntity.status(402).body("No existe un vehículo con ese identificador");
        }
        if(f.ValidarFiltro()){
            return ResponseEntity.status(402).body("Filtro invalido, todos los valores deben ser mayores que cero, y la fecha inicial campo a campo tiene que ser menor o igual que la fecha mayor");
        }
        Date fechaInicio = f.getFechaInicio();
        Date fechaFin = f.getFechaFin();
        List<CargaDescarga> datosFiltrados = cargaDescargaRepository.obtenerCargaDescargasFiltradasLimitadas(idBateria,100,fechaInicio,fechaFin);
        return ResponseEntity.status(200).body(datosFiltrados);
    }
}
