const monthTags: Record<number, { label: string; tone: "teal" | "amber" | "slate" }> = {
  1: { label: "Kickoff", tone: "teal" },
  5: { label: "Budget", tone: "amber" },
  12: { label: "Client", tone: "slate" },
  18: { label: "Release", tone: "teal" },
  23: { label: "Workshop", tone: "amber" },
  28: { label: "Review", tone: "slate" },
};

const monthDots: Record<number, number> = {
  2: 2,
  3: 1,
  7: 3,
  9: 1,
  14: 2,
  16: 1,
  20: 2,
  24: 1,
  30: 2,
};

type MonthDay = {
  day: number;
  muted?: boolean;
};

const monthDays: MonthDay[] = [
  { day: 29, muted: true },
  { day: 30, muted: true },
  { day: 31, muted: true },
  ...Array.from({ length: 31 }, (_, index) => ({ day: index + 1 })),
  { day: 1, muted: true },
];

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const timeSlots = ["08:00", "09:30", "11:00", "13:30", "15:00", "17:00"];

const weekEvents = [
  {
    title: "Roadmap sync",
    detail: "Product + Design",
    gridColumn: "3 / 5",
    gridRow: "3 / span 2",
    tone: "teal",
  },
  {
    title: "Deep work",
    detail: "UI polish",
    gridColumn: "5 / 6",
    gridRow: "4 / span 2",
    tone: "slate",
  },
  {
    title: "Client review",
    detail: "Weekly check-in",
    gridColumn: "2 / 3",
    gridRow: "5 / span 2",
    tone: "amber",
  },
  {
    title: "Release prep",
    detail: "Handoff notes",
    gridColumn: "4 / 6",
    gridRow: "6 / span 2",
    tone: "teal",
  },
];

const todoItems = [
  {
    title: "Finalize Q1 roadmap",
    meta: "Due Jan 30",
    tone: "teal",
  },
  {
    title: "Draft onboarding flow",
    meta: "Design sprint",
    tone: "amber",
  },
  {
    title: "Update planner copy",
    meta: "Content pass",
    tone: "slate",
  },
  {
    title: "Review analytics dashboard",
    meta: "PM + Data",
    tone: "teal",
  },
];

const agendaItems = [
  {
    time: "09:30",
    title: "Roadmap sync",
    meta: "Room 4B",
    tone: "teal",
  },
  {
    time: "11:00",
    title: "Focus block",
    meta: "Design system",
    tone: "slate",
  },
  {
    time: "15:00",
    title: "Client review",
    meta: "Sprint wrap",
    tone: "amber",
  },
  {
    time: "17:00",
    title: "Release prep",
    meta: "Checklist",
    tone: "teal",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen px-6 py-10 sm:px-10 lg:px-14">
      <div className="app-shell relative">
        <div className="ambient-orb orb-1" aria-hidden />
        <div className="ambient-orb orb-2" aria-hidden />

        <header className="relative z-10 flex flex-col gap-6 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="chip">Techo Planner</p>
            <h1 className="text-3xl font-semibold tracking-tight text-[color:var(--ink)] sm:text-4xl">
              Calendar meets Todo, stitched into one page.
            </h1>
            <p className="max-w-xl text-sm text-[color:var(--muted)] sm:text-base">
              A planner layout inspired by paper notebooks: a full calendar on the
              right, and a free capture space on the left.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="pill">Wed, Jan 28, 2026</div>
            <div className="toggle">
              <button className="toggle-button is-active" type="button">
                Month
              </button>
              <button className="toggle-button" type="button">
                Week
              </button>
              <button className="toggle-button" type="button">
                Agenda
              </button>
            </div>
          </div>
        </header>

        <main className="relative z-10 grid gap-6 lg:grid-cols-[360px_1fr]">
          <section className="space-y-6">
            <div className="card p-6 reveal" style={{ animationDelay: "0.05s" }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
                    Quick Capture
                  </p>
                  <h2 className="text-lg font-semibold">Inbox</h2>
                </div>
                <span className="tag tag-teal">Today</span>
              </div>
              <div className="mt-4 space-y-3">
                <input
                  className="input"
                  placeholder="Add a task or note"
                  type="text"
                />
                <div className="flex flex-wrap gap-2">
                  <span className="chip">#planning</span>
                  <span className="chip">#ideas</span>
                  <span className="chip">#follow-up</span>
                </div>
              </div>
            </div>

            <div className="card p-6 reveal" style={{ animationDelay: "0.15s" }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
                    Todo Stack
                  </p>
                  <h2 className="text-lg font-semibold">Focus list</h2>
                </div>
                <button className="action" type="button">
                  + Add
                </button>
              </div>
              <ul className="mt-4 space-y-3">
                {todoItems.map((item) => (
                  <li key={item.title} className="todo-row">
                    <label className="todo-check">
                      <input type="checkbox" />
                      <span className="checkmark" />
                    </label>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[color:var(--ink)]">
                        {item.title}
                      </p>
                      <p className="text-xs text-[color:var(--muted)]">
                        {item.meta}
                      </p>
                    </div>
                    <span className={`tag tag-${item.tone}`}>{item.tone}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="card paper p-6 reveal"
              style={{ animationDelay: "0.25s" }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
                    Free Notes
                  </p>
                  <h2 className="text-lg font-semibold">Left page</h2>
                </div>
                <span className="tag tag-amber">Open space</span>
              </div>
              <div className="mt-4">
                <textarea
                  className="note-input"
                  placeholder="Sketch ideas, jot down reflections, or park longer tasks here."
                  rows={8}
                />
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-[color:var(--muted)]">
                  <span>Checklist</span>
                  <span>Meeting notes</span>
                  <span>Personal log</span>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <div className="card p-6 reveal" style={{ animationDelay: "0.1s" }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
                    Month view
                  </p>
                  <h2 className="text-lg font-semibold">January 2026</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button className="icon-button" type="button">
                    <span aria-hidden>◀</span>
                  </button>
                  <button className="icon-button" type="button">
                    <span aria-hidden>▶</span>
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-7 gap-2 text-xs text-[color:var(--muted)]">
                {[
                  "Mon",
                  "Tue",
                  "Wed",
                  "Thu",
                  "Fri",
                  "Sat",
                  "Sun",
                ].map((day) => (
                  <div key={day} className="text-center">
                    {day}
                  </div>
                ))}
              </div>

              <div className="month-grid mt-3">
                {monthDays.map((item, index) => {
                  const tag = !item.muted ? monthTags[item.day] : undefined;
                  const dots = !item.muted ? monthDots[item.day] ?? 0 : 0;

                  return (
                    <div
                      key={`${item.day}-${index}`}
                      className={`month-cell ${item.muted ? "is-muted" : ""}`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{item.day}</span>
                        {tag ? (
                          <span className={`tag tag-${tag.tone}`}>{tag.label}</span>
                        ) : null}
                      </div>
                      <div className="mt-2 flex gap-1">
                        {Array.from({ length: dots }).map((_, dotIndex) => (
                          <span key={dotIndex} className="dot" />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="card p-6 reveal" style={{ animationDelay: "0.2s" }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
                    Week view
                  </p>
                  <h2 className="text-lg font-semibold">Jan 26 - Feb 1</h2>
                </div>
                <button className="action" type="button">
                  + Event
                </button>
              </div>

              <div className="week-grid mt-4">
                <div className="week-corner" />
                {weekDays.map((day, dayIndex) => (
                  <div
                    key={day}
                    className="week-day"
                    style={{ gridColumn: dayIndex + 2, gridRow: 1 }}
                  >
                    {day}
                  </div>
                ))}

                {timeSlots.map((time, timeIndex) => (
                  <div
                    key={time}
                    className="week-time"
                    style={{ gridColumn: 1, gridRow: timeIndex + 2 }}
                  >
                    {time}
                  </div>
                ))}

                {timeSlots.flatMap((time, timeIndex) =>
                  weekDays.map((day, dayIndex) => (
                    <div
                      key={`${day}-${time}`}
                      className="week-cell"
                      style={{ gridColumn: dayIndex + 2, gridRow: timeIndex + 2 }}
                    />
                  ))
                )}

                {weekEvents.map((event) => (
                  <div
                    key={event.title}
                    className={`event event-${event.tone}`}
                    style={{
                      gridColumn: event.gridColumn,
                      gridRow: event.gridRow,
                    }}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.12em]">
                      {event.title}
                    </p>
                    <p className="text-xs opacity-80">{event.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-6 reveal" style={{ animationDelay: "0.3s" }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
                    Agenda
                  </p>
                  <h2 className="text-lg font-semibold">Today timeline</h2>
                </div>
                <span className="tag tag-slate">4 items</span>
              </div>
              <div className="mt-4 space-y-3">
                {agendaItems.map((item) => (
                  <div key={item.title} className="agenda-row">
                    <div className="agenda-time">{item.time}</div>
                    <div className="agenda-card">
                      <p className="text-sm font-semibold text-[color:var(--ink)]">
                        {item.title}
                      </p>
                      <p className="text-xs text-[color:var(--muted)]">
                        {item.meta}
                      </p>
                    </div>
                    <span className={`tag tag-${item.tone}`}>{item.tone}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
