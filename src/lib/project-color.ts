export const projectColors = {
    green: 'oklch(0.255 0.045 155)',
    blue: 'oklch(0.23 0.025 230)',
    amber: 'oklch(0.25 0.024 65)',
    mint: 'oklch(0.245 0.03 155)',
    teal: 'oklch(0.215 0.02 175)',
    indigo: 'oklch(0.25 0.028 250)',
} as const

export type ProjectColor = keyof typeof projectColors

const colorNames = Object.keys(projectColors) as ProjectColor[];

export function getProjectColor(slug: string, override?: ProjectColor) {
    if (override) return projectColors[override];

    // FNV-1a: deterministic across pages, builds, and machines.
    let hash = 2166136261;

    for (let index = 0; index < slug.length; index += 1) {
        hash ^= slug.charCodeAt(index);
        hash = Math.imul(hash, 16777619);
    }

    const colorName = colorNames[(hash >>> 0) % colorNames.length] ?? 'green';
    return projectColors[colorName];
}