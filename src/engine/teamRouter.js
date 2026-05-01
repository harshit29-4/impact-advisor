// Team Router — Routes issues to responsible teams
import { teams, categoryTeamMap } from '../data/categories';

export function routeToTeam(cluster) {
  const primaryTeamId = categoryTeamMap[cluster.category];
  const primaryTeam = teams.find(t => t.id === primaryTeamId);
  const secondaryTeams = teams.filter(
    t => t.id !== primaryTeamId && t.categories.includes(cluster.category)
  );
  return {
    primary: primaryTeam,
    secondary: secondaryTeams,
    all: [primaryTeam, ...secondaryTeams].filter(Boolean),
  };
}

export function calculateTeamWorkload(clusters) {
  const workload = {};
  teams.forEach(team => {
    workload[team.id] = {
      ...team,
      clusters: [],
      totalFeedback: 0,
      criticalCount: 0,
      highCount: 0,
      mediumCount: 0,
      lowCount: 0,
      capacityUsed: 0,
    };
  });

  clusters.forEach(cluster => {
    const routing = routeToTeam(cluster);
    if (routing.primary && workload[routing.primary.id]) {
      const w = workload[routing.primary.id];
      w.clusters.push(cluster);
      w.totalFeedback += cluster.count;
      switch (cluster.priority.tier) {
        case 'P0': w.criticalCount++; break;
        case 'P1': w.highCount++; break;
        case 'P2': w.mediumCount++; break;
        case 'P3': w.lowCount++; break;
      }
    }
  });

  Object.values(workload).forEach(w => {
    const weightedIssues = (w.criticalCount * 4) + (w.highCount * 2) + (w.mediumCount * 1) + (w.lowCount * 0.5);
    w.capacityUsed = Math.min(100, Math.round((weightedIssues / (w.members * 3)) * 100));
  });

  return workload;
}

export function getRoutingRecommendation(cluster) {
  const routing = routeToTeam(cluster);
  const severity = cluster.priority.tier;
  let action = 'Standard triage';
  if (severity === 'P0') action = 'Immediate escalation — Page on-call engineer';
  else if (severity === 'P1') action = 'Add to current sprint — Needs attention this week';
  else if (severity === 'P2') action = 'Backlog grooming — Schedule for next sprint';
  else action = 'Low priority — Address when capacity allows';

  return {
    routing,
    action,
    suggestedSLA: severity === 'P0' ? '4 hours' : severity === 'P1' ? '24 hours' : severity === 'P2' ? '1 week' : '2 weeks',
  };
}

export default { routeToTeam, calculateTeamWorkload, getRoutingRecommendation };
