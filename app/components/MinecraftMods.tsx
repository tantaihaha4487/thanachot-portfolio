import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { minecraftMods } from "../lib/site-content";

export default function MinecraftMods() {
  return (
    <section
      id="mods"
      className="editorial-work editorial-work--mods"
      aria-labelledby="minecraft-mods-heading"
    >
      <div className="editorial-section-heading">
        <p className="editorial-kicker">Fabric and server tools</p>
        <h2 id="minecraft-mods-heading">Minecraft Mods</h2>
        <p>
          Small mods and utilities for players and multiplayer servers.
        </p>
      </div>

      <div className="editorial-mod-grid">
        {minecraftMods.map((mod) => (
          <article key={mod.id} id={mod.id} className="editorial-mod-card">
            <div className="editorial-mod-card__identity">
              <div className="editorial-mod-card__heading">
                <h3>{mod.title}</h3>
                <p className="editorial-mod-card__category">{mod.category}</p>
              </div>
              <Image
                className="editorial-mod-card__icon"
                src={mod.image.src}
                alt={mod.image.alt}
                width={mod.image.width}
                height={mod.image.height}
                sizes="(min-width: 1024px) 44px, 40px"
              />
            </div>
            <p>{mod.summary}</p>
            <div className="editorial-work-card__links">
              {mod.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label} <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
