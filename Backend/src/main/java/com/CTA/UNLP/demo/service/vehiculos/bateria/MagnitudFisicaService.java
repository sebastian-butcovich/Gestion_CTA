package com.CTA.UNLP.demo.service.vehiculos.bateria;

import com.CTA.UNLP.demo.fileRequest.request.FiltroRequest;
import com.CTA.UNLP.demo.fileRequest.request.MagnitudFisicaRequest;
import com.CTA.UNLP.demo.fileRequest.response.bateria.magnitudFisica.ListMagnitudFisicas;
import com.CTA.UNLP.demo.fileRequest.response.bateria.magnitudFisica.MagnitudFisicaResponse;
import com.CTA.UNLP.demo.modelo.bateria.Bateria;
import com.CTA.UNLP.demo.modelo.bateria.MagnitudFisica;
import com.CTA.UNLP.demo.modelo.bateria.TipoMagnitud;
import com.CTA.UNLP.demo.modelo.Ubicacion;
import com.CTA.UNLP.demo.modelo.Vehiculo;
import com.CTA.UNLP.demo.repository.bateria.BateriaRepository;
import com.CTA.UNLP.demo.repository.bateria.MagnitudFisicaRepository;
import com.CTA.UNLP.demo.repository.bateria.TipoMagnitudRepository;
import com.CTA.UNLP.demo.repository.vehiculo.VehiculoRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.jspecify.annotations.NonNull;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
public class MagnitudFisicaService {
    private final MagnitudFisicaRepository magnitudFisicaRepository;
    private final BateriaRepository bateriaRepository;
    private final VehiculoRepository vehiculoRepository;
    private final TipoMagnitudRepository tipoMagnitudRepository;
    @Transactional
    public Long agregarMagnitudFisica(List<MagnitudFisicaRequest> magnitudFisicaRequest){
            if(magnitudFisicaRequest.getFirst().idBateria() == null || magnitudFisicaRequest.getFirst().idBateria() <= 0){
                //Tengo que agregar un vehículo y una batería
                Vehiculo v = new Vehiculo();
                v.setNombre("PENDIENTE_CONFIGURACION");
                Ubicacion u = new Ubicacion();
                u.setPais("PENDIENTE_CONFIGURACION");
                u.setProvincia("PENDIENTE_CONFIGURACION");
                u.setCiudad("PENDIENTE_CONFIGURACION");
                u.setCalle("PENDIENTE_CONFIGURACION");
                u.setNumero("PENDIENTE_CONFIGURACION");
                v.setUbicacion(u);
                Bateria b = new Bateria();
                b.setNombre("PENDIENTE_CONFIGURACION");
                b.setNumero_celdas(-1);
                v.setBateria(b);
                vehiculoRepository.save(v);
                procesarInsertarMagnitudes(magnitudFisicaRequest,b);
                return b.getId();
            }else{
                Long idBateria = magnitudFisicaRequest.getFirst().idBateria();
                Bateria b = bateriaRepository.findById(idBateria).orElse(null);
                if(b == null){
                    System.out.println("Entraste acá");
                    return (long)-2;
                }
                procesarInsertarMagnitudes(magnitudFisicaRequest,b);
                return b.getId();
            }
    }
    private void procesarInsertarMagnitudes(List<MagnitudFisicaRequest> magnitudFisicaRequest, Bateria b){
        for(MagnitudFisicaRequest i:magnitudFisicaRequest) {
            MagnitudFisica m = new MagnitudFisica();
            m.setBateria(b);
            m.setFecha(i.fecha());
            m.setValor(i.valor());
            //Esto se tiene que modificar, se tiene que poder determinar el tipo de magnitud
            //Si no está cargado cargarlo y si está asignarselo como referencia.
            TipoMagnitud t = buscarTipoMagnitud(i.tipo().getTipo());
            m.setMagnitud(t);
            magnitudFisicaRepository.save(m);
        }
    }
public ResponseEntity<ListMagnitudFisicas> obtenerMagnitudes(Long idBateria){
    Optional<Bateria> b = bateriaRepository.findById(idBateria);
    Long inicio = System.currentTimeMillis();
    if(b.isEmpty()){
        return ResponseEntity.badRequest().body(new ListMagnitudFisicas(null,"No existe un id de bateria" + idBateria));
    }
        List<MagnitudFisica> magnitudesFisicas = magnitudFisicaRepository.findTop500ByBateriaIdOrderByIdDesc(idBateria);
        //Invierte el orden de la lista
        Collections.reverse(magnitudesFisicas);
        if(magnitudesFisicas.isEmpty()){
            return ResponseEntity.ok(new ListMagnitudFisicas(new ArrayList<MagnitudFisicaResponse>(),"No hay magnitudes asociadas a esta id de bateria"+idBateria));
        }
        System.out.println(System.currentTimeMillis()-inicio);
        return ReducirLista(idBateria,magnitudesFisicas);
}
private ResponseEntity<ListMagnitudFisicas> formatearDatos(List<MagnitudFisica> magnitudesFisicas, Long idBateria) {
    List<MagnitudFisicaResponse> magnitudFisicaResponses = new ArrayList<MagnitudFisicaResponse>();
    for(MagnitudFisica m: magnitudesFisicas){
        MagnitudFisicaResponse aux = new MagnitudFisicaResponse(m.getValor(),m.getMagnitud(),m.getFecha(),m.getBateria().getId());
        magnitudFisicaResponses.add(aux);
    }
    return  ResponseEntity.ok(new ListMagnitudFisicas(magnitudFisicaResponses,"Las magnitudes fisicas asociadas a la bateria "+idBateria));
}
    public ResponseEntity<ListMagnitudFisicas> obtenerMagnitudFisicaFiltrada(Long idBateria, FiltroRequest filtro){
        //Preguntar o hacer un switch sobre que filtro llego
        List<MagnitudFisica> datos;
        LocalDateTime fechaInicio;
        LocalDateTime fechaFin;
       Long inicio =  System.currentTimeMillis();
        switch (filtro.tipo()){
            case "1h":{
                fechaInicio =  LocalDateTime.now().minusHours(1);
                fechaFin = LocalDateTime.now();
                datos = magnitudFisicaRepository.findByFecha(idBateria,fechaInicio,fechaFin);
                break;
            }
            case "24h":{
                fechaInicio =  LocalDateTime.now().minusDays(1);
                fechaFin = LocalDateTime.now();
                datos = magnitudFisicaRepository.findByFechaReducido(idBateria,fechaInicio,fechaFin);
                break;}
            case "7d":{
                fechaInicio =  LocalDateTime.now().minusDays(7);
                fechaFin = LocalDateTime.now();
                datos = magnitudFisicaRepository.findByFechaReducido(idBateria,fechaInicio,fechaFin);
                break;
            }
            case "mes":{
                fechaInicio =  LocalDateTime.now().minusMonths(1);
                fechaFin = LocalDateTime.now();;
                datos = magnitudFisicaRepository.findByFechaReducido(idBateria,fechaInicio,fechaFin);
                break;
            }
            case "Personalizado","Atras","Adelante":{
                fechaInicio =  LocalDateTime.of(filtro.anioInicio(),filtro.mesInicio(),filtro.diaInicio(),filtro.hInicio(),filtro.minutos());
                fechaFin = LocalDateTime.of(filtro.anioFin(),filtro.mesFin(),filtro.diaFin(),filtro.hFin(),filtro.minutos());
                datos = magnitudFisicaRepository.findByFecha(idBateria,fechaInicio,fechaFin);
                break;
            }
            default:{
                fechaInicio =  LocalDateTime.now().minusDays(2);
                fechaFin = LocalDateTime.now();
                datos = magnitudFisicaRepository.findByFechaReducido(idBateria,fechaInicio,fechaFin);
                break;
            }

        }
        if(filtro.tipo().isEmpty()) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
        Long fin = System.currentTimeMillis();
        System.out.println(fin-inicio);
        return ReducirLista(idBateria, datos);
    }

    private @NonNull ResponseEntity<ListMagnitudFisicas> ReducirLista(Long idBateria, List<MagnitudFisica> datos) {
        int paso;
        if(datos.size()<=60){
            paso = 1;
        }else{
           paso = datos.size()/(60);
        }
        List<MagnitudFisica> resultado = new ArrayList<MagnitudFisica>();
        for(int i = 0; i< datos.size()-3; i+=4*paso){
            resultado.add(datos.get(i));
            resultado.add(datos.get(i+1));
            resultado.add(datos.get(i+2));
            resultado.add(datos.get(i+3));
        }
        return formatearDatos(resultado, idBateria);
    }

    private TipoMagnitud buscarTipoMagnitud(String tipo){
        Optional<TipoMagnitud> tipoMagnitud = tipoMagnitudRepository.findByTipo(tipo);
        TipoMagnitud tp;
        if(tipoMagnitud.isEmpty()){
            tp = new TipoMagnitud();
            tp.setTipo(tipo);
        }else{
            tp = tipoMagnitud.get();
        }
        return tp;
    }
}

