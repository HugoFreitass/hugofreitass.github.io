import Image from "next/image";
import type { ProjectVisual as ProjectVisualType } from "@/data/projects";

type ProjectVisualProps = {
  type: ProjectVisualType;
  title: string;
};

function DocumentationVisual() {
  return (
    <div className="visual-doc" aria-hidden="true">
      <div className="visual-doc__sidebar">
        <span className="visual-doc__brand" />
        <span className="is-active" />
        <span />
        <span />
        <span />
      </div>
      <div className="visual-doc__editor">
        <div className="visual-doc__tabs">
          <i />
          <span>README.md</span>
          <b>×</b>
        </div>
        <div className="visual-doc__body">
          <div className="doc-tree">
            <span>▾ src</span>
            <span>└ components</span>
            <span>└ app</span>
            <span>◇ README</span>
          </div>
          <div className="doc-lines">
            <strong>Documentação que evolui</strong>
            <span className="line line--wide" />
            <span className="line" />
            <span className="line line--medium" />
            <div className="doc-callout">
              <i />
              <span>3 sugestões encontradas</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MicromouseVisual() {
  return (
    <div className="visual-mouse" aria-hidden="true">
      <div className="mouse-toolbar">
        <span>MAZE / 08 × 08</span>
        <i>CONNECTED</i>
      </div>
      <svg viewBox="0 0 440 250" fill="none">
        <g className="mini-maze">
          <path d="M20 20H420V230H20V20Z" />
          <path d="M70 20V75H120V130H70V180H170V230" />
          <path d="M170 20V75H220V130H170" />
          <path d="M270 20V75H320V130H270V180H220V230" />
          <path d="M370 20V75H420M320 130H420M320 180H370V230" />
        </g>
        <path className="mini-route" d="M45 47H95V103H145V153H195V103H245V153H295V207H345" />
        <circle className="mini-start" cx="45" cy="47" r="6" />
        <g className="mini-mouse" transform="translate(333 195)">
          <rect x="0" y="0" width="24" height="24" rx="5" />
          <circle cx="7" cy="8" r="2" />
          <circle cx="17" cy="8" r="2" />
        </g>
      </svg>
      <div className="mouse-readout">
        <span><b>127</b> células</span>
        <span><b>FF</b> algoritmo</span>
      </div>
    </div>
  );
}

function BirdsVisual() {
  return (
    <div className="visual-birds" aria-hidden="true">
      <div className="birds-preview">
        <svg viewBox="0 0 220 190" fill="none">
          <path className="bird-shape" d="M37 126c29-5 42-30 57-50 13-18 28-26 48-15 13 7 19 22 33 27 7 3 17 3 21 11-15-2-29 1-40 12-14 15-29 30-51 34-27 5-49-3-68-19Z" />
          <path className="bird-wing" d="M92 85c-3 24 2 40 21 53 1-22 12-34 28-48-18-8-32-10-49-5Z" />
          <circle cx="157" cy="79" r="4" />
          <path d="m176 89 26 8-25 5" className="bird-beak" />
        </svg>
        <span className="scan-line" />
        <i className="scan-corner scan-corner--one" />
        <i className="scan-corner scan-corner--two" />
        <i className="scan-corner scan-corner--three" />
        <i className="scan-corner scan-corner--four" />
      </div>
      <div className="birds-model">
        <div className="model-head">
          <span>CLASSIFIER</span>
          <span>RESNET / STUDY</span>
        </div>
        <div className="model-bars">
          <span style={{ "--bar": "88%" } as React.CSSProperties}>classe_a <i /></span>
          <span style={{ "--bar": "54%" } as React.CSSProperties}>classe_b <i /></span>
          <span style={{ "--bar": "31%" } as React.CSSProperties}>classe_c <i /></span>
        </div>
        <div className="model-layers">
          {[5, 7, 9, 6].map((count, groupIndex) => (
            <div key={groupIndex}>
              {Array.from({ length: count }, (_, index) => <i key={index} />)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TelemetryVisual() {
  return (
    <div className="visual-telemetry" aria-hidden="true">
      <div className="telemetry-head">
        <span>TELEMETRY STREAM</span>
        <i><b /> LIVE</i>
      </div>
      <div className="telemetry-body">
        <div className="telemetry-metric">
          <span>SINAL</span>
          <strong>— dBm</strong>
          <small>Aguardando dados</small>
        </div>
        <div className="telemetry-chart">
          <span className="chart-grid" />
          <svg viewBox="0 0 420 130" preserveAspectRatio="none">
            <path className="chart-area" d="M0 106C32 104 35 45 71 51s32 41 70 31 37-63 72-54 23 83 67 70 41-77 76-67 26 61 64 36v63H0Z" />
            <path className="chart-line" d="M0 106C32 104 35 45 71 51s32 41 70 31 37-63 72-54 23 83 67 70 41-77 76-67 26 61 64 36" />
          </svg>
        </div>
        <div className="telemetry-stats">
          <span><i>LATÊNCIA</i><b>— ms</b></span>
          <span><i>PACOTES</i><b>0</b></span>
          <span><i>ESTADO</i><b>CONCEITO</b></span>
        </div>
      </div>
    </div>
  );
}

function CrianexVisual() {
  return (
    <div className="visual-crianex" aria-hidden="true">
      <Image
        src="/images/crianex-home.png"
        alt=""
        width={1902}
        height={959}
        sizes="(max-width: 58rem) 100vw, 58vw"
      />
    </div>
  );
}

export function ProjectVisual({ type, title }: ProjectVisualProps) {
  return (
    <div className={`project-visual project-visual--${type}`} role="img" aria-label={`Representação visual do projeto ${title}`}>
      {type === "documentation" ? <DocumentationVisual /> : null}
      {type === "micromouse" ? <MicromouseVisual /> : null}
      {type === "birds" ? <BirdsVisual /> : null}
      {type === "telemetry" ? <TelemetryVisual /> : null}
      {type === "crianex" ? <CrianexVisual /> : null}
    </div>
  );
}
