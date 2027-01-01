import type React from "react";
import Image from "next/image";
import { PROFILE_IMAGE, SITE_NAME, SITE_ROLE } from "../lib/site-content";

function AccentLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a href={href} className={`editorial-link ${className}`}>
      {children}
    </a>
  );
}

export default function ProfileStory() {
  return (
    <section id="about" className="editorial-story">
      <div className="editorial-story__content">
        <p className="editorial-kicker">About me</p>
        <h1>{SITE_NAME}<span className="editorial-story__role">{SITE_ROLE}</span></h1>
        <div className="editorial-story__copy">
          <p>
            My name in Thai is{" "}
            <span lang="th" className="whitespace-nowrap">
              ธนโชติ พรมทอง
            </span>. Online, I go by tantaihaha4487 and tantaihaha.
            I study Data Science and Software Innovation (DSSI) at Ubon
            Ratchathani University. I build web tools with TypeScript and
            Next.js, and develop Fabric Minecraft mods.
          </p>
          <p>
            Most of my web projects start with a workflow I want to improve. You can find
            my public code on{" "}
            <AccentLink
              href="https://github.com/tantaihaha4487"
              className="accent-violet"
            >
              GitHub
            </AccentLink>{" "}
            and download my Minecraft mods on{" "}
            <AccentLink
              href="https://modrinth.com/user/tantaihaha4487"
              className="accent-emerald"
            >
              Modrinth
            </AccentLink>
            .
          </p>
          <p>
            I also work on Mashiro, an AI VTuber experiment where I get to play
            with character design and conversational AI.
          </p>
        </div>
        <Image
          src={PROFILE_IMAGE}
          alt="Thanachot Phomthong sitting on a white bench outside a school building"
          width={1920}
          height={1280}
          sizes="(max-width: 1023px) calc(100vw - 2rem), 48rem"
          className="editorial-story__portrait"
        />
      </div>
    </section>
  );
}
