import { BaseView } from './BaseView.js';

export class ShareLeaderboardView extends BaseView {
    render() {
        const leaderboard = this.store.state.leaderboard || [];

        let rowsHTML = '';
        if (leaderboard.length === 0) {
            rowsHTML = `
                <tr>
                    <td colspan="5" class="py-12 text-center text-on-surface-variant/40 font-mono text-sm">
                        No victims recorded yet. Be the first to destroy your ego!
                    </td>
                </tr>
            `;
        } else {
            leaderboard.forEach((entry, idx) => {
                const modeVal = entry.mode || entry.type || 'savage';
                let badgeColor = 'bg-primary/10 border-primary/20 text-primary';
                if (modeVal === 'corporate') badgeColor = 'bg-sky-500/10 border-sky-500/20 text-sky-400';
                else if (modeVal === 'friendly') badgeColor = 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
                else if (modeVal === 'bollywood') badgeColor = 'bg-amber-500/10 border-amber-500/20 text-amber-400';
                else if (modeVal === 'anime') badgeColor = 'bg-pink-500/10 border-pink-500/20 text-pink-400';

                const rankMedals = ['🥇', '🥈', '🥉'];
                const rankText = idx < 3 ? rankMedals[idx] : `#${idx + 1}`;

                rowsHTML += `
                    <tr class="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                        <td class="px-6 py-4 font-mono font-bold text-center text-sm">${rankText}</td>
                        <td class="px-6 py-4">
                            <div class="font-bold text-white text-sm">${entry.name}</div>
                            <div class="text-[10px] text-on-surface-variant/50 uppercase font-mono mt-0.5">${entry.title || 'Productivity Survivor'}</div>
                        </td>
                        <td class="px-6 py-4">
                            <span class="px-2.5 py-0.5 text-[10px] font-bold border rounded uppercase ${badgeColor}">
                                ${modeVal}
                            </span>
                        </td>
                        <td class="px-6 py-4">
                            <div class="flex items-center gap-3">
                                <span class="font-bold text-white text-sm font-mono">${entry.cringeQuotient}%</span>
                                <div class="w-24 bg-white/10 h-1.5 rounded-full overflow-hidden hidden sm:block">
                                    <div class="bg-primary h-full" style="width: ${entry.cringeQuotient}%"></div>
                                </div>
                            </div>
                        </td>
                        <td class="px-6 py-4 text-center">
                            <span class="font-bold text-error text-sm font-headline-md">${entry.rating || 'F'}</span>
                        </td>
                    </tr>
                `;
            });
        }

        this.container.innerHTML = `
            <div class="relative w-full max-w-4xl mx-auto px-gutter py-12 flex flex-col justify-center flex-grow z-10">
                <div class="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none"></div>

                <div class="text-center mb-10">
                    <h2 class="text-3xl font-extrabold font-display-lg text-glow tracking-tight uppercase mb-3 text-white">Scoreboard of Delusion</h2>
                    <p class="text-sm text-on-surface-variant max-w-md mx-auto">Rankings of the most lazy, delusional, and cringe-worthy profiles scanned.</p>
                </div>

                <!-- Leaderboard Table -->
                <div class="glass-card rounded-xl overflow-hidden border border-white/10 mb-8">
                    <div class="overflow-x-auto">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="bg-white/5 border-b border-white/10 text-xs font-label-mono text-on-surface-variant uppercase tracking-wider">
                                    <th class="px-6 py-4 text-center w-20">Rank</th>
                                    <th class="px-6 py-4">Subject</th>
                                    <th class="px-6 py-4 w-32">Mode</th>
                                    <th class="px-6 py-4 w-44">Delusion Rating</th>
                                    <th class="px-6 py-4 text-center w-24">Grade</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-white/5" id="leaderboard-body">
                                ${rowsHTML}
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Action Panel -->
                <div class="flex justify-between items-center flex-wrap gap-4">
                    <button id="btn-reset-leaderboard" class="text-xs text-on-surface-variant/60 hover:text-error transition-colors uppercase tracking-wider flex items-center gap-1">
                        <span class="material-symbols-outlined text-sm">delete_forever</span> Reset Leaderboard
                    </button>
                    <a href="#landing" class="px-6 py-3 bg-gradient-to-r from-primary to-inverse-primary text-background font-bold rounded-lg shadow-[0_0_15px_rgba(221,183,255,0.2)] hover:shadow-[0_0_25px_rgba(221,183,255,0.4)] transition-all flex items-center gap-2 text-sm uppercase tracking-wider">
                        Get Roasted <span class="material-symbols-outlined text-sm">local_fire_department</span>
                    </a>
                </div>
            </div>
        `;
    }

    mount() {
        const resetBtn = document.getElementById('btn-reset-leaderboard');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                if (confirm("Are you sure you want to delete the scoreboard?")) {
                    localStorage.removeItem('no_mercy_leaderboard_v2');
                    
                    // Reset to default seed data
                    this.store.setState({
                        leaderboard: [
                            { id: 1, name: "LinkedIn_Guru", mode: "corporate", cringeQuotient: 98, rating: "F-", title: "Main Character Syndrome Patient" },
                            { id: 2, name: "LateNightScroller", mode: "savage", cringeQuotient: 92, rating: "F", title: "Legendary Procrastinator" },
                            { id: 3, name: "GymGhost99", mode: "friendly", cringeQuotient: 85, rating: "D+", title: "Gym Ghost" }
                        ]
                    });
                    
                    this.render();
                    this.mount();
                }
            });
        }
    }
}
