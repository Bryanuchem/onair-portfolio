import { StrictMode, useEffect, useRef, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import {
  AudioLines,
  BriefcaseBusiness,
  Check,
  Download,
  GraduationCap,
  Headphones,
  ArrowUpRight,
  Mail,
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
import {
  faInstagram,
  faLinkedin,
  faTiktok,
} from "@fortawesome/free-brands-svg-icons";
import "./style.css";
import "./desktop.css";

function Sweep({ closing = false } = {}) {
  return (
    <svg
      aria-hidden="true"
      className="sweep"
      viewBox="0 0 400 140"
      preserveAspectRatio="none"
    >
      {closing ? (
        <>
          <path fill="#ffbf21" d="M0 81 C95 41 265 111 400 0V140H0Z" />
          <path fill="#441873" d="M0 122 Q180 80 400 48V140H0Z" />
          <path fill="#140c33" d="M0 116 C130 29 265 130 400 90V140H0Z" />
        </>
      ) : (
        <>
          <path fill="#542086" d="M0 100 Q165 160 400 25V140H0Z" />
          <path fill="#ffbf21" d="M0 103 Q200 165 400 0V140H0Z" />
          <path fill="#140c33" d="M0 104 C195 165 275 72 400 49V140H0Z" />
        </>
      )}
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
        const [width, height, , , path] = [faInstagram, faLinkedin, faTiktok][i]
          .icon;
        return compact && i !== 1 ? null : (
          <a key={label} href={url} target="_blank" rel="noopener noreferrer">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              fill="currentColor"
              aria-hidden="true"
            >
              <path d={String(path)} />
            </svg>
            {label}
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
        <AudioLines /> Inform • Engage • Entertain
      </div>
      <div className="intro desktop">
        <p>
          <AudioLines /> Sleek 101.9 FM
        </p>
        <h1>
          Faith <span>Okobia</span>
        </h1>
        <h3>Radio presenter & programme coordinator</h3>
        <div className="buttons">
          <a href="#audio">
            <Headphones /> Listen to samples
          </a>
          <a href={p.cv} download>
            <Download /> Download CV
          </a>
        </div>
      </div>
      <svg
        className="desktop arc"
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 30 Q600 170 1440 0V110H0Z" fill="#ffbf21" />
        <path d="M0 30 Q600 180 1440 35V110H0Z" fill="#faf9ff" />
      </svg>
      <h1 className="mobileTitle">
        Radio Presenter <strong>Portfolio</strong>
        <small>Professional | Creative | Impactful</small>
      </h1>
      <Sweep />
      <div className="byline">
        <div>
          <b>{p.name}</b>Radio Presenter | On-Air Personality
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
      initial={{ y: 4 }}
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
  const [seconds, setSeconds] = useState(0);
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
    w.on("ready", (duration) => {
      set("Play");
      setSeconds(Math.round(duration));
    });
    w.on("timeupdate", (time) =>
      setSeconds(Math.max(0, Math.ceil(w.getDuration() - time))),
    );
    w.on("finish", () => {
      w.seekTo(0);
      set("Play");
    });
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
    <div
      className="track"
      title={sample.src ? sample.category : "Recording coming soon"}
    >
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
        {sample.src
          ? status === "Unavailable"
            ? "Error"
            : status === "Preview"
              ? "…"
              : "0:" + String(seconds).padStart(2, "0")
          : "–:––"}
      </small>
    </div>
  );
}
function App() {
  return (
    <MotionConfig reducedMotion="user">
      <nav className="desktop">
        <a className="wordmark" href="#home">
          <AudioLines />
          Faith Okobia
        </a>
        <a href="#about">About</a>
        <a href="#audio">Audio</a>
        <a href="#programmes">Programmes</a>
        <a href="#digital">Media</a>
        <a href="#experience">Experience</a>
        <a className="contactButton" href="#contact">
          Get in touch <ArrowUpRight />
        </a>
      </nav>
      <main>
        <Cover />
        <Page n="01" id="about" title="About Me">
          <div className="bio">
            <div>
              <p>{p.bio}</p>
              <p>
                On Bad Medicine, I ask health professionals the questions
                listeners have about their daily lives.
              </p>
              <h3>My Key Interests</h3>
              <Checks list={interests} />
            </div>
            <img src={p.portrait} alt="" />
          </div>
          <div className="box">
            <BriefcaseBusiness />
            <div>
              <b>Experience Highlights</b>
              <strong>Sleek 101.9 FM</strong>
              <br />
              On air since June 2025
            </div>
          </div>
        </Page>
        <Page n="02" id="audio" title="Audio Samples">
          <p>Synthetic voice demos · 5 seconds each</p>
          {samples.map((s) => (
            <AudioRow key={s.title} sample={s} />
          ))}
          <a className="band" href="#programmes">
            <Headphones />
            <span>
              Studio recordings coming soon
              <br />
              Explore my programmes →
            </span>
          </a>
        </Page>
        <Page n="03" id="programmes" title="Programmes I’ve Worked On">
          {programmes.map((show, i) => (
            <article key={show.title}>
              <div aria-hidden="true" className={"logo logo" + i}>
                {
                  [
                    <>
                      THE<em>BAD</em>
                      <strong>MEDICINE</strong>SHOW
                    </>,
                    <>
                      Voice of
                      <br />
                      Clifford
                    </>,
                    <>
                      ON
                      <br />
                      AIR
                    </>,
                    <>
                      Sleek<em>FM NEWS</em>
                    </>,
                  ][i]
                }
              </div>
              <div>
                <h3>{show.title}</h3>
                {show.description}
              </div>
            </article>
          ))}
        </Page>
        <Page n="04" id="digital" title="Digital Media & Content Creation">
          <p>Beyond radio, I create digital content.</p>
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
        </Page>
        <Page n="05" id="experience" title="Professional Experience">
          {experience.slice(0, 2).map((e) => (
            <div key={e.role} className="job">
              <b>
                {e.role} · {e.place}
              </b>
              <ul>
                {e.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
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
              <b>Mass Communication</b>First Class, Clifford University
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
          <blockquote>
            I believe in the power
            <br />
            of media to inform, inspire
            <br />
            and bring people together.
          </blockquote>
        </Page>
        <footer id="contact">
          <h2>Let’s Connect!</h2>
          <div className="contactLinks">
            <Links />
            <a href={p.cv} download="Okobia Faith Wenearizia.pdf">
              <Download />
              Download CV
            </a>
          </div>
          <Sweep closing />
          <div className="motto">Inform • Engage • Entertain</div>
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
