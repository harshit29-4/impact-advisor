// Global App Context — manages shared state across all pages
import { createContext, useContext, useReducer, useMemo } from 'react';
import { feedbackData, feedbackStats } from '../data/feedbackData';
import { clusterFeedback, getClusterStats } from '../engine/clusterEngine';
import { analyzeSentiment } from '../engine/sentimentAnalyzer';
import { calculateTeamWorkload } from '../engine/teamRouter';

const AppContext = createContext(null);

const initialState = {
  filters: {
    source: 'all',
    category: 'all',
    sentiment: 'all',
    search: '',
    dateRange: '90d',
  },
  agentRunning: false,
  agentStep: 0,
  selectedCluster: null,
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, [action.key]: action.value } };
    case 'RESET_FILTERS':
      return { ...state, filters: initialState.filters };
    case 'SET_AGENT_RUNNING':
      return { ...state, agentRunning: action.value };
    case 'SET_AGENT_STEP':
      return { ...state, agentStep: action.value };
    case 'SET_SELECTED_CLUSTER':
      return { ...state, selectedCluster: action.value };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Compute derived data (memoized for performance)
  const clusters = useMemo(() => clusterFeedback(feedbackData), []);
  const clusterStats = useMemo(() => getClusterStats(clusters), [clusters]);
  const sentiment = useMemo(() => analyzeSentiment(feedbackData), []);
  const teamWorkload = useMemo(() => calculateTeamWorkload(clusters), [clusters]);

  // Filter feedback based on current filters
  const filteredFeedback = useMemo(() => {
    let filtered = [...feedbackData];
    const { source, category, sentiment: sentimentFilter, search } = state.filters;

    if (source !== 'all') filtered = filtered.filter(f => f.source === source);
    if (category !== 'all') filtered = filtered.filter(f => f.category === category);
    if (sentimentFilter !== 'all') filtered = filtered.filter(f => f.sentiment === sentimentFilter);
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(f => f.text.toLowerCase().includes(q) || f.user.toLowerCase().includes(q));
    }

    return filtered;
  }, [state.filters]);

  const value = {
    state,
    dispatch,
    feedbackData,
    feedbackStats,
    filteredFeedback,
    clusters,
    clusterStats,
    sentiment,
    teamWorkload,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}

export default AppContext;
