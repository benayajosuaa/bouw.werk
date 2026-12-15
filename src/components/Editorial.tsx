import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { site } from "@/config/site";

export function Label({ children }: { children: React.ReactNode }) {
  return <div className="label">[ {children} ]</div>;
}
export function Photo({
  item,
  hero = false,
}: {
  item: { file: string; text: string };
  hero?: boolean;
}) {
  return (
    <Image
      src={item.file}
      alt={item.text}
      width={560}
      height={560}
      preload={hero}
      sizes="(max-width: 680px) calc(100vw - 40px), (max-width: 1280px) 44vw, 560px"
      className="photo"
    />
  );
}
export function Consult({
  children,
  topic,
  className = "",
}: {
  children: React.ReactNode;
  topic?: string;
  className?: string;
}) {
  const message = topic
    ? "Halo, saya ingin berkonsultasi mengenai " +
      topic.toLowerCase() +
      " untuk hunian saya di [lokasi]."
    : site.message;
  const label = (
    <>
      {children}
      <ArrowUpRight size={17} />
    </>
  );
  return site.phone ? (
    <a
      className={className}
      href={
        "https://wa.me/" + site.phone + "?text=" + encodeURIComponent(message)
      }
    >
      {label}
    </a>
  ) : (
    <button className={className} data-message={message}>
      {label}
    </button>
  );
}
export function Accordion({
  items,
  service = false,
}: {
  items: string[][];
  service?: boolean;
}) {
  return (
    <div className={service ? "accordion services" : "accordion"}>
      {items.map(([title, text], i) => (
        <details key={title}>
          <summary>
            <span className="label">0{i + 1}</span>
            <span>{title}</span>
            <Plus size={22} />
          </summary>
          <div className="answer">
            <p>{text}</p>
            {service && (
              <Consult className="text-link" topic={title}>
                Konsultasi via WhatsApp
              </Consult>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
