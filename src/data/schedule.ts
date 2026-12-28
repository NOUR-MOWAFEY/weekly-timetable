export type SessionType = "Lecture" | "Section";

export type DaySlug =
  | "sunday"
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday";

export type PeriodNumber = 1 | 2 | 3 | 4;

export interface TimePeriod {
  number: PeriodNumber;
  label: string;
  startTime: string;
  endTime: string;
}

export interface Session {
  id: string;
  period: PeriodNumber;
  code: string;
  subject: string;
  type: SessionType;
  startTime: string;
  endTime: string;
  durationHours: number;
  room: string;
  building: string;
  instructor: string;
  office: string;
  description: string;
  note?: string;
}

export interface DaySchedule {
  slug: DaySlug;
  name: string;
  shortName: string;
  sessions: Session[];
}

export const TIME_PERIODS: TimePeriod[] = [
  { number: 1, label: "P1", startTime: "09:00", endTime: "10:30" },
  { number: 2, label: "P2", startTime: "10:45", endTime: "12:15" },
  { number: 3, label: "P3", startTime: "12:30", endTime: "14:00" },
  { number: 4, label: "P4", startTime: "14:15", endTime: "15:45" },
];

export const WEEKLY_SCHEDULE: DaySchedule[] = [
  {
    slug: "sunday",
    name: "Sunday",
    shortName: "Sun",
    sessions: [
      {
        id: "sun-1",
        period: 1,
        code: "CS201",
        subject: "Data Structures",
        type: "Lecture",
        startTime: "09:00",
        endTime: "10:30",
        durationHours: 1.5,
        room: "Hall B1",
        building: "Main Building, Ground Floor",
        instructor: "Dr. Ahmed Hassan",
        office: "Office B-112",
        description:
          "Binary trees, recursive traversals, and time complexity analysis of balanced search trees.",
        note: "Review Week 5 slides before class.",
      },
      {
        id: "sun-2",
        period: 2,
        code: "MATH202",
        subject: "Linear Algebra",
        type: "Section",
        startTime: "10:45",
        endTime: "12:15",
        durationHours: 1.5,
        room: "Room 204",
        building: "Science Wing, 2nd Floor",
        instructor: "TA. Mariam Adel",
        office: "Office S-208",
        description:
          "Problem-solving session covering eigenvalues, eigenvectors, and matrix diagonalization.",
        note: "Bring Sheet 4 for discussion.",
      },
      {
        id: "sun-3",
        period: 4,
        code: "IT204",
        subject: "Web Development",
        type: "Section",
        startTime: "14:15",
        endTime: "15:45",
        durationHours: 1.5,
        room: "Room 302",
        building: "CS Building, 1st Floor",
        instructor: "Eng. Omar Tarek",
        office: "Office C-104",
        description:
          "Practical section on multi-page layouts and navigation using Next.js App Router and TypeScript.",
        note: "Bring your laptop with Node.js ready.",
      },
    ],
  },
  {
    slug: "monday",
    name: "Monday",
    shortName: "Mon",
    sessions: [
      {
        id: "mon-1",
        period: 1,
        code: "CS205",
        subject: "Database Systems",
        type: "Lecture",
        startTime: "09:00",
        endTime: "10:30",
        durationHours: 1.5,
        room: "Hall A2",
        building: "Main Building, 1st Floor",
        instructor: "Dr. Salma Mahmoud",
        office: "Office A-204",
        description:
          "Relational normalization (1NF–BCNF), functional dependencies, and lossless decomposition.",
      },
      {
        id: "mon-2",
        period: 2,
        code: "CS203",
        subject: "Computer Architecture",
        type: "Lecture",
        startTime: "10:45",
        endTime: "12:15",
        durationHours: 1.5,
        room: "Hall C1",
        building: "Engineering Wing, Ground Floor",
        instructor: "Dr. Khaled Nabil",
        office: "Office E-109",
        description:
          "Instruction pipelining, data hazards, forwarding paths, and branch prediction basics.",
        note: "Short quiz on MIPS instructions in the last 15 minutes.",
      },
      {
        id: "mon-3",
        period: 3,
        code: "CS206",
        subject: "Operating Systems",
        type: "Section",
        startTime: "12:30",
        endTime: "14:00",
        durationHours: 1.5,
        room: "Room 205",
        building: "CS Building, 2nd Floor",
        instructor: "Eng. Youssef Samir",
        office: "Office C-208",
        description:
          "Hands-on Linux shell scripting, process spawning with fork(), and basic signal handling.",
        note: "Submit Assignment 3 before 12:30.",
      },
    ],
  },
  {
    slug: "tuesday",
    name: "Tuesday",
    shortName: "Tue",
    sessions: [
      {
        id: "tue-1",
        period: 2,
        code: "CS301",
        subject: "Algorithms Analysis",
        type: "Lecture",
        startTime: "10:45",
        endTime: "12:15",
        durationHours: 1.5,
        room: "Hall B3",
        building: "Main Building, 1st Floor",
        instructor: "Dr. Hany Mansour",
        office: "Office B-301",
        description:
          "Dynamic programming patterns, memoization vs tabulation, and knapsack variations.",
      },
      {
        id: "tue-2",
        period: 3,
        code: "CS201",
        subject: "Data Structures",
        type: "Section",
        startTime: "12:30",
        endTime: "14:00",
        durationHours: 1.5,
        room: "Room 102",
        building: "CS Building, 1st Floor",
        instructor: "Eng. Nourhan Ali",
        office: "Office C-112",
        description:
          "Implementing a binary search tree with insert, delete, search, and in-order traversal.",
        note: "Bring your starter repo from Sunday's lecture.",
      },
    ],
  },
  {
    slug: "wednesday",
    name: "Wednesday",
    shortName: "Wed",
    sessions: [
      {
        id: "wed-1",
        period: 1,
        code: "SE202",
        subject: "Software Engineering",
        type: "Lecture",
        startTime: "09:00",
        endTime: "10:30",
        durationHours: 1.5,
        room: "Hall A1",
        building: "Main Building, Ground Floor",
        instructor: "Dr. Rania Fouad",
        office: "Office A-118",
        description:
          "Requirements gathering, user stories, and structuring agile sprints for term projects.",
        note: "Team milestone 1 feedback will be shared after class.",
      },
      {
        id: "wed-2",
        period: 2,
        code: "CS205",
        subject: "Database Systems",
        type: "Section",
        startTime: "10:45",
        endTime: "12:15",
        durationHours: 1.5,
        room: "Room 308",
        building: "Science Wing, 3rd Floor",
        instructor: "TA. Karim Saeed",
        office: "Office S-310",
        description:
          "SQL practice covering multi-table joins, subqueries, grouping, and indexing basics.",
      },
      {
        id: "wed-3",
        period: 4,
        code: "IT301",
        subject: "Computer Networks",
        type: "Lecture",
        startTime: "14:15",
        endTime: "15:45",
        durationHours: 1.5,
        room: "Hall C2",
        building: "Engineering Wing, 1st Floor",
        instructor: "Dr. Tarek Fawzy",
        office: "Office E-214",
        description:
          "Transport layer fundamentals: TCP three-way handshake, flow control, and UDP trade-offs.",
      },
    ],
  },
  {
    slug: "thursday",
    name: "Thursday",
    shortName: "Thu",
    sessions: [
      {
        id: "thu-1",
        period: 1,
        code: "CS206",
        subject: "Operating Systems",
        type: "Lecture",
        startTime: "09:00",
        endTime: "10:30",
        durationHours: 1.5,
        room: "Hall B2",
        building: "Main Building, Ground Floor",
        instructor: "Dr. Sherif Gamal",
        office: "Office B-210",
        description:
          "CPU scheduling algorithms: FCFS, Shortest Job First, Round Robin, and starvation issues.",
      },
      {
        id: "thu-2",
        period: 2,
        code: "IT204",
        subject: "Web Development",
        type: "Lecture",
        startTime: "10:45",
        endTime: "12:15",
        durationHours: 1.5,
        room: "Hall A3",
        building: "Main Building, 1st Floor",
        instructor: "Dr. Dina Kamal",
        office: "Office A-305",
        description:
          "Component architecture, server vs client components, and styling patterns in Tailwind CSS.",
        note: "Practical project check-in starts next week.",
      },
    ],
  },
];

export function getDaySchedule(slug: DaySlug): DaySchedule {
  const day = WEEKLY_SCHEDULE.find((item) => item.slug === slug);
  if (!day) {
    throw new Error(`Schedule not found for day: ${slug}`);
  }
  return day;
}

export function getDayIndex(slug: DaySlug): number {
  return WEEKLY_SCHEDULE.findIndex((item) => item.slug === slug) + 1;
}

export function getSessionForPeriod(
  day: DaySchedule,
  period: PeriodNumber
): Session | undefined {
  return day.sessions.find((session) => session.period === period);
}

export function getTotalHours(sessions: Session[]): number {
  return sessions.reduce((total, session) => total + session.durationHours, 0);
}

export function getTimeWindow(sessions: Session[]): string {
  if (sessions.length === 0) return "—";
  return `${sessions[0].startTime} – ${sessions[sessions.length - 1].endTime}`;
}

export function getTypeBreakdown(sessions: Session[]): string {
  const counts: Record<SessionType, number> = {
    Lecture: 0,
    Section: 0,
  };

  for (const session of sessions) {
    counts[session.type] += 1;
  }

  return [
    counts.Lecture > 0 ? `${counts.Lecture} LEC` : null,
    counts.Section > 0 ? `${counts.Section} SEC` : null,
  ]
    .filter(Boolean)
    .join(" · ");
}

export function getAdjacentDays(slug: DaySlug): {
  previous: DaySchedule | null;
  next: DaySchedule | null;
} {
  const index = WEEKLY_SCHEDULE.findIndex((item) => item.slug === slug);
  return {
    previous: index > 0 ? WEEKLY_SCHEDULE[index - 1] : null,
    next:
      index >= 0 && index < WEEKLY_SCHEDULE.length - 1
        ? WEEKLY_SCHEDULE[index + 1]
        : null,
  };
}

export function getWeeklyStats() {
  const totalDays = WEEKLY_SCHEDULE.length;
  const totalSessions = WEEKLY_SCHEDULE.reduce(
    (sum, day) => sum + day.sessions.length,
    0
  );
  const totalHours = WEEKLY_SCHEDULE.reduce(
    (sum, day) => sum + getTotalHours(day.sessions),
    0
  );

  return { totalDays, totalSessions, totalHours };
}
