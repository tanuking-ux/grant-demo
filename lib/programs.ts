import { promises as fs } from 'fs';
import path from 'path';

export type Program = {
  id: string;
  systemName: string;
  category: string;
  area: string;
  startDate: string;
  deadline: string;
  mustArrive: string;
  projectDeadline: string;
  reportDeadline: string;
  supportType: string;
  url: string;
};

const CSV_PATH = path.join(process.cwd(), 'data', 'programs.csv');

function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];

    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      fields.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }

  fields.push(current.trim());
  return fields.map((field) => field.replace(/^"|"$/g, ''));
}

function parseDate(date: string): Date | null {
  if (!date) return null;
  const normalized = `${date}T00:00:00+09:00`;
  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed;
}

export function daysUntil(deadline: string, today: Date = new Date()): number | null {
  const due = parseDate(deadline);
  if (!due) return null;

  const base = new Date(today);
  base.setHours(0, 0, 0, 0);
  const diffMs = due.getTime() - base.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export async function loadPrograms(): Promise<Program[]> {
  const raw = await fs.readFile(CSV_PATH, 'utf-8');
  const lines = raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length <= 1) return [];

  const rows = lines.slice(1);
  return rows.map((line, index) => {
    const [
      systemName = '',
      category = '',
      area = '',
      startDate = '',
      deadline = '',
      mustArrive = '',
      projectDeadline = '',
      reportDeadline = '',
      supportType = '',
      url = ''
    ] = parseCsvLine(line);

    return {
      id: String(index + 1),
      systemName,
      category,
      area,
      startDate,
      deadline,
      mustArrive,
      projectDeadline,
      reportDeadline,
      supportType,
      url
    };
  });
}

export function sortByNearestDeadline(programs: Program[]): Program[] {
  return [...programs].sort((a, b) => {
    const aDate = parseDate(a.deadline);
    const bDate = parseDate(b.deadline);

    if (!aDate && !bDate) return a.systemName.localeCompare(b.systemName, 'ja');
    if (!aDate) return 1;
    if (!bDate) return -1;

    return aDate.getTime() - bDate.getTime();
  });
}
