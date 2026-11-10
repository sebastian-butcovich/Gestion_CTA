import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts'
import type { DescargaCarga } from '../../../interfaces/Bateria'
import MiTooltip from "@/component/graficos/tooltip/MiTooltip"
import "./barrasChart.scss"
//Recibe una lista de estos elementos 
interface BarCharProps {
    datos: DescargaCarga[]
}
export default function BarChartComponente(props: BarCharProps) {
    function formatearFechaX(fecha: string) {
        if (!fecha) return '';
        const partes = fecha.split(' ');
        console.log("partes", partes)
        return partes.length > 1 ? partes[0].substring(0, 12) : fecha;
    }
    return (
        <div className="contenedor-grafico-barras">
            <ResponsiveContainer className="contenedor-responsivo-grafico-barras">
                <BarChart
                    data={props.datos}
                    margin={{ top: 20, right: 30, left: 10, bottom: 25 }}
                >
                    {/* Grilla horizontal sutil */}
                    <CartesianGrid
                        stroke="#e2e8f0"
                        strokeDasharray="4 4"
                        vertical={false}
                    />

                    {/* Eje X estilizado y limpio */}
                    <XAxis
                        dataKey="fechaEntrada"
                        stroke="#64748b"
                        fontSize={15}
                        tickFormatter={formatearFechaX}
                        tick={{ fill: '#94a3b8' }}
                        angle={-20}
                        textAnchor="end"
                        tickLine={false}
                        axisLine={false}
                    />

                    {/* Eje Y suave */}
                    <YAxis
                        stroke="#64748b"
                        fontSize={15}
                        tick={{ fill: '#94a3b8' }}
                        tickLine={false}
                        axisLine={false}
                    />

                    {/* Tooltip moderno emergente */}
                   <Tooltip
                    content={<MiTooltip />}
                    cursor={{ fill: "rgba(59,130,246,.08)" }}
/>

                    {/* Leyenda estilizada */}
                    <Legend
                        iconType="circle"
                        wrapperStyle={{
                            paddingTop: 20,
                            fontSize: 14
                        }}
                    />

                    {/* Barras con esquinas redondeadas y nueva paleta */}

                    <Bar
                        dataKey="descarga"
                        fill="url(#descargaColor)"
                        radius={[8, 8, 0, 0]}
                        animationDuration={1200}
                        animationEasing="ease-out"
                    />
                    <Bar
                        dataKey="carga"
                        fill="url(#cargaColor)"
                        radius={[8, 8, 0, 0]}
                        animationDuration={1200}
                        animationEasing="ease-out"
                    />

                    <Bar
                        dataKey="diferenciaDescarga"
                        fill="url(#difDescarga)"
                        radius={[8, 8, 0, 0]}
                        animationDuration={1200}
                        animationEasing="ease-out"
                    />

                    <Bar
                        dataKey="diferenciaCarga"
                        fill="url(#difCarga)"
                        radius={[8, 8, 0, 0]}
                        animationDuration={1200}
                        animationEasing="ease-out"
                    />
                    <defs>
                        <linearGradient id="cargaColor" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={1} />
                            <stop offset="95%" stopColor="#60a5fa" stopOpacity={0.8} />
                        </linearGradient>

                        <linearGradient id="descargaColor" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#22c55e" />
                            <stop offset="95%" stopColor="#4ade80" />
                        </linearGradient>

                        <linearGradient id="difDescarga" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#ef4444" />
                            <stop offset="95%" stopColor="#f87171" />
                        </linearGradient>

                        <linearGradient id="difCarga" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#06b6d4" />
                            <stop offset="95%" stopColor="#67e8f9" />
                        </linearGradient>
                    </defs>
                </BarChart>

            </ResponsiveContainer>
        </div>
    );
}