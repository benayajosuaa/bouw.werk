"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/config/site";

const topics = [
  "Architecture",
  "Interior Design",
  "Landscape",
  "Project Development",
  "Lainnya",
];
type Fields = { name: string; topic: string; message: string };

export default function Contact({
  development = false,
}: {
  development?: boolean;
}) {
  const id = development ? "kontak-pd" : "kontak";
  const [fields, setFields] = useState<Fields>({
    name: "",
    topic: development ? "Project Development" : "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const form = useRef<HTMLFormElement>(null);
  const number = site.demo ? site.demoWhatsapp : site.phone;
  useEffect(() => {
    function prefill(e: Event) {
      if (!development)
        setFields((prev) => ({
          ...prev,
          topic: "Lainnya",
          message: prev.message.trim()
            ? prev.message
            : (e as CustomEvent<string>).detail,
        }));
    }
    function focusName(e: MouseEvent) {
      if ((e.target as Element).closest("a")?.getAttribute("href") === "#" + id)
        requestAnimationFrame(() => {
          form.current?.querySelector("input")?.focus({ preventScroll: true });
        });
    }
    document.addEventListener("visual-contact", prefill);
    document.addEventListener("click", focusName);
    return () => {
      document.removeEventListener("visual-contact", prefill);
      document.removeEventListener("click", focusName);
    };
  }, [development, id]);
  function field(key: keyof Fields) {
    return {
      id: id + "-" + key,
      name: key,
      value: fields[key],
      required: true,
      "aria-invalid": !!errors[key],
      "aria-describedby": errors[key] ? id + "-" + key + "-error" : undefined,
      onChange: (
        e: React.ChangeEvent<
          HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >,
      ) => {
        setFields((prev) => ({ ...prev, [key]: e.target.value }));
        setErrors((prev) => ({ ...prev, [key]: undefined }));
      },
    };
  }
  function error(key: keyof Fields) {
    return (
      errors[key] && (
        <small role="alert" id={id + "-" + key + "-error"}>
          {errors[key]}
        </small>
      )
    );
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    const topic = development ? "Project Development" : fields.topic;
    const invalid: Partial<Fields> = {};
    if (!fields.name.trim()) invalid.name = "Masukkan nama Anda.";
    if (!topics.includes(topic)) invalid.topic = "Pilih topik diskusi.";
    if (!fields.message.trim()) invalid.message = "Tuliskan pesan Anda.";
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    if (first) {
      (form.current?.elements.namedItem(first) as HTMLElement)?.focus();
      return;
    }
    if (number) {
      const text = `Halo, perkenalkan saya ${fields.name.trim()} tertarik ingin mendiskusikan terkait ${topic}.\n${fields.message.trim()}`;
      window.open(
        "https://wa.me/" + number + "?text=" + encodeURIComponent(text),
        "_blank",
        "noopener,noreferrer",
      );
    }
  }
  return (
    <section id={id} className="contact">
      <div className="wrap section inquiry">
        <div>
          <h2>
            Mari Bicarakan
            <br />
            Rencana Anda.
          </h2>
          <p>
            Ceritakan lokasi, kebutuhan ruang, dan gambaran proyek yang ingin
            Anda wujudkan.
          </p>
        </div>
        <form ref={form} onSubmit={submit} noValidate>
          <label htmlFor={id + "-name"}>Nama</label>
          <input {...field("name")} autoComplete="name" />
          {error("name")}
          <label htmlFor={id + "-topic"}>Ingin Diskusi di Bagian</label>
          <select {...field("topic")} disabled={development}>
            <option value="">Pilih topik diskusi</option>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {error("topic")}
          <label htmlFor={id + "-message"}>Pesan</label>
          <textarea
            {...field("message")}
            rows={4}
            placeholder="Ceritakan kebutuhan atau rencana proyek Anda."
          />
          {error("message")}
          <button className="outline" disabled={!number}>
            Lanjut ke WhatsApp ↗
          </button>
          {!number && <p>Kontak WhatsApp belum tersedia.</p>}
        </form>
      </div>
    </section>
  );
}
