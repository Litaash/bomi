import {
  BookOpenCheckIcon,
  CheckCircle2Icon,
  ClipboardListIcon,
  DownloadIcon,
  GraduationCapIcon,
  SchoolIcon,
  SparklesIcon,
} from "lucide-react";

import { EntranceReveal } from "@/components/entrance-reveal";
import { WaitlistDialog } from "@/components/waitlist-dialog";
import { WaitlistSignupCard } from "@/components/waitlist-signup-card";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getDisplayWaitlistCount } from "@/lib/airtable";

export const dynamic = "force-dynamic";

const features = [
  {
    title: "Turn any text into a quiz in seconds",
    description:
      "Paste a passage, article, or reading and get high-quality questions aligned to the material.",
    icon: SparklesIcon,
  },
  {
    title: "Choose grade level and question style",
    description:
      "Tune quizzes for your class with multiple choice, short answer, or mixed formats.",
    icon: ClipboardListIcon,
  },
  {
    title: "Export ready-to-use classroom materials",
    description:
      "Download quizzes, answer keys, and student handouts for the next lesson block.",
    icon: DownloadIcon,
  },
];

const teacherTeams = [
  {
    name: "Riverside Elementary",
    detail: "Reading and comprehension lessons",
  },
  {
    name: "Greenwood Middle School",
    detail: "Science and history source texts",
  },
  {
    name: "Northfield High",
    detail: "Review quizzes for mixed-level classes",
  },
];

export default async function Home() {
  const waitlistCount = await getDisplayWaitlistCount();

  return (
    <main className="min-h-screen [overflow-anchor:none] bg-background text-foreground">
      <EntranceReveal
        as="header"
        className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8"
      >
        <a
          className="flex cursor-pointer items-center gap-2 font-semibold"
          href="#"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <BookOpenCheckIcon className="size-5 shrink-0" />
          </span>
          <span className="text-lg">QuizCraft AI</span>
        </a>
        <div className="shrink-0">
          <WaitlistDialog compactOnMobile initialCount={waitlistCount} />
        </div>
      </EntranceReveal>

      <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 px-5 pb-12 pt-8 text-center sm:px-8 lg:gap-10 lg:pb-16 lg:pt-12">
        <div className="flex min-w-0 flex-col items-center gap-5">
          <EntranceReveal
            as="span"
            className="flex size-14 items-center justify-center rounded-lg border bg-card text-primary shadow-sm"
            delay={80}
            variant="pop"
          >
            <GraduationCapIcon className="size-7 min-w-7 shrink-0" />
          </EntranceReveal>
          <EntranceReveal
            as="h1"
            className="max-w-4xl text-4xl font-semibold leading-[1.06] tracking-normal text-balance sm:text-[2.875rem] lg:text-[3.25rem]"
            delay={160}
          >
            Create classroom quizzes from any text in seconds.
          </EntranceReveal>
          <EntranceReveal
            as="p"
            className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-[1.0625rem]"
            delay={240}
          >
            QuizCraft AI helps teachers turn reading passages, articles, and
            lesson notes into ready-to-use questions without extra prep.
          </EntranceReveal>
        </div>

        <WaitlistSignupCard initialCount={waitlistCount} />

        <EntranceReveal
          id="proof"
          className="flex w-full flex-col items-center gap-5 border-t pt-6"
          delay={440}
        >
          <div className="flex max-w-xl min-w-0 flex-col items-center gap-2">
            <p className="text-sm font-medium text-primary">
              Early teacher teams
            </p>
            <p className="text-sm leading-6 text-muted-foreground">
              Pilot groups testing how AI-generated quizzes fit into weekly
              lesson prep.
            </p>
          </div>
          <div className="grid w-full gap-3 text-left md:grid-cols-3">
            {teacherTeams.map((team) => (
              <div
                className="flex min-h-24 items-start gap-3 rounded-lg border bg-card p-4 shadow-sm"
                key={team.name}
              >
                <span className="flex size-9 min-w-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                  <SchoolIcon className="size-4 shrink-0" />
                </span>
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="text-sm font-medium leading-snug">
                    {team.name}
                  </p>
                  <p className="text-sm leading-5 text-muted-foreground">
                    {team.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </EntranceReveal>
      </section>

      <section
        id="features"
        className="border-t bg-secondary/40 py-14 lg:py-16"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 sm:px-8">
          <div className="flex max-w-3xl flex-col gap-3">
            <h2 className="text-3xl font-semibold tracking-normal sm:text-4xl">
              Built for teachers. Designed for real classrooms.
            </h2>
            <p className="text-base leading-7 text-muted-foreground">
              Keep the prep workflow simple: paste source material, shape the
              quiz for the class, and export what you need.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <Card className="rounded-lg" key={feature.title}>
                  <CardHeader>
                    <div className="mb-3 flex size-10 items-center justify-center rounded-lg border bg-background text-primary">
                      <Icon className="size-5 shrink-0" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="grid gap-4 rounded-lg border bg-card p-5 shadow-sm md:grid-cols-[1fr_auto] md:items-center md:p-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <CheckCircle2Icon className="size-4 min-w-4 shrink-0" />
                <span>Private beta opening soon</span>
              </div>
              <p className="max-w-2xl text-lg font-medium">
                Join early and help shape the quiz generator teachers actually
                want to use every week.
              </p>
            </div>
            <WaitlistDialog initialCount={waitlistCount} />
          </div>
        </div>
      </section>

      <footer className="border-t py-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-2">
            <GraduationCapIcon className="size-4 min-w-4 shrink-0" />
            <span>QuizCraft AI</span>
          </div>
          <span>AI quiz prep for busy teachers.</span>
        </div>
      </footer>
    </main>
  );
}
