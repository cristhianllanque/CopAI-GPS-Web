import React from 'react';

/**
 * Ilustración 1: Ecosistema Tecnológico CopAI GPS (Estilo Blueprint Apple / Tesla)
 * Satélites GNSS -> Terminal Teltonika 4G en vehículo -> Nube CopAI -> App iPhone / Android / Web
 */
export function SatelliteEcosystemDiagram() {
  return (
    <div className="w-full rounded-3xl bg-white border border-black/[0.07] p-5 sm:p-8 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#0066cc]">
          Arquitectura de Telemetría en Tiempo Real
        </span>
        <span className="text-[11px] text-[#6e6e73] font-medium">
          GNSS Doble Precisión · 4G LTE · Push iOS & Android
        </span>
      </div>

      <svg
        viewBox="0 0 960 290"
        className="w-full h-auto"
        role="img"
        aria-label="Diagrama de arquitectura CopAI GPS: satélites, vehículo con Teltonika 4G, nube CopAI y aplicaciones móviles"
      >
        <defs>
          <linearGradient id="ecoLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0066cc" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#0066cc" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.85" />
          </linearGradient>
          <radialGradient id="radarHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0066cc" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0066cc" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sutil retícula de ingeniería */}
        <g stroke="#000000" strokeOpacity="0.035" strokeWidth="1">
          {[40, 120, 200, 280, 360, 440, 520, 600, 680, 760, 840, 920].map((x) => (
            <line key={x} x1={x} y1="12" x2={x} y2="278" />
          ))}
          {[45, 115, 185, 255].map((y) => (
            <line key={y} x1="16" y1={y} x2="944" y2={y} />
          ))}
        </g>

        {/* Líneas de conexión de flujo */}
        <path
          d="M 175 135 C 235 135, 240 135, 290 135"
          fill="none"
          stroke="url(#ecoLine)"
          strokeWidth="2.2"
          strokeDasharray="6 5"
        />
        <path
          d="M 480 135 C 535 135, 540 135, 595 135"
          fill="none"
          stroke="url(#ecoLine)"
          strokeWidth="2.2"
          strokeDasharray="6 5"
        />
        <path
          d="M 730 135 C 770 135, 770 135, 800 135"
          fill="none"
          stroke="url(#ecoLine)"
          strokeWidth="2.2"
          strokeDasharray="6 5"
        />

        {/* NODO 1: Satélites GNSS */}
        <g transform="translate(26, 48)">
          <rect width="150" height="174" rx="22" fill="#f5f5f7" stroke="#e5e5ea" strokeWidth="1.2" />
          {/* Dibujo Satélite */}
          <g transform="translate(75, 68)">
            <circle cx="0" cy="0" r="34" fill="url(#radarHalo)" />
            {/* Paneles solares */}
            <rect x="-36" y="-8" width="22" height="16" rx="3" fill="#ffffff" stroke="#0066cc" strokeWidth="1.6" />
            <line x1="-29" y1="-8" x2="-29" y2="8" stroke="#0066cc" strokeWidth="0.9" strokeOpacity="0.5" />
            <line x1="-21" y1="-8" x2="-21" y2="8" stroke="#0066cc" strokeWidth="0.9" strokeOpacity="0.5" />
            <rect x="14" y="-8" width="22" height="16" rx="3" fill="#ffffff" stroke="#0066cc" strokeWidth="1.6" />
            <line x1="21" y1="-8" x2="21" y2="8" stroke="#0066cc" strokeWidth="0.9" strokeOpacity="0.5" />
            <line x1="29" y1="-8" x2="29" y2="8" stroke="#0066cc" strokeWidth="0.9" strokeOpacity="0.5" />
            {/* Cuerpo central */}
            <rect x="-11" y="-11" width="22" height="22" rx="5" fill="#1d1d1f" />
            <circle cx="0" cy="0" r="3.5" fill="#38bdf8" />
            {/* Ondas GNSS */}
            <path d="M -10 18 Q 0 26 10 18" fill="none" stroke="#0066cc" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M -16 25 Q 0 36 16 25" fill="none" stroke="#0066cc" strokeWidth="1.3" strokeOpacity="0.55" strokeLinecap="round" />
          </g>
          <text x="75" y="136" textAnchor="middle" fill="#1d1d1f" fontSize="13" fontWeight="700">
            GPS + GLONASS
          </text>
          <text x="75" y="154" textAnchor="middle" fill="#6e6e73" fontSize="10.5">
            Precisión 64-bit
          </text>
        </g>

        {/* NODO 2: Vehículo + Teltonika 4G + Perímetro 20 m */}
        <g transform="translate(285, 36)">
          <rect width="198" height="198" rx="26" fill="#f5f5f7" stroke="#0066cc" strokeOpacity="0.3" strokeWidth="1.4" />
          <g transform="translate(99, 86)">
            {/* Perímetro Modo Resguardo 20m */}
            <circle cx="0" cy="0" r="56" fill="url(#radarHalo)" stroke="#0066cc" strokeWidth="1.2" strokeDasharray="4 4" strokeOpacity="0.5" />
            <circle cx="0" cy="0" r="38" fill="none" stroke="#0066cc" strokeWidth="1" strokeOpacity="0.25" />
            {/* Silueta vehículo estilizado perfil limpio estilo Tesla */}
            <path
              d="M -46 10 L -42 0 L -24 -14 L 14 -14 L 34 -2 L 46 4 L 46 14 L -46 14 Z"
              fill="#ffffff"
              stroke="#1d1d1f"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Ventana */}
            <path d="M -20 -10 L 11 -10 L 25 -1 L -26 -1 Z" fill="#e0f2fe" stroke="#0066cc" strokeWidth="1.1" />
            {/* Ruedas */}
            <circle cx="-26" cy="14" r="8.5" fill="#1d1d1f" />
            <circle cx="-26" cy="14" r="3.5" fill="#ffffff" />
            <circle cx="26" cy="14" r="8.5" fill="#1d1d1f" />
            <circle cx="26" cy="14" r="3.5" fill="#ffffff" />
            {/* Módulo Teltonika iluminado */}
            <rect x="-7" y="-2" width="14" height="8" rx="2" fill="#0066cc" />
            <circle cx="0" cy="2" r="2" fill="#34d399" />
          </g>
          <text x="99" y="162" textAnchor="middle" fill="#1d1d1f" fontSize="13.5" fontWeight="700">
            Teltonika 4G + SIM IoT
          </text>
          <text x="99" y="180" textAnchor="middle" fill="#6e6e73" fontSize="10.5">
            Resguardo 20 m · Relé Seguro NC
          </text>
        </g>

        {/* NODO 3: Nube CopAI */}
        <g transform="translate(592, 48)">
          <rect width="142" height="174" rx="22" fill="#0B0F17" stroke="#1e293b" strokeWidth="1.4" />
          <g transform="translate(71, 68)">
            <path
              d="M -26 12 C -35 12 -40 5 -40 -2 C -40 -10 -34 -16 -26 -16 C -23 -26 -13 -32 -2 -32 C 11 -32 21 -23 23 -11 C 32 -10 38 -3 38 5 C 38 11 33 12 26 12 Z"
              fill="#111827"
              stroke="#38bdf8"
              strokeWidth="1.8"
            />
            {/* Escudo interior */}
            <path
              d="M 0 -17 L 10 -13 L 10 -4 C 10 3 5 7 0 9 C -5 7 -10 3 -10 -4 L -10 -13 Z"
              fill="#0066cc"
              fillOpacity="0.28"
              stroke="#38bdf8"
              strokeWidth="1.4"
            />
            <path d="M -4 -4 L -1 -1 L 5 -7" fill="none" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <text x="71" y="136" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">
            Nube CopAI
          </text>
          <text x="71" y="154" textAnchor="middle" fill="#94a3b8" fontSize="10.5">
            Motor 24/7 · Anti-Drift
          </text>
        </g>

        {/* NODO 4: Smartphone + Web */}
        <g transform="translate(796, 48)">
          <rect width="140" height="174" rx="22" fill="#f5f5f7" stroke="#e5e5ea" strokeWidth="1.2" />
          <g transform="translate(70, 68)">
            {/* Smartphone limpio estilo iPhone */}
            <rect x="-24" y="-34" width="48" height="72" rx="11" fill="#1d1d1f" />
            <rect x="-20" y="-29" width="40" height="62" rx="8" fill="#ffffff" />
            {/* Notch */}
            <rect x="-8" y="-26" width="16" height="3.5" rx="1.7" fill="#1d1d1f" />
            {/* Mini mapa + pin */}
            <path d="M -14 14 Q -4 -6 12 4" fill="none" stroke="#0066cc" strokeWidth="2" strokeLinecap="round" />
            <circle cx="12" cy="4" r="4" fill="#10b981" />
            <rect x="-15" y="-17" width="30" height="11" rx="3" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="0.8" />
            <circle cx="-10" cy="-11.5" r="2.2" fill="#0066cc" />
            <line x1="-5" y1="-11.5" x2="10" y2="-11.5" stroke="#1d1d1f" strokeWidth="1.4" strokeLinecap="round" />
          </g>
          <text x="70" y="136" textAnchor="middle" fill="#1d1d1f" fontSize="13" fontWeight="700">
            App & Consola
          </text>
          <text x="70" y="154" textAnchor="middle" fill="#6e6e73" fontSize="10.5">
            Android · iOS · Web
          </text>
        </g>

        {/* Etiquetas sobre líneas */}
        <g fontSize="10" fontWeight="600" fill="#0066cc">
          <rect x="197" y="109" width="72" height="20" rx="10" fill="#eff6ff" />
          <text x="233" y="122" textAnchor="middle">Señal Satelital</text>

          <rect x="498" y="109" width="78" height="20" rx="10" fill="#eff6ff" />
          <text x="537" y="122" textAnchor="middle">4G LTE Cifrado</text>

          <rect x="742" y="109" width="46" height="20" rx="10" fill="#ecfdf5" />
          <text x="765" y="122" textAnchor="middle" fill="#047857">Push</text>
        </g>
      </svg>
    </div>
  );
}

/**
 * Ilustración 2: Plano Técnico Vista Cenital de las 6 Capas de Seguridad alrededor del Vehículo
 */
export function VehicleShieldBlueprint() {
  return (
    <div className="w-full rounded-3xl bg-white/[0.04] border border-white/10 p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-sky-300">
          Esquema Técnico de Protección Perimetral
        </span>
        <span className="text-[11px] text-slate-400">
          Sensores europeos activos · Vista superior del vehículo
        </span>
      </div>

      <svg
        viewBox="0 0 920 340"
        className="w-full h-auto"
        role="img"
        aria-label="Diagrama técnico vista superior del vehículo mostrando las 6 capas de seguridad de CopAI GPS"
      >
        <defs>
          <radialGradient id="darkShieldGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.22" />
            <stop offset="70%" stopColor="#6366f1" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0B0F17" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Anillos de radar Modo Resguardo 20 m */}
        <circle cx="460" cy="170" r="142" fill="url(#darkShieldGlow)" />
        <circle cx="460" cy="170" r="128" fill="none" stroke="#6366f1" strokeOpacity="0.38" strokeWidth="1.2" strokeDasharray="5 5" />
        <circle cx="460" cy="170" r="92" fill="none" stroke="#38bdf8" strokeOpacity="0.25" strokeWidth="1" />

        {/* Vehículo Vista Cenital Minimalista (Estilo Tesla UI) */}
        <g transform="translate(460, 170)">
          {/* Carrocería */}
          <rect x="-42" y="-86" width="84" height="172" rx="28" fill="#131b2c" stroke="#94a3b8" strokeWidth="1.8" />
          {/* Capó y parabrisas */}
          <path d="M -30 -50 Q 0 -60 30 -50 L 26 -18 Q 0 -22 -26 -18 Z" fill="#1e293b" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="1.2" />
          {/* Techo panorámico */}
          <rect x="-25" y="-14" width="50" height="46" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="1.1" />
          {/* Luneta trasera */}
          <path d="M -25 38 L 25 38 L 29 60 Q 0 66 -29 60 Z" fill="#1e293b" stroke="#38bdf8" strokeOpacity="0.4" strokeWidth="1.1" />
          {/* Faros LED */}
          <path d="M -30 -82 Q -18 -85 -10 -80" fill="none" stroke="#e0f2fe" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 30 -82 Q 18 -85 10 -80" fill="none" stroke="#e0f2fe" strokeWidth="2.5" strokeLinecap="round" />
          {/* Núcleo GPS Teltonika */}
          <rect x="-11" y="-42" width="22" height="14" rx="4" fill="#0066cc" stroke="#7dd3fc" strokeWidth="1.2" />
          <circle cx="0" cy="-35" r="3" fill="#34d399" />
        </g>

        {/* Conectores y tarjetas izquierda (3 capas) */}
        <g strokeOpacity="0.65" strokeWidth="1.4" fill="none">
          <path d="M 275 62 L 380 62 L 420 112" stroke="#34d399" />
          <path d="M 275 170 L 352 170 L 418 170" stroke="#a78bfa" />
          <path d="M 275 278 L 380 278 L 420 226" stroke="#818cf8" />
        </g>
        <g transform="translate(20, 32)">
          <rect width="256" height="60" rx="14" fill="#111827" stroke="#10b981" strokeOpacity="0.45" />
          <circle cx="24" cy="30" r="6" fill="#34d399" />
          <text x="42" y="26" fill="#ffffff" fontSize="12.5" fontWeight="700">Inmovilización Segura</text>
          <text x="42" y="43" fill="#94a3b8" fontSize="10.5">DOUT1 · Contraseña · ≤ 20 km/h</text>
        </g>
        <g transform="translate(20, 140)">
          <rect width="256" height="60" rx="14" fill="#111827" stroke="#8b5cf6" strokeOpacity="0.45" />
          <circle cx="24" cy="30" r="6" fill="#a78bfa" />
          <text x="42" y="26" fill="#ffffff" fontSize="12.5" fontWeight="700">Anti-Jammer RF 24/7</text>
          <text x="42" y="43" fill="#94a3b8" fontSize="10.5">Detección por hardware AVL 249</text>
        </g>
        <g transform="translate(20, 248)">
          <rect width="256" height="60" rx="14" fill="#111827" stroke="#6366f1" strokeOpacity="0.45" />
          <circle cx="24" cy="30" r="6" fill="#818cf8" />
          <text x="42" y="26" fill="#ffffff" fontSize="12.5" fontWeight="700">Modo Resguardo 20 m</text>
          <text x="42" y="43" fill="#94a3b8" fontSize="10.5">Aviso "¿Fuiste tú?" + Remolque</text>
        </g>

        {/* Conectores y tarjetas derecha (3 capas) */}
        <g strokeOpacity="0.65" strokeWidth="1.4" fill="none">
          <path d="M 645 62 L 540 62 L 500 112" stroke="#f97316" />
          <path d="M 645 170 L 568 170 L 502 170" stroke="#e879f9" />
          <path d="M 645 278 L 540 278 L 500 226" stroke="#f87171" />
        </g>
        <g transform="translate(644, 32)">
          <rect width="256" height="60" rx="14" fill="#111827" stroke="#f97316" strokeOpacity="0.45" />
          <circle cx="24" cy="30" r="6" fill="#fb923c" />
          <text x="42" y="26" fill="#ffffff" fontSize="12.5" fontWeight="700">Sabotaje de Batería</text>
          <text x="42" y="43" fill="#94a3b8" fontSize="10.5">Batería Li-Ion interna alerta 0V</text>
        </g>
        <g transform="translate(644, 140)">
          <rect width="256" height="60" rx="14" fill="#111827" stroke="#d946ef" strokeOpacity="0.45" />
          <circle cx="24" cy="30" r="6" fill="#e879f9" />
          <text x="42" y="26" fill="#ffffff" fontSize="12.5" fontWeight="700">Choque y Caídas</text>
          <text x="42" y="43" fill="#94a3b8" fontSize="10.5">Acelerómetro calibrado sin falsos</text>
        </g>
        <g transform="translate(644, 248)">
          <rect width="256" height="60" rx="14" fill="#111827" stroke="#ef4444" strokeOpacity="0.45" />
          <circle cx="24" cy="30" r="6" fill="#f87171" />
          <text x="42" y="26" fill="#ffffff" fontSize="12.5" fontWeight="700">Botón SOS + Velocidad</text>
          <text x="42" y="43" fill="#94a3b8" fontSize="10.5">Sirena prioritaria en Plan Empresarial</text>
        </g>
      </svg>
    </div>
  );
}

/**
 * Ilustración 3: Esquema de Inmovilización Remota Segura (Relé NC + Regla <= 20 km/h)
 */
export function SafeImmobilizerDiagram() {
  return (
    <div className="w-full rounded-3xl bg-[#f5f5f7] border border-black/[0.07] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#0066cc]">
          Protocolo de Inmovilización Remota Segura
        </span>
        <span className="text-[11px] font-medium text-[#6e6e73]">
          Inmovilización segura · Sujeta a compatibilidad eléctrica y validación vehicular
        </span>
      </div>

      <svg
        viewBox="0 0 920 170"
        className="w-full h-auto"
        role="img"
        aria-label="Flujo de inmovilización segura: contraseña en app, validación de velocidad menor o igual a 20 km/h, comando GPRS y relé automotriz seguro"
      >
        {/* Conectores */}
        <g stroke="#0066cc" strokeWidth="2" strokeDasharray="5 4" opacity="0.65">
          <line x1="210" y1="82" x2="246" y2="82" />
          <line x1="444" y1="82" x2="480" y2="82" />
          <line x1="678" y1="82" x2="714" y2="82" />
        </g>

        {/* Paso 1 */}
        <g transform="translate(12, 18)">
          <rect width="198" height="128" rx="20" fill="#ffffff" stroke="#e5e5ea" strokeWidth="1.2" />
          <circle cx="34" cy="40" r="14" fill="#eff6ff" />
          <text x="34" y="45" textAnchor="middle" fill="#0066cc" fontSize="13" fontWeight="800">1</text>
          <text x="58" y="44" fill="#1d1d1f" fontSize="13" fontWeight="700">Clave en la App</text>
          <text x="20" y="76" fill="#6e6e73" fontSize="11">Confirmación con tu</text>
          <text x="20" y="92" fill="#6e6e73" fontSize="11">contraseña personal y</text>
          <text x="20" y="108" fill="#6e6e73" fontSize="11">auditoría de usuario.</text>
        </g>

        {/* Paso 2 */}
        <g transform="translate(246, 18)">
          <rect width="198" height="128" rx="20" fill="#ffffff" stroke="#e5e5ea" strokeWidth="1.2" />
          <circle cx="34" cy="40" r="14" fill="#ecfdf5" />
          <text x="34" y="45" textAnchor="middle" fill="#059669" fontSize="13" fontWeight="800">2</text>
          <text x="58" y="44" fill="#1d1d1f" fontSize="13" fontWeight="700">Candado ≤ 20 km/h</text>
          <text x="20" y="76" fill="#6e6e73" fontSize="11">Bloquea el envío si el</text>
          <text x="20" y="92" fill="#6e6e73" fontSize="11">vehículo circula rápido</text>
          <text x="20" y="108" fill="#6e6e73" fontSize="11">para seguridad vial.</text>
        </g>

        {/* Paso 3 */}
        <g transform="translate(480, 18)">
          <rect width="198" height="128" rx="20" fill="#ffffff" stroke="#e5e5ea" strokeWidth="1.2" />
          <circle cx="34" cy="40" r="14" fill="#eff6ff" />
          <text x="34" y="45" textAnchor="middle" fill="#0066cc" fontSize="13" fontWeight="800">3</text>
          <text x="58" y="44" fill="#1d1d1f" fontSize="13" fontWeight="700">Orden 4G GPRS</text>
          <text x="20" y="76" fill="#6e6e73" fontSize="11">Comando Codec 12 sin</text>
          <text x="20" y="92" fill="#6e6e73" fontSize="11">gasto en SMS con ACK</text>
          <text x="20" y="108" fill="#6e6e73" fontSize="11">confirmado por el GPS.</text>
        </g>

        {/* Paso 4 */}
        <g transform="translate(714, 18)">
          <rect width="194" height="128" rx="20" fill="#1d1d1f" stroke="#1d1d1f" strokeWidth="1.2" />
          <circle cx="34" cy="40" r="14" fill="#10b981" fillOpacity="0.22" />
          <text x="34" y="45" textAnchor="middle" fill="#34d399" fontSize="13" fontWeight="800">4</text>
          <text x="58" y="44" fill="#ffffff" fontSize="13" fontWeight="700">Relé Seguro NC</text>
          <text x="20" y="76" fill="#cbd5e1" fontSize="11">Impide el arranque al</text>
          <text x="20" y="92" fill="#cbd5e1" fontSize="11">detenerse y jamás falla</text>
          <text x="20" y="108" fill="#cbd5e1" fontSize="11">en ruta si baja la señal.</text>
        </g>
      </svg>
    </div>
  );
}

/**
 * Ilustración 4: Flujo B2B Nacional Perú (Programa Socios Distribuidores)
 */
export function DistributorPeruFlowIllustration() {
  return (
    <div className="w-full rounded-3xl bg-white/[0.04] border border-white/10 p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-sky-300">
          Modelo Operativo Nacional · Socios Distribuidores Perú
        </span>
        <span className="text-[11px] text-slate-400">
          Modalidad A: Equipo Esencial · Modalidad B: Kit Completo · Envío aparte
        </span>
      </div>

      <svg
        viewBox="0 0 940 215"
        className="w-full h-auto"
        role="img"
        aria-label="Flujo de distribución B2B de Industrias CopAI en todo el Perú"
      >
        {/* Conectores */}
        <g stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="5 5" opacity="0.6">
          <line x1="215" y1="106" x2="250" y2="106" />
          <line x1="455" y1="106" x2="490" y2="106" />
          <line x1="695" y1="106" x2="730" y2="106" />
        </g>

        {/* Bloque 1: Kit Empacado CopAI */}
        <g transform="translate(14, 18)">
          <rect width="200" height="176" rx="20" fill="#111827" stroke="#334155" />
          {/* Caja isométrica dibujada */}
          <g transform="translate(100, 56)">
            <polygon points="0,-24 30,-10 0,4 -30,-10" fill="#0ea5e9" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="1.5" />
            <polygon points="-30,-10 0,4 0,30 -30,16" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
            <polygon points="30,-10 0,4 0,30 30,16" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
            <circle cx="0" cy="-10" r="3.5" fill="#34d399" />
          </g>
          <text x="100" y="118" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">1. Esencial o Kit</text>
          <text x="100" y="137" textAnchor="middle" fill="#94a3b8" fontSize="10.5">Teltonika original + SIM IoT</text>
          <text x="100" y="153" textAnchor="middle" fill="#94a3b8" fontSize="10.5">Configurado + 12 meses</text>
        </g>

        {/* Bloque 2: Envío a todo el Perú */}
        <g transform="translate(252, 18)">
          <rect width="202" height="176" rx="20" fill="#111827" stroke="#334155" />
          {/* Silueta geométrica estilizada de cobertura Perú */}
          <g transform="translate(101, 56)">
            <path
              d="M -16,-30 L 4,-26 L 14,-10 L 18,4 L 24,18 L 10,30 L -6,22 L -16,8 L -22,-12 Z"
              fill="#0ea5e9"
              fillOpacity="0.16"
              stroke="#38bdf8"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Nodos de ciudades conectadas */}
            <circle cx="-8" cy="-14" r="3" fill="#38bdf8" />
            <circle cx="6" cy="-4" r="3" fill="#34d399" />
            <circle cx="-4" cy="4" r="3.5" fill="#ffffff" />
            <circle cx="10" cy="18" r="3" fill="#34d399" />
            <line x1="-8" y1="-14" x2="-4" y2="4" stroke="#38bdf8" strokeWidth="1" opacity="0.7" />
            <line x1="-4" y1="4" x2="6" y2="-4" stroke="#38bdf8" strokeWidth="1" opacity="0.7" />
            <line x1="-4" y1="4" x2="10" y2="18" stroke="#38bdf8" strokeWidth="1" opacity="0.7" />
          </g>
          <text x="101" y="118" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">2. Despacho Nacional</text>
          <text x="101" y="137" textAnchor="middle" fill="#94a3b8" fontSize="10.5">Envíos a todas las regiones</text>
          <text x="101" y="153" textAnchor="middle" fill="#94a3b8" fontSize="10.5">Flete cotizado por separado</text>
        </g>

        {/* Bloque 3: Instalación por el Distribuidor */}
        <g transform="translate(492, 18)">
          <rect width="202" height="176" rx="20" fill="#111827" stroke="#334155" />
          <g transform="translate(101, 56)">
            <circle cx="0" cy="0" r="28" fill="#10b981" fillOpacity="0.12" stroke="#34d399" strokeWidth="1.3" />
            <path d="M -22 8 L -18 -2 L -8 -10 L 8 -10 L 18 -2 L 22 8 Z" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx="-12" cy="10" r="4" fill="#34d399" />
            <circle cx="12" cy="10" r="4" fill="#34d399" />
          </g>
          <text x="101" y="118" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">3. Instalas y Vendes</text>
          <text x="101" y="137" textAnchor="middle" fill="#94a3b8" fontSize="10.5">Instalación por tu taller</text>
          <text x="101" y="153" textAnchor="middle" fill="#94a3b8" fontSize="10.5">Motos, Autos y Empresas</text>
        </g>

        {/* Bloque 4: Panel + Renovaciones */}
        <g transform="translate(730, 18)">
          <rect width="196" height="176" rx="20" fill="#0f2942" stroke="#38bdf8" strokeOpacity="0.5" />
          <g transform="translate(98, 56)">
            <rect x="-28" y="-22" width="56" height="38" rx="7" fill="#0B0F17" stroke="#38bdf8" strokeWidth="1.5" />
            <path d="M -18 6 L -6 -4 L 4 2 L 18 -11" fill="none" stroke="#34d399" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="18" cy="-11" r="3" fill="#34d399" />
            <line x1="-12" y1="24" x2="12" y2="24" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
          </g>
          <text x="98" y="118" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">4. Ingreso Recurrente</text>
          <text x="98" y="137" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Panel con tu marca propia</text>
          <text x="98" y="153" textAnchor="middle" fill="#34d399" fontSize="10.5" fontWeight="700">Renovaciones Año 2+</text>
        </g>
      </svg>
    </div>
  );
}

/**
 * Ilustración 5: Mockup Dibujado Minimalista estilo Apple (Consola Web + App Móvil)
 */
export function PlatformDevicesMockup() {
  return (
    <div className="w-full rounded-3xl bg-white border border-black/[0.07] p-5 sm:p-8 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#0066cc]">
          Ecosistema de Software Propio · Web + Android + iPhone
        </span>
        <span className="text-[11px] text-[#6e6e73] font-medium">
          Monitoreo en vivo, Modo Resguardo y Bloqueo Seguro
        </span>
      </div>

      <svg
        viewBox="0 0 920 330"
        className="w-full h-auto"
        role="img"
        aria-label="Vista ilustrada de la Consola Web y la App Móvil CopAI GPS"
      >
        {/* PANTALLA DESKTOP (Izquierda) */}
        <g transform="translate(22, 18)">
          <rect width="580" height="278" rx="20" fill="#0f172a" stroke="#1e293b" strokeWidth="2" />
          {/* Barra superior ventana */}
          <rect x="0" y="0" width="580" height="32" rx="20" fill="#1e293b" />
          <rect x="0" y="16" width="580" height="16" fill="#1e293b" />
          <circle cx="20" cy="16" r="4.5" fill="#ef4444" />
          <circle cx="35" cy="16" r="4.5" fill="#f59e0b" />
          <circle cx="50" cy="16" r="4.5" fill="#10b981" />
          <rect x="170" y="8" width="240" height="16" rx="8" fill="#0f172a" />
          <text x="290" y="19.5" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="600">
            industriascopai.com — Consola de Monitoreo
          </text>

          {/* Sidebar izquierdo */}
          <rect x="10" y="42" width="144" height="224" rx="12" fill="#111827" stroke="#1f2937" />
          <text x="24" y="64" fill="#38bdf8" fontSize="9.5" fontWeight="700">FLOTA ACTIVA</text>
          {/* Card unidad 1 */}
          <rect x="18" y="74" width="128" height="52" rx="10" fill="#1e293b" stroke="#0066cc" strokeOpacity="0.6" />
          <text x="28" y="92" fill="#ffffff" fontSize="11" fontWeight="700">MZC-987</text>
          <circle cx="132" cy="88" r="3.5" fill="#10b981" />
          <text x="28" y="106" fill="#34d399" fontSize="9">Motor ON · 42 km/h</text>
          <text x="28" y="118" fill="#94a3b8" fontSize="8.5">12.6V · GPS 14 sats</text>
          {/* Card unidad 2 */}
          <rect x="18" y="134" width="128" height="52" rx="10" fill="#182132" />
          <text x="28" y="152" fill="#ffffff" fontSize="11" fontWeight="700">EJM-123</text>
          <circle cx="132" cy="148" r="3.5" fill="#6366f1" />
          <text x="28" y="166" fill="#a5b4fc" fontSize="9">Escudo Resguardo ON</text>
          <text x="28" y="178" fill="#94a3b8" fontSize="8.5">Estacionado · 0 km/h</text>
          {/* Card unidad 3 */}
          <rect x="18" y="194" width="128" height="52" rx="10" fill="#182132" />
          <text x="28" y="212" fill="#ffffff" fontSize="11" fontWeight="700">ABC-450</text>
          <circle cx="132" cy="208" r="3.5" fill="#f43f5e" />
          <text x="28" y="226" fill="#fda4af" fontSize="9">Inmovilización Activa</text>
          <text x="28" y="238" fill="#94a3b8" fontSize="8.5">DOUT1 · Confirmado</text>

          {/* Mapa derecho */}
          <rect x="164" y="42" width="406" height="224" rx="12" fill="#0b1322" stroke="#1f2937" />
          {/* Calles estilizadas */}
          <g stroke="#1e293b" strokeWidth="1.2">
            <line x1="164" y1="90" x2="570" y2="90" />
            <line x1="164" y1="150" x2="570" y2="150" />
            <line x1="164" y1="210" x2="570" y2="210" />
            <line x1="250" y1="42" x2="250" y2="266" />
            <line x1="360" y1="42" x2="360" y2="266" />
            <line x1="470" y1="42" x2="470" y2="266" />
          </g>
          {/* Ruta GPS limpia */}
          <path
            d="M 210 226 L 265 182 L 348 164 L 424 126 L 496 98"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="210" cy="226" r="5" fill="#0066cc" stroke="#ffffff" strokeWidth="1.8" />
          <circle cx="496" cy="98" r="14" fill="#10b981" fillOpacity="0.2" />
          <circle cx="496" cy="98" r="6" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
          {/* Píldora flotante mapa */}
          <rect x="330" y="54" width="224" height="30" rx="15" fill="#111827" stroke="#334155" />
          <circle cx="348" cy="69" r="4" fill="#10b981" />
          <text x="360" y="72.5" fill="#e2e8f0" fontSize="9.5" fontWeight="600">
            Ruta limpia · Doble precisión GPS
          </text>
        </g>

        {/* Base monitor */}
        <rect x="266" y="296" width="92" height="10" rx="4" fill="#cbd5e1" />
        <rect x="236" y="306" width="152" height="6" rx="3" fill="#94a3b8" />

        {/* SMARTPHONE (Derecha — Estilo iPhone limpio) */}
        <g transform="translate(652, 16)">
          <rect width="238" height="296" rx="36" fill="#1d1d1f" stroke="#334155" strokeWidth="2.5" />
          <rect x="10" y="10" width="218" height="276" rx="28" fill="#0f172a" />
          {/* Dynamic Island */}
          <rect x="82" y="19" width="74" height="14" rx="7" fill="#020617" />

          {/* Header app */}
          <text x="26" y="54" fill="#ffffff" fontSize="12" fontWeight="700">CopAI GPS</text>
          <rect x="148" y="42" width="66" height="18" rx="9" fill="#10b981" fillOpacity="0.18" />
          <text x="181" y="54" textAnchor="middle" fill="#34d399" fontSize="8.5" fontWeight="700">En línea</text>

          {/* Tarjeta vehículo */}
          <rect x="22" y="68" width="194" height="72" rx="16" fill="#1e293b" stroke="#334155" />
          <text x="34" y="88" fill="#ffffff" fontSize="12" fontWeight="700">HILUX · MZC-987</text>
          <text x="34" y="103" fill="#94a3b8" fontSize="9">Estacionado · 0 km/h · 12.6V</text>
          {/* Botones Escudo y Bloqueo */}
          <rect x="34" y="112" width="80" height="20" rx="10" fill="#4f46e5" />
          <text x="74" y="125" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700">Escudo ON</text>
          <rect x="122" y="112" width="82" height="20" rx="10" fill="#dc2626" />
          <text x="163" y="125" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700">Bloquear</text>

          {/* Tarjeta interactiva "¿Fuiste tú?" */}
          <rect x="22" y="152" width="194" height="92" rx="16" fill="#172554" stroke="#3b82f6" strokeOpacity="0.6" />
          <text x="36" y="172" fill="#93c5fd" fontSize="8.5" fontWeight="700">MODO RESGUARDO ACTIVO</text>
          <text x="36" y="189" fill="#ffffff" fontSize="11.5" fontWeight="700">Vehículo encendido</text>
          <text x="36" y="203" fill="#cbd5e1" fontSize="9.5">¿Fuiste tú quien encendió?</text>
          <rect x="34" y="214" width="80" height="22" rx="10" fill="#10b981" />
          <text x="74" y="228.5" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700">Sí, fui yo</text>
          <rect x="122" y="214" width="82" height="22" rx="10" fill="#e11d48" />
          <text x="163" y="228.5" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700">No fui yo</text>

          {/* Barra inferior */}
          <rect x="78" y="274" width="82" height="4" rx="2" fill="#475569" />
        </g>
      </svg>
    </div>
  );
}
