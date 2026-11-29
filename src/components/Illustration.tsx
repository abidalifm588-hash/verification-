import type { StepDef, Theme } from "../theme";

function Face({ kind, theme }: { kind: StepDef["kind"]; theme: Theme }) {
  const anim =
    kind === "right" ? "anim-turn-right" :
    kind === "left" ? "anim-turn-left" :
    kind === "up" ? "anim-look-up" :
    kind === "down" ? "anim-look-down" : "";
  return (
    <div className="stage flex h-full w-full items-center justify-center">
      <div className={anim} style={{ transformStyle: "preserve-3d" }}>
        <svg viewBox="0 0 120 140" className="h-40 w-36">
          <rect x="48" y="104" width="24" height="26" rx="8" fill={theme.soft} stroke={theme.primary} strokeWidth="3" />
          <path d="M10 140 Q10 120 40 118 L80 118 Q110 120 110 140 Z" fill={theme.soft} stroke={theme.primary} strokeWidth="3" />
          <ellipse cx="60" cy="58" rx="40" ry="48" fill="#fff" stroke={theme.primary} strokeWidth="3.5" />
          <path d="M20 52 Q22 12 60 10 Q98 12 100 52 Q85 30 60 32 Q35 30 20 52Z" fill={theme.primary} opacity=".9" />
          <circle cx="44" cy="52" r="4.5" fill={theme.text} />
          <circle cx="76" cy="52" r="4.5" fill={theme.text} />
          <path d="M60 56 L56 68 L63 68" fill="none" stroke={theme.primary} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {kind === "smile" ? (
            <path className="anim-smile" d="M 38 70 Q 60 72 82 70" fill="none" stroke={theme.text} strokeWidth="4" strokeLinecap="round" />
          ) : (
            <path d="M 44 74 Q 60 82 76 74" fill="none" stroke={theme.text} strokeWidth="4" strokeLinecap="round" />
          )}
          {kind === "smile" && (
            <>
              <circle cx="32" cy="66" r="6" fill={theme.primary} opacity=".15" />
              <circle cx="88" cy="66" r="6" fill={theme.primary} opacity=".15" />
            </>
          )}
        </svg>
      </div>
    </div>
  );
}

function Doc({ kind, theme }: { kind: "nid" | "passport" | "etin"; theme: Theme }) {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="anim-doc">
        {kind === "nid" && (
          <svg viewBox="0 0 200 128" className="h-36 w-56 drop-shadow-lg">
            <rect x="2" y="2" width="196" height="124" rx="12" fill="#fff" stroke={theme.primary} strokeWidth="3" />
            <rect x="2" y="2" width="196" height="28" rx="12" fill={theme.primary} />
            <rect x="2" y="18" width="196" height="12" fill={theme.primary} />
            <text x="100" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">NATIONAL ID CARD</text>
            <rect x="14" y="42" width="52" height="64" rx="6" fill={theme.soft} stroke={theme.primary} strokeWidth="2" />
            <circle cx="40" cy="64" r="11" fill={theme.primary} opacity=".7" />
            <path d="M20 104 Q40 76 60 104Z" fill={theme.primary} opacity=".7" />
            {[44, 58, 72, 86].map((y, i) => (
              <rect key={y} x="78" y={y} width={[96, 80, 90, 60][i]} height="7" rx="3.5" fill={theme.border} />
            ))}
            <rect x="78" y="100" width="100" height="9" rx="4" fill={theme.primary} opacity=".35" />
          </svg>
        )}
        {kind === "passport" && (
          <svg viewBox="0 0 150 200" className="h-44 w-36 drop-shadow-lg">
            <rect x="4" y="4" width="142" height="192" rx="10" fill={theme.primaryDark} />
            <rect x="4" y="4" width="142" height="192" rx="10" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="2" />
            <circle cx="75" cy="76" r="30" fill="none" stroke="#fff" strokeWidth="3" />
            <ellipse cx="75" cy="76" rx="13" ry="30" fill="none" stroke="#fff" strokeWidth="2" />
            <line x1="45" y1="76" x2="105" y2="76" stroke="#fff" strokeWidth="2" />
            <text x="75" y="136" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff" letterSpacing="3">PASSPORT</text>
            <rect x="52" y="150" width="46" height="6" rx="3" fill="#fff" opacity=".5" />
            <rect x="62" y="164" width="26" height="6" rx="3" fill="#fff" opacity=".35" />
          </svg>
        )}
        {kind === "etin" && (
          <svg viewBox="0 0 160 200" className="h-44 w-36 drop-shadow-lg">
            <rect x="4" y="4" width="152" height="192" rx="8" fill="#fff" stroke={theme.primary} strokeWidth="3" />
            <circle cx="80" cy="36" r="16" fill={theme.soft} stroke={theme.primary} strokeWidth="2.5" />
            <path d="M72 36 L78 42 L90 28" fill="none" stroke={theme.primary} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x="80" y="72" textAnchor="middle" fontSize="13" fontWeight="700" fill={theme.text}>e-TIN CERTIFICATE</text>
            <rect x="24" y="86" width="112" height="8" rx="4" fill={theme.border} />
            <rect x="24" y="102" width="96" height="8" rx="4" fill={theme.border} />
            <rect x="24" y="118" width="104" height="8" rx="4" fill={theme.border} />
            <rect x="24" y="138" width="112" height="18" rx="4" fill={theme.soft} stroke={theme.primary} strokeWidth="1.5" />
            <text x="80" y="151" textAnchor="middle" fontSize="10" fontWeight="700" fill={theme.primary} letterSpacing="2">TIN: ••• ••• ••••</text>
            <circle cx="122" cy="172" r="12" fill="none" stroke={theme.primary} strokeWidth="2" strokeDasharray="3 3" />
          </svg>
        )}
      </div>
    </div>
  );
}

export default function Illustration({ step, theme }: { step: StepDef; theme: Theme }) {
  const isDoc = step.kind === "nid" || step.kind === "passport" || step.kind === "etin";
  return isDoc ? <Doc kind={step.kind as "nid" | "passport" | "etin"} theme={theme} /> : <Face kind={step.kind} theme={theme} />;
}
