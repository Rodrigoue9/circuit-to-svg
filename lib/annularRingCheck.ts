/**
 * tscircuit - annular-ring-clearance
 */
export function checkAnnularRing(padRadius: number, drillRadius: number): boolean { return (padRadius - drillRadius) >= 0.15; }
