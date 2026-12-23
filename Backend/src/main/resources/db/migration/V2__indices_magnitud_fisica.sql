-- Agrega la columna generada solo si no existe (compatible con entornos donde ya la creaste a mano)
show databases;
use proyecto_cta;
SET @col_exists = (
    SELECT COUNT(*) FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = 'magnitud_fisica'
      AND COLUMN_NAME = 'es_muestra'
);

SET @sql_col = IF(@col_exists = 0,
                  'ALTER TABLE magnitud_fisica ADD COLUMN es_muestra TINYINT(1) GENERATED ALWAYS AS (CASE WHEN MINUTE(fecha) % 20 = 0 AND SECOND(fecha) < 5 THEN 1 ELSE 0 END) VIRTUAL',
                  'SELECT 1'
               );
PREPARE stmt FROM @sql_col;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Índice para consultas por rango directo (1h / Personalizado)
SET @idx1_exists = (
    SELECT COUNT(*) FROM information_schema.STATISTICS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = 'magnitud_fisica'
      AND INDEX_NAME = 'idx_mf_bateria_fecha'
);

SET @sql_idx1 = IF(@idx1_exists = 0,
                   'CREATE INDEX idx_mf_bateria_fecha ON magnitud_fisica (bateria_id, fecha)',
                   'SELECT 1'
                );
PREPARE stmt FROM @sql_idx1;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Índice compuesto para consultas reducidas (24h / 7d / mes)
SET @idx2_exists = (
    SELECT COUNT(*) FROM information_schema.STATISTICS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = 'magnitud_fisica'
      AND INDEX_NAME = 'idx_mf_muestra'
);

SET @sql_idx2 = IF(@idx2_exists = 0,
                   'CREATE INDEX idx_mf_muestra ON magnitud_fisica (bateria_id, es_muestra, fecha)',
                   'SELECT 1'
                );
PREPARE stmt FROM @sql_idx2;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;
