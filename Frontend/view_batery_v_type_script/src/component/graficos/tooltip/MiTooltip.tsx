import type {TooltipProps} from "recharts";
export default function MiTooltip({
    active,
    payload,
    label
}:TooltipProps<number,string>){
    if(!active || !payload || payload.length === 0) return null;
    console.log(payload)
    const colores: Record<string, string> = {
    carga: "#3b82f6",
    descarga: "#22c55e",
    diferenciaDescarga: "#ef4444",
    diferenciaCarga: "#06b6d4",
};
    return (
        <div
        style={{
            background:"#0f172a",
            color:"#fff",
            padding:"12px 16px",
            borderRadius:"12px",
            border:"1px solid #334155",
            boxShadow:"0 10px 25px rgba(0,0,0,.35)",
            minWidth:220
        }}>
            
            <div
                style={{
                    fontWeight: 700,
                    marginBottom: 10,
                    color: "#cbd5e1"
                }}
            >
                {label}
            </div>

            {payload.map((entry, index) => (
                <div
                    key={index}
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 6,
                        gap: 20
                    }}
                >
                    
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8
                        }}
                    >
                        <div
                            style={{
                                width: 12,
                                height: 12,
                                borderRadius: 3,
                                background: colores[String(entry.dataKey)]
                            }}
                        />

                        <span>{entry.name}</span>
                    </div>

                    <span
                        style={{
                            color: colores[index],
                            fontWeight: 700
                        }}
                    >
                        {entry.value}
                    </span>
                </div>
            ))}
        </div>
    )
}
