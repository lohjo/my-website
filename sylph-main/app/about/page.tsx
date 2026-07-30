import Link from "@/components/link";
import * as FadeIn from "@/components/motion/staggers/fade";
import { Timeline } from "@/components/timeline";
import { OpenGraph } from "@/lib/og";

export function generateMetadata() {
  const title = "About";
  const image = `${process.env.NEXT_PUBLIC_SITE_URL}api/og?title=${encodeURIComponent(title)}`;

  return {
    ...OpenGraph,
    title,
    openGraph: {
      title,
      images: [image],
    },
    twitter: {
      images: [image],
    },
  };
}

const history = [
  {
    year: "2024",
    title: "Ngee Ann Polytechnic — Engineering Science",
    meta: "NP",
    detail:
      "Why Engineering Science? Forty people, two classes, goated lecturers. I walked in wanting to make friends and found out half the cohort wanted the same thing. It took one hello.",
  },
  {
    year: "2024",
    title: "First repository — an integral calculator, unfinished",
    meta: "May",
    detail: "Description, unedited: 'beginner programmer; want to make a working integral calculator.' Still unfinished. Still pushed to this year.",
  },
  {
    year: "2025",
    title: "Youth Expedition Project — Ben Tre, Vietnam",
    meta: "YEP",
    detail: "First time abroad in ten years. Facilitated nightly reflection, badly at first. Learned that things are rarely as they appear outwardly.",
  },
  {
    year: "2025",
    title: "Makerspace facilitator — Makers Guild × VIVITA",
    meta: "Kampung Eunos",
    detail: "Gachapon machines, RC cars, terrariums, clay jewellery. Learned to stop solving other people's problems for them.",
  },
  {
    year: "2025",
    title: "Mission X, KampungKakis, TOUCH Young Arrows",
    meta: "Volunteering",
    detail: "A social hackathon, 18 hours teaching digital literacy to isolated seniors, and Saturday mathematics with children from lower-income families.",
  },
  {
    year: "2025",
    title: "National Robotics Competition — first place",
    meta: "NRC",
    detail:
      "Three ES students and one aerospace student, cobbled together after a school-wide email. We thought we had lost, went home early, and missed the prize ceremony.",
  },
  {
    year: "2025",
    title: "STEAMunity → Create4Good finalist",
    meta: "SUTD",
    detail: "Retractable tactile paving. Junior Design Innovator (Advanced), then a S$50k innovation fund shortlist. We did not get the money.",
  },
  {
    year: "2025",
    title: "Secretary — NP Leo Club",
    meta: "AY25/26",
    detail: "700+ Leos, 50+ school-approved event proposals, monthly minutes to Lions International Singapore, and a lot of 5.45am Saturdays.",
  },
  {
    year: "2025",
    title: "HackIt! — NeuPoster",
    meta: "Aug",
    detail: "AI-generated classroom posters pushed to an ESP32 OLED. First full-stack build. The hardware half never quite landed.",
  },
  {
    year: "2026",
    title: "Hackomania 2026 → Gemini Live Agent Challenge",
    meta: "Feb–Mar",
    detail:
      "SENTINEL, built in 24 hours and then extended: multimodal detection on Cloud Run, Telegram bot, SEA-LION GUARD for the languages Singapore actually speaks.",
  },
  {
    year: "2026",
    title: "SAIL — Indonesia and Vietnam",
    meta: "Immersion",
    detail:
      "Two weeks back to back. One session until 4am. Learned that the brief is a conversation, and that listening is the hard part, not the engineering.",
  },
  {
    year: "2026",
    title: "Lifeline / Quickly-Draw!",
    meta: "Hardware",
    detail: "A sub-S$10, fully 3D-printable blood sampler for disaster and low-resource settings. Released under CC-BY-4.0.",
  },
  {
    year: "2026",
    title: "ProjID3 — CO₂ adsorption research",
    meta: "Apr →",
    detail:
      "Packed-bed breakthrough with polymer sorbents, supervised by Prof. Erik Birgersson (NUS) and Dr. Prapatsorn Borisut (SUTD). Scope revised in April; three validation gates before any headline result.",
  },
  {
    year: "2026",
    title: "Access Fellowship Programme",
    meta: "AFP",
    detail:
      "Mentors from Schneider Electric, Constellar and LinkedIn, and a three-month team project on school energy management. Where I decided to create luck through volume.",
  },
  {
    year: "2026",
    title: "SOAR, MathScribe, Agnes",
    meta: "May–Jun",
    detail:
      "A voice-directed surgical co-pilot, a handwriting-to-LaTeX pipeline, and a digital employee for heartland merchants. Three hackathon-shaped months.",
  },
  {
    year: "2026",
    title: "Anthropic Partner Network application",
    meta: "Jul",
    detail: "Applied on behalf of the school. No local rep to call, ten people to recruit, sent the email anyway.",
  },
];

export default function Page() {
  return (
    <FadeIn.Container>
      <FadeIn.Item>
        <header className="flex flex-col gap-1">
          <h1 className="font-serif">About</h1>
          <p className="!mt-2 max-w-[54ch] text-muted">
            Loh John Ray. Year 3 Engineering Science at Ngee Ann Polytechnic, working somewhere between deep-tech research and human-centred engineering.
          </p>
        </header>
      </FadeIn.Item>

      <FadeIn.Item>
        <section className="!mt-10">
          <p>
            Who I am today is an amorphous plurality of beliefs, traits and values that is constantly updating. I think these experiences inculcated my most
            prominent traits in science and engineering, but it would be myopic to claim I have anywhere near a complete picture of who I actually am, or who I
            will become. What follows is an attempt to draw the connections, crudely.
          </p>
          <p>
            I chose Engineering Science for a slightly unserious reason — forty people, two classes, goated lecturers — and stayed for a serious one. I remember
            my first semester in 38PROG. Twenty or thirty people in the room and it was dead silent; all I could hear was my own keyboard. That was when I
            realised ES was no joke.
          </p>
          <p>
            There is a communal room, 08-03-05, where ES students hang out, study, and put events together. Most of what I know about working with people I
            learned in rooms like that one, and then re-learned the hard way in a committee.
          </p>
          <p>
            My research sits in CO₂ adsorption — packed-bed columns, polymer sorbents, breakthrough curves for Direct Air Capture. My builds sit elsewhere:
            multimodal AI for misinformation, a voice-directed surgical co-pilot, an open-source blood sampler you can print tonight. Both, at once, all the way
            down.
          </p>
        </section>
      </FadeIn.Item>

      <FadeIn.Item>
        <section className="!mt-12">
          <h2 className="!mt-0 font-serif">History</h2>
          <Timeline items={history} />
        </section>
      </FadeIn.Item>

      <FadeIn.Item>
        <section className="!mt-12">
          <h2 className="!mt-0 font-serif">Things I am still bad at</h2>
          <p>
            Communicating an idea under pressure. The need to compress everything I know into a few sentences is, at times, palpable, and it is the single skill
            I am most deliberately working on.
          </p>
          <p>
            Giving feedback that is useful rather than nice. Steering a reflection without steering it into my own conclusion. Waiting ninety seconds before
            offering a fix.
          </p>
          <p>
            I applied to DSTA once and reached the interview stage — I think the portfolio and a 3.95 GPA carried me there. I talked about compliant mechanisms
            and computational design with neural networks, and I was reading <em>Learning Deep Learning</em> at the time. I did not get it. I am applying again
            with a lower GPA, a much stronger portfolio, and a clearer reason: I want to start doing research now, not later.
          </p>
        </section>
      </FadeIn.Item>

      <FadeIn.Item>
        <section className="!mt-12">
          <h2 className="!mt-0 font-serif">Elsewhere</h2>
          <ul className="!mt-3 grid grid-cols-[6.5rem_1fr] gap-x-4 gap-y-1 !p-0">
            <li className="!m-0 list-none text-muted text-small uppercase tracking-[0.08em]">GitHub</li>
            <li className="!m-0 list-none">
              <Link href="https://github.com/lohjo" underline>
                github.com/lohjo
              </Link>
            </li>
            <li className="!m-0 list-none text-muted text-small uppercase tracking-[0.08em]">LinkedIn</li>
            <li className="!m-0 list-none">
              <Link href="https://linkedin.com/in/lohjohnray" underline>
                linkedin.com/in/lohjohnray
              </Link>
            </li>
            <li className="!m-0 list-none text-muted text-small uppercase tracking-[0.08em]">Slack</li>
            <li className="!m-0 list-none">@lohjo_</li>
          </ul>
        </section>
      </FadeIn.Item>
    </FadeIn.Container>
  );
}
