import Link from "next/link";
import { site, studioStats } from "@/config/site";

const services = [
  {
    name: "Arsitektur",
    path: "M4 22 24 7l20 15 M9 19v22h30V19 M16 41V27h11v14 M31 25h5v7h-5z",
    text: "Merancang bentuk bangunan dan hubungan antarruang berdasarkan kondisi tapak serta kebutuhan penghuni.",
  },
  {
    name: "Interior Design",
    path: "M5 6v36h39 M11 31V20h5v8h12v9H12v-6z M14 37v4m12-4v4 M36 39V18m-5 0 3-9h5l3 9z M32 40h9",
    text: "Menata ruang, material, pencahayaan, dan furnitur untuk mendukung aktivitas sehari-hari.",
  },
  {
    name: "Landscape",
    path: "M15 32V19m0 5-5-4m5 1 4-5 M9 25c-10-2-5-13 1-13 0-9 13-10 15 0 8 2 7 13-2 14 M4 35c12-7 24 3 40-6 M4 40c15-5 22 5 40-5",
    text: "Merancang taman dan ruang luar agar terhubung dengan bangunan dan lingkungan sekitarnya.",
  },
  {
    name: "Project Development",
    path: "m4 22 22-12 18 9-22 13z M4 28l18 10 22-13 M4 34l18 10 22-13 M14 17l18 9m-10-5 10-6 M35 13V4l7 2-7 3",
    text: "Mengembangkan gagasan properti dengan mempertimbangkan potensi lokasi, kelayakan, konsep kawasan, dan perencanaan finansial sejak awal.",
  },
];
export default function Services() {
  const stats = [
    { label: "Proyek terselesaikan", value: studioStats.projects, unit: "+" },
    { label: "Pengalaman kerja", value: studioStats.years, unit: " tahun" },
  ].filter(({ value }) => site.demo || value !== null);
  return (
    <>
      <section id="layanan" className="wrap section ruled offerings">
        <h2>Yang kami kerjakan</h2>
        <div className="offer-grid">
          {services.map(({ name, path, text }, i) => (
            <article key={name}>
              <svg
                viewBox="0 0 48 48"
                width="48"
                height="48"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.45"
                aria-hidden="true"
              >
                <path d={path} />
              </svg>
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
                {i === 3 && (
                  <>
                    <p>
                      Apa yang bisa dikembangkan di lahan ini, untuk siapa, dan
                      bagaimana tahapannya?
                    </p>
                    <Link className="text-link" href="/project-development">
                      Pelajari Project Development ↗
                    </Link>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      {stats.length > 0 && (
        <section className="wrap studio-stats" aria-label="Statistik studio">
          {stats.map(({ label, value, unit }) => (
            <div key={label}>
              <strong>
                {value === null ? "NaN" : value.toLocaleString("id-ID") + unit}
              </strong>
              <span className="label">{label}</span>
            </div>
          ))}
        </section>
      )}
    </>
  );
}
