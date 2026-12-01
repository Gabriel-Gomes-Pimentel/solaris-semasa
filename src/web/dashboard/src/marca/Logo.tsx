/**
 * A logo do Solaris em vetor, redesenhada das quatro peças do arquivo do grupo (copa, folha, colina e sol). Cada peça é
 * um elemento, para a logo poder se formar na tela (ver `logo.css`). Com `formar`, as peças chegam uma a uma e o sol
 * nasce; com `repetir`, ela se forma e se desfaz sem parar, enquanto algo carrega.
 */
import { useId } from "react";
import "./logo.css";

export const PECAS = {
  copa: "M376 1228C290 1120 240 990 241 860C243 700 305 570 428 450C540 342 720 252 860 200C885 190 915 180 950 192C1080 252 1200 346 1296 458C1190 440 1050 455 912 500C770 548 590 665 472 800C400 882 342 960 342 1075C342 1135 358 1190 376 1228Z",
  folha: "M1342 710C1362 790 1362 880 1344 960C1316 1085 1230 1205 1106 1300C1010 1372 890 1407 776 1408C700 1406 625 1385 608 1366C600 1356 600 1346 601 1335C615 1225 690 1122 788 1050C860 997 940 968 1040 938C1180 898 1285 845 1342 710Z",
  colina: "M548 1342C455 1285 400 1195 400 1105C400 965 525 852 672 850C765 850 840 885 898 932C800 972 718 1032 660 1100C600 1172 555 1262 548 1342Z",
  sol: { cx: 1057, cy: 693, r: 168 },
} as const;

export const CAIXA = "236 178 1130 1236";

interface Props {
  className?: string;
  formar?: boolean;
  repetir?: boolean;
  /** Texto para leitor de tela; sem ele a logo é só enfeite. */
  titulo?: string;
}

export function Logo({ className = "", formar = false, repetir = false, titulo }: Props) {
  const id = useId();
  const classes = ["logo", formar ? "logo-formar" : "", repetir ? "logo-repetir" : "", className].filter(Boolean).join(" ");
  return (
    <svg className={classes} viewBox={CAIXA} role={titulo ? "img" : undefined} aria-label={titulo} aria-hidden={titulo ? undefined : true} focusable="false">
      <defs>
        <linearGradient id={`${id}copa`} x1="0.8" y1="0" x2="0.1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--logo-copa-1, #0d7440)" }} />
          <stop offset="1" style={{ stopColor: "var(--logo-copa-2, #07422a)" }} />
        </linearGradient>
        <linearGradient id={`${id}sol`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f79b26" />
          <stop offset="1" stopColor="#ffc957" />
        </linearGradient>
      </defs>
      <path className="logo-copa" d={PECAS.copa} fill={`url(#${id}copa)`} />
      <path className="logo-folha" d={PECAS.folha} style={{ fill: "var(--logo-folha, #0f6f44)" }} />
      <path className="logo-colina" d={PECAS.colina} style={{ fill: "var(--logo-colina, #27925a)" }} />
      <circle className="logo-sol" {...PECAS.sol} fill={`url(#${id}sol)`} />
    </svg>
  );
}
