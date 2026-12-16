import { StrictMode, useEffect, useRef, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import {
  AudioLines,
  BriefcaseBusiness,
  Check,
  Download,
  GraduationCap,
  Headphones,
  Instagram,
  Linkedin,
  Mail,
  Music2,
  Pause,
  Phone,
  Play,
  Settings,
  Trophy,
} from "lucide-react";
import { motion, MotionConfig } from "framer-motion";
import WaveSurfer from "wavesurfer.js";
import {
  profile as p,
  experience,
  skills,
  awards,
  interests,
  samples,
  programmes,
  media,
  videos,
  type Sample,
} from "./content";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/roboto-condensed/latin-400.css";
import "@fontsource/roboto-condensed/latin-700.css";
import "@fontsource/caveat/latin-400.css";
import "./style.css";

function Sweep() {
  return (
    <svg
      aria-hidden="true"
      className="sweep"
      viewBox="0 0 400 140"
      preserveAspectRatio="none"
    >
      <path fill="#542086" d="M0 100 Q165 160 400 25V140H0Z" />
      <path fill="#ffbf21" d="M0 103 Q200 165 400 0V140H0Z" />
      <path fill="#140c33" d="M0 104 C195 165 275 72 400 49V140H0Z" />
    </svg>
  );
}
function Links({ compact = false }) {
  return (
    <div className="links">
      <a href={"mailto:" + p.email}>
        <Mail />
        {p.email}
      </a>
      <a href={"tel:" + p.phone}>
        <Phone />
        {p.phone}
      </a>
      {p.socials.map(({ url, label }, i) => {
        const Icon = [Instagram, Linkedin, Music2][i];
        return compact && i !== 1 ? null : (
          <a key={label} href={url} target="_blank" rel="noopener noreferrer">
            <Icon />
            {url.slice(8)}
          </a>
        );
      })}
    </div>
  );
}
function Cover() {
  return (
    <header id="home" className="cover">
      <img
        fetchPriority="high"
        src={p.portrait}
        alt="Faith Okobia at a studio microphone wearing headphones"
      />
      <div className="motto">
        <AudioLines /> Inform ・ Engage ・ Entertain
      </div>
      <h1>
        Radio Presenter <strong>Portfolio</strong>
        <small>Professional | Creative | Impactful</small>
      </h1>
      <Sweep />
      <div className="byline">
        <div>
          <b>{p.name}</b>On-Air Personality
        </div>
        <Links compact />
      </div>
    </header>
  );
}
function Page({
  id,
  n,
  title,
  children,
}: {
  id: string;
  n: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <motion.section
      id={id}
      initial={{ y: 8 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
    >
      <h2>
        <span>{n}</span>
        {title}
      </h2>
      {children}
    </motion.section>
  );
}
function Checks({ list }: { list: string[] }) {
  return (
    <ul>
      {list.map((item) => (
        <li key={item}>
          <Check />
          {item}
        </li>
      ))}
    </ul>
  );
}
function AudioRow({ sample }: { sample: Sample }) {
  const ref = useRef<HTMLDivElement>(null);
  const wave = useRef<WaveSurfer | null>(null);
  const [status, set] = useState("Preview");
  useEffect(() => {
    if (!ref.current || !sample.src) return;
    const w = WaveSurfer.create({
      container: ref.current,
      url: sample.src,
      height: 30,
      barWidth: 2,
      waveColor: "#241248",
      progressColor: "#bf7500",
    });
    wave.current = w;
    const pause = () => w.pause();
    w.on("ready", () => set("Play"));
    w.on("play", () => set("Pause"));
    w.on("pause", () => set("Play"));
    w.on("error", () => set("Unavailable"));
    document.addEventListener("pause-tracks", pause);
    return () => {
      document.removeEventListener("pause-tracks", pause);
      w.destroy();
      wave.current = null;
    };
  }, [sample.src]);
  const Icon = status === "Pause" ? Pause : Play;
  return (
    <div className="track">
      <button
        disabled={!["Play", "Pause"].includes(status)}
        aria-label={status + " " + sample.title}
        onClick={() => {
          if (status === "Play")
            document.dispatchEvent(new Event("pause-tracks"));
          void wave.current?.playPause().catch(() => set("Unavailable"));
        }}
      >
        <Icon fill="currentColor" />
      </button>
      <div className="min-w-0 grow">
        <b>{sample.title}</b>
        {sample.src ? (
          <div ref={ref} />
        ) : (
          <div className="bars" aria-hidden="true">
            {Array.from({ length: 62 }, (_, i) => (
              <i
                key={i}
                style={{
                  height:
                    10 +
                    Math.abs(
                      Math.sin(i * 43 + sample.title.length) *
                        Math.cos(i * 0.19),
                    ) *
                      85 +
                    "%",
                }}
              />
            ))}
          </div>
        )}
      </div>
      <small>
        {sample.src ? (status === "Preview" ? "Loading" : status) : "–:––"}
      </small>
    </div>
  );
}
function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <Cover />
        <Page n="01" id="about" title="About Me">
          <div className="bio">
            <div>
              <p>{p.bio}</p>
              <p>
                I also write news, record public service announcements and help
                keep the station on air when schedules change.
              </p>
              <h3>My Key Interests</h3>
              <Checks list={interests} />
            </div>
            <img src={p.portrait} alt="" />
          </div>
          <div className="box">
            <BriefcaseBusiness />
            <div>
              <b>Experience Highlights</b>On air at Sleek 101.9 FM since June
              2025
            </div>
          </div>
        </Page>
        <Page n="02" id="audio" title="Audio Samples">
          <p>
            <b>Listen to some of my work</b> Recordings coming soon.
          </p>
          {samples.map((s) => (
            <AudioRow key={s.title} sample={s} />
          ))}
          <a className="band" href="#programmes">
            <Headphones />
            Explore my programmes ↓
          </a>
        </Page>
        <Page n="03" id="programmes" title="Programmes I’ve Worked On">
          {programmes.map((show, i) => (
            <article key={show.title}>
              <div aria-hidden="true" className={"logo logo" + i}>
                {i === 0 ? (
                  <>
                    THE{" "}
                    <em>
                      BAD
                      <br />
                      MEDICINE
                    </em>{" "}
                    SHOW
                  </>
                ) : (
                  <>
                    Voice of
                    <br />
                    Clifford
                  </>
                )}
              </div>
              <div>
                <h3>{show.title}</h3>
                {show.description}
              </div>
            </article>
          ))}
        </Page>
        <Page n="04" id="digital" title="Digital Media & Content Creation">
          <p>
            Beyond radio, I write, edit and produce content for digital
            audiences.
          </p>
          <div className="tiles">
            {media.map((label, i) => (
              <figure key={label}>
                <img
                  loading="lazy"
                  src={
                    [
                      p.portrait,
                      "/media/desk.webp",
                      "/media/social.webp",
                      "/media/script.webp",
                    ][i]
                  }
                  alt=""
                />
                {i === 0 && <Play aria-hidden="true" fill="white" />}
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
          {videos.map((v) => (
            <iframe
              key={v.youtubeId}
              title={v.title}
              loading="lazy"
              allowFullScreen
              src={
                "https://www.youtube-nocookie.com/embed/" +
                encodeURIComponent(v.youtubeId)
              }
            />
          ))}
          {!videos.length && (
            <small>Sample previews · Full work coming soon</small>
          )}
        </Page>
        <Page n="05" id="experience" title="Professional Experience">
          {experience.map((e) => (
            <div className="job" key={e.role}>
              <b>
                {e.role} · {e.place}
              </b>
              <small>{e.date}</small>
              <p>{e.details[0]}</p>
            </div>
          ))}
          <div className="skills">
            <h3>
              <Settings /> Skills
            </h3>
            <Checks list={skills} />
          </div>
        </Page>
        <Page n="06" id="education" title="Education & Achievements">
          <div className="box">
            <GraduationCap />
            <div>
              <h3>Education</h3>
              <b>Bachelor’s Degree in Mass Communication</b>First Class Honours,
              Clifford University
              <br />
              2021 – 2025
            </div>
          </div>
          <div className="box">
            <Trophy color="#ca8100" />
            <div>
              <h3>Achievements</h3>
              <Checks list={awards} />
            </div>
          </div>
          <a
            className="band"
            href={p.cv}
            download="Okobia Faith Wenearizia.pdf"
          >
            <Download />
            Download my CV
          </a>
        </Page>
        <footer id="contact">
          <h2>Let’s Connect!</h2>
          <Links />
          <Sweep />
          <div className="motto">Inform ・ Engage ・ Entertain</div>
        </footer>
      </main>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
