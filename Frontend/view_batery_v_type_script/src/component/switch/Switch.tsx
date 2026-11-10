import React from 'react';
import './Switch.scss'; // Asegúrate de crear este archivo de estilos

// 1. Definimos la interfaz para las propiedades (Props) del Switch
interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  texto?: string;
  numeroFiltro:number
}

export const Switch: React.FC<SwitchProps> = ({ checked, onChange, disabled = false, texto="Switch", numeroFiltro}) => {
  
  // 2. Manejador del cambio de estado del checkbox
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.checked);
    switch(numeroFiltro){
      case 0:{
        localStorage.setItem('switchState', event.target.checked.toString());
        break;
      }
    }
  };
  return (
    <div className="switch-wrapper">
      <label>{texto}</label>
      <label className={`switch-container ${disabled ? 'disabled' : ''}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
        className="switch-checkbox"
      />
      <span className="switch-slider" />
    </label>
    </div>
    
  );
};