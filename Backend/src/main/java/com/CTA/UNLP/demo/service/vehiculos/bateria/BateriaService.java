package com.CTA.UNLP.demo.service.vehiculos.bateria;

import com.CTA.UNLP.demo.repository.bateria.BateriaRepository;
import com.CTA.UNLP.demo.repository.vehiculo.VehiculoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class BateriaService {
    private final BateriaRepository bateriaRepository;
    private final VehiculoRepository vehiculoRepository;

}
