import './style.css';
import { store } from './store/AppStore.js';
import { AppRouter } from './router/AppRouter.js';

// Views
import { LandingView } from './views/LandingView.js';
import { ProfileBuilderView } from './views/ProfileBuilderView.js';
import { PersonalityAnalysisView } from './views/PersonalityAnalysisView.js';
import { IntelligenceEngineView } from './views/IntelligenceEngineView.js';
import { ReportGeneratorView } from './views/ReportGeneratorView.js';
import { ShareLeaderboardView } from './views/ShareLeaderboardView.js';
import { RoastBattleArenaView } from './views/RoastBattleArenaView.js';
import { UserDashboardView } from './views/UserDashboardView.js';

// Define routing map
const routes = {
    'landing': LandingView,
    'builder': ProfileBuilderView,
    'analysis': PersonalityAnalysisView,
    'intelligence': IntelligenceEngineView,
    'report': ReportGeneratorView,
    'leaderboard': ShareLeaderboardView,
    'battle': RoastBattleArenaView,
    'dashboard': UserDashboardView
};

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('app');
    if (!container) return;

    // Instantiate and start router
    const router = new AppRouter(container, routes, store);
    router.init();
});
