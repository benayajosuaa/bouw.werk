"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const materials = [
  [
    "Sketsa kasar",
    "Sketsa membantu menunjukkan ide bentuk yang ingin Anda kembangkan.",
  ],
  [
    "Denah 2D",
    "Denah menunjukkan susunan ruang dan hubungan antarbagian bangunan.",
  ],
  [
    "Model SketchUp",
    "Model menunjukkan bentuk tiga dimensi yang sudah tersedia.",
  ],
];
const routes = [
  {
    name: "Visualisasi desain yang sudah ada",
    steps: [
      [
        "Tinjau materi",
        "Periksa desain dan bagian yang ingin diperlihatkan kepada calon klien.",
      ],
      [
        "Tentukan tampilan",
        "Pilih sudut pandang, suasana, pencahayaan, dan referensi material.",
      ],
      [
        "Visualisasi dengan AI",
        "Rancangan yang tersedia diterjemahkan menjadi visual presentasi.",
      ],
      [
        "Hasil visual",
        "Gunakan hasil rendering untuk mempresentasikan desain Anda.",
      ],
    ],
  },
  {
    name: "Pengembangan desain",
    steps: [
      [
        "Diskusi dan penawaran",
        "Bahas kebutuhan, ruang lingkup, serta penawaran desain sebelum masuk ke eksplorasi.",
      ],
      [
        "Eksplorasi konsep",
        "Kembangkan alternatif berdasarkan sketsa, denah, atau model awal.",
      ],
      [
        "Visualisasi",
        "Tampilkan konsep terpilih untuk membahas bentuk, ruang, dan suasana.",
      ],
      [
        "Tinjauan dan revisi",
        "Tinjau konsep bersama dan kembali ke eksplorasi bila ada penyesuaian.",
      ],
      [
        "Presentasi akhir",
        "Tampilkan hasil visual sesuai ruang lingkup yang disepakati.",
      ],
    ],
  },
];
export default function VisualRoadmap() {
  const [material, setMaterial] = useState(0);
  const [route, setRoute] = useState(0);
  const [step, setStep] = useState(0);
  const { steps, name } = routes[route];
  function switchRoute(i: number) {
    setRoute(i);
    setStep(0);
  }
  function detail() {
    return (
      <div className="step-detail" aria-live="polite">
        <span className="label">
          Tahap {step + 1} / {steps.length}
        </span>
        <h3>{steps[step][0]}</h3>
        <p>{steps[step][1]}</p>
        <div className="step-controls">
          <button
            disabled={step === 0}
            aria-label="Langkah sebelumnya"
            onClick={() => setStep(step - 1)}
          >
            <ArrowLeft />
          </button>
          <button
            disabled={step === steps.length - 1}
            aria-label="Langkah berikutnya"
            onClick={() => setStep(step + 1)}
          >
            <ArrowRight />
          </button>
        </div>
        {route === 1 && step === 3 && (
          <button className="road-link" onClick={() => setStep(1)}>
            Kembali ke eksplorasi ↩
          </button>
        )}
        {step === steps.length - 1 && (
          <>
            <a
              className="road-link"
              href="#kontak"
              onClick={() =>
                document.dispatchEvent(
                  new CustomEvent("visual-contact", {
                    detail: `Saya ingin mendiskusikan layanan 3D Visual dengan AI. Materi awal saya: ${materials[material][0]}. Jalur: ${name}.`,
                  }),
                )
              }
            >
              Diskusikan visualisasi 3D ↗
            </a>
            {route === 0 && (
              <button className="road-link" onClick={() => switchRoute(1)}>
                Lanjut ke pengembangan desain →
              </button>
            )}
          </>
        )}
      </div>
    );
  }
  return (
    <section className="roadmap">
      <div className="wrap section">
        <h2>3D Visual dengan AI</h2>
        <p className="road-intro">
          Punya sketsa, denah 2D, atau model SketchUp yang ingin
          dipresentasikan? Pilih alur yang sesuai dengan tahap desain Anda dan
          lihat bagaimana materi awal dapat dikembangkan menjadi visual
          presentasi.
        </p>
        <div className="road-inputs">
          <div>
            <h3>Materi yang tersedia</h3>
            <div className="road-options">
              {materials.map(([m], i) => (
                <button
                  key={m}
                  aria-pressed={material === i}
                  onClick={() => setMaterial(i)}
                >
                  {m}
                </button>
              ))}
            </div>
            <p aria-live="polite">{materials[material][1]}</p>
          </div>
          <div>
            <h3>Apakah desain Anda sudah siap divisualisasikan?</h3>
            <div className="road-options">
              {routes.map((r, i) => (
                <button
                  key={r.name}
                  aria-pressed={i === route}
                  onClick={() => switchRoute(i)}
                >
                  {r.name}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="process">
          <ol>
            {steps.map(([title], i) => (
              <li key={title} style={{ gridRow: i * 2 + 1 }}>
                <button
                  aria-current={i === step ? "step" : undefined}
                  onClick={() => setStep(i)}
                >
                  <span className="node" />
                  {title}
                </button>
              </li>
            ))}
          </ol>
          <div
            className="process-panel"
            style={{ "--detail-row": step * 2 + 2 } as React.CSSProperties}
          >
            {detail()}
          </div>
        </div>
      </div>
    </section>
  );
}
