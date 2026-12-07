export const profile = {
  name: 'John Rey M. Resulta',
  github: 'https://github.com/Kailuu664',
  linkedin: 'https://www.linkedin.com/in/john-rey-resulta/',
  facebook: 'https://web.facebook.com/johnrey.montero.5',
  email: 'johnreyresulta05@gmail.com',
};

export type Project = {
  name: string;
  repository?: string;
  demo?: string;
  kind: string;
  summary: string;
  contribution?: string;
  tools: string[];
  thumbnail: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    name: 'AI Harness',
    kind: 'Developer and QA assistant',
    summary: 'A local chat app for reviewing code, drafting QA checks, and previewing file changes before applying them.',
    contribution: 'I built project scan approvals and added regression tests for chat recovery, scoped file access, and approved edits.',
    tools: ['Node.js', 'JavaScript', 'GitHub Actions'],
    thumbnail: { src: '/projects/ai-harness.jpg', alt: 'AI Harness showing a proposed code change side by side with the original file' },
  },
  {
    name: 'StudyQuest',
    repository: 'https://github.com/Kailuu664/StudyQuest',
    demo: 'https://resulta-studyquest.vercel.app',
    kind: 'Learning platform',
    summary: 'Turns study materials into structured courses and quizzes.',
    contribution: 'I worked on quiz grading, input validation, and the flow from uploaded material to a course.',
    tools: ['Python', 'Django', 'PostgreSQL', 'Pydantic'],
    thumbnail: { src: '/projects/studyquest.webp', alt: 'StudyQuest welcome and sign-in screen' },
  },
  {
    name: 'DataSort Factory',
    repository: 'https://github.com/Kailuu664/DataSort-Factory',
    kind: 'Educational game',
    summary: 'Teaches sorting algorithms through crate puzzles built in Godot.',
    contribution: 'I wrote the sorting game logic and tested how the stages responded to player moves.',
    tools: ['Godot 4', 'GDScript', 'Gameplay testing'],
    thumbnail: { src: '/projects/datasort-factory.webp', alt: 'Numbered crates in the Bubble Sort level of DataSort Factory' },
  },
  {
    name: 'UDM DocTrack',
    repository: 'https://github.com/Kailuu664/DocTrack',
    demo: 'https://resulta-doctrack.vercel.app',
    kind: 'Document management',
    summary: 'Helps university offices route, track, and find documents.',
    contribution: 'I built interfaces for routing, tracking, archiving, and searching documents.',
    tools: ['Django templates', 'Bootstrap', 'HTMX'],
    thumbnail: { src: '/projects/doctrack.webp', alt: 'New Tracking Slip form in UDM DocTrack' },
  },
  {
    name: 'EventManagement',
    repository: 'https://github.com/Kailuu664/EventManagement',
    demo: 'https://resulta-events.vercel.app',
    kind: 'Event management',
    summary: 'A web app for organizing events and coordinating registrations.',
    tools: ['Python', 'Django'],
    thumbnail: { src: '/projects/eventmanagement.webp', alt: 'The EventManagement landing page' },
  },
];
