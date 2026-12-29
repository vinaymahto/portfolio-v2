"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { Github } from "lucide-brands";

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type CommitItem = {
  sha: string;
  message: string;
  repo?: string;
  url?: string;
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const LEVEL_CLASSES: Record<number, string> = {
  0: "bg-neutral-200 dark:bg-neutral-800/80",
  1: "bg-neutral-400 dark:bg-neutral-600",
  2: "bg-neutral-500 dark:bg-neutral-500",
  3: "bg-neutral-700 dark:bg-neutral-300",
  4: "bg-neutral-900 dark:bg-white",
};

const USERNAME = profile.githubUsername || "vinaymahto";

export default function GithubHeatmap() {
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [latestCommits, setLatestCommits] = useState<CommitItem[]>([]);
  const [commitIndex, setCommitIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadContributions() {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`,
        );
        const data = await res.json();

        const contributions: ContributionDay[] = (data.contributions || []).map(
          (c: { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }) => ({
            date: c.date,
            count: c.count,
            level: c.level,
          }),
        );

        setDays(contributions);
        setTotal(data.total?.lastYear ?? 0);
      } catch (err) {
        console.error("Failed to load GitHub contributions", err);
      } finally {
        setLoading(false);
      }
    }

    async function loadLatestCommits() {
      try {
        // First try public events (PushEvent)
        const eventsRes = await fetch(
          `https://api.github.com/users/${USERNAME}/events/public?per_page=50`,
        );

        let commits: CommitItem[] = [];

        if (eventsRes.ok) {
          const events = await eventsRes.json();
          commits = events
            .filter((e: { type: string }) => e.type === "PushEvent")
            .flatMap(
              (e: {
                payload?: { commits?: { sha: string; message: string }[] };
                repo?: { name: string };
              }) =>
                (e.payload?.commits || []).map((c) => ({
                  sha: c.sha.slice(0, 7),
                  message: c.message.split("\n")[0],
                  repo: e.repo?.name,
                  url: `https://github.com/${e.repo?.name}/commit/${c.sha}`,
                })),
            )
            .slice(0, 8);
        }

        // Fallback: fetch latest commits from your public repos
        if (commits.length === 0) {
          const reposRes = await fetch(
            `https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=10`,
          );
          if (reposRes.ok) {
            const repos = await reposRes.json();
            const repoCommits = await Promise.all(
              repos.slice(0, 6).map(async (repo: { name: string }) => {
                const cRes = await fetch(
                  `https://api.github.com/repos/${USERNAME}/${repo.name}/commits?per_page=1`,
                );
                if (!cRes.ok) return [];
                const cData = await cRes.json();
                return cData.map(
                  (c: {
                    sha: string;
                    commit: { message: string };
                    html_url: string;
                  }) => ({
                    sha: c.sha.slice(0, 7),
                    message: c.commit.message.split("\n")[0],
                    repo: repo.name,
                    url: c.html_url,
                  }),
                );
              }),
            );
            commits = repoCommits.flat().slice(0, 8);
          }
        }

        setLatestCommits(commits);
      } catch (err) {
        console.error("Failed to load latest commits", err);
      }
    }

    loadContributions();
    loadLatestCommits();
  }, []);

  // Group into weeks (7 days per column)
  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  // Month labels
  const monthLabels: { label: string; colIndex: number }[] = [];
  weeks.forEach((week, colIndex) => {
    const first = week[0]?.date;
    if (!first) return;
    const d = new Date(first);
    if (d.getDate() <= 7) {
      const month = MONTHS[d.getMonth()];
      if (!monthLabels.some((m) => m.label === month)) {
        monthLabels.push({ label: month, colIndex });
      }
    }
  });

  const currentCommit = latestCommits[commitIndex];

  return (
    <section className="mt-14">
      {/* Heading */}
      <div className="mb-4 flex items-center gap-2">
        <Github size={20} className="text-neutral-700 dark:text-neutral-300" />
        <h2 className="text-2xl text-neutral-900 dark:text-white">
          Github Activity
        </h2>
      </div>
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 transition-colors dark:border-neutral-800 dark:bg-neutral-950">
        {loading ? (
          <div className="py-10 text-center text-sm text-neutral-500">
            Loading contributions for {USERNAME}…
          </div>
        ) : (
          <>
            {/* Month labels */}
            <div className="relative mb-2 h-4 text-[11px] text-neutral-500">
              {monthLabels.map((m) => (
                <span
                  key={m.label}
                  style={{ left: `${(m.colIndex / weeks.length) * 100}%` }}
                  className="absolute"
                >
                  {m.label}
                </span>
              ))}
            </div>

            {/* Circular heatmap */}
            <div className="overflow-x-auto pb-1">
              <div className="flex min-w-[720px] gap-[3px]">
                {weeks.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-[3px]">
                    {week.map((day) => (
                      <div
                        key={day.date}
                        title={`${day.count} contributions on ${day.date}`}
                        className={`h-[11px] w-[11px] rounded-full transition-colors ${
                          LEVEL_CLASSES[day.level] ?? LEVEL_CLASSES[0]
                        }`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Total + legend */}
            <div className="mt-4 flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-400">
              <span>{total} contributions in the last year</span>

              <div className="flex items-center gap-1.5">
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((lvl) => (
                  <span
                    key={lvl}
                    className={`h-[10px] w-[10px] rounded-full ${LEVEL_CLASSES[lvl]}`}
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Latest commits */}
      {latestCommits.length > 0 && (
        <div className="mt-6">
          <p className="text-xs text-neutral-500">latest commits</p>
          <div className="mt-2 flex items-center justify-between">
            <a
              href={currentCommit?.url || `https://github.com/${USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-neutral-700 hover:underline dark:text-neutral-300"
            >
              <span className="mr-2 font-mono text-neutral-500">
                {currentCommit?.sha}
              </span>
              {currentCommit?.message}
            </a>

            {/* Dots */}
            <div className="flex items-center gap-1.5">
              {latestCommits.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCommitIndex(i)}
                  aria-label={`Commit ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === commitIndex
                      ? "w-4 bg-neutral-700 dark:bg-neutral-200"
                      : "w-1.5 bg-neutral-300 dark:bg-neutral-700"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
