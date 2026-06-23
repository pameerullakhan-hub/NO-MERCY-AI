import { BaseView } from './BaseView.js';

export class RoastBattleArenaView extends BaseView {
    constructor(container, store, router) {
        super(container, store, router);
        this.battleStep = 'input'; // 'input' | 'battle' | 'result'
        this.playerA = { name: '', occupation: 'student', habit: '', screenTime: 8 };
        this.playerB = { name: '', occupation: 'student', habit: '', screenTime: 8 };
        
        this.currentRound = 0; // Rounds 1, 2, 3
        this.roundLogs = [];
        this.winner = '';
        this.cringeA = 50;
        this.cringeB = 50;
    }

    render() {
        if (this.battleStep === 'input') {
            this.renderInputStep();
        } else if (this.battleStep === 'battle') {
            this.renderBattleStep();
        } else {
            this.renderResultStep();
        }
    }

    renderInputStep() {
        this.container.innerHTML = `
            <div class="relative w-full max-w-3xl mx-auto px-gutter py-8 flex flex-col justify-center flex-grow z-10">
                <div class="glass-card p-8 rounded-xl border border-white/10">
                    <div class="text-center mb-8">
                        <div class="inline-block px-3 py-1 border border-primary/20 bg-primary/5 text-primary text-[10px] font-bold rounded uppercase tracking-wider mb-3">
                            ⚔️ Arena Battle Mode V2
                        </div>
                        <h2 class="text-2xl font-bold font-headline-md text-white uppercase">Roast Battle Arena</h2>
                        <p class="text-xs text-on-surface-variant mt-1">Pitch two personalities against each other to crown the ultimate cringe champion.</p>
                    </div>

                    <form id="battle-input-form" class="space-y-6">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            
                            <!-- Player A Configuration -->
                            <div class="border border-white/5 rounded-lg p-5 bg-surface/10 space-y-4">
                                <h3 class="text-sm font-bold text-primary uppercase border-b border-white/5 pb-2">Player A</h3>
                                <div>
                                    <label for="input-name-a" class="block text-[10px] font-label-mono text-on-surface-variant uppercase mb-1">Name</label>
                                    <input type="text" id="input-name-a" required class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-xs text-white focus:border-primary focus:ring-0 focus:outline-none" placeholder="e.g. Khan">
                                </div>
                                <div>
                                    <label for="select-occ-a" class="block text-[10px] font-label-mono text-on-surface-variant uppercase mb-1">Occupation</label>
                                    <select id="select-occ-a" class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-xs text-white focus:border-primary focus:ring-0 focus:outline-none">
                                        <option value="student">Student</option>
                                        <option value="employee">Employee</option>
                                        <option value="business-owner">Business Owner</option>
                                        <option value="unemployed">Unemployed</option>
                                    </select>
                                </div>
                                <div>
                                    <label for="input-habit-a" class="block text-[10px] font-label-mono text-on-surface-variant uppercase mb-1">Worst Habit</label>
                                    <input type="text" id="input-habit-a" required class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-xs text-white focus:border-primary focus:ring-0 focus:outline-none" placeholder="e.g. snoozing alarms">
                                </div>
                                <div>
                                    <label for="input-screen-a" class="block text-[10px] font-label-mono text-on-surface-variant uppercase mb-1">Screen Time (hrs/day)</label>
                                    <input type="number" id="input-screen-a" min="1" max="24" value="8" class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-xs text-white focus:border-primary focus:ring-0 focus:outline-none">
                                </div>
                            </div>

                            <!-- Player B Configuration -->
                            <div class="border border-white/5 rounded-lg p-5 bg-surface/10 space-y-4">
                                <h3 class="text-sm font-bold text-inverse-primary uppercase border-b border-white/5 pb-2">Player B</h3>
                                <div>
                                    <label for="input-name-b" class="block text-[10px] font-label-mono text-on-surface-variant uppercase mb-1">Name</label>
                                    <input type="text" id="input-name-b" required class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-xs text-white focus:border-primary focus:ring-0 focus:outline-none" placeholder="e.g. Mike">
                                </div>
                                <div>
                                    <label for="select-occ-b" class="block text-[10px] font-label-mono text-on-surface-variant uppercase mb-1">Occupation</label>
                                    <select id="select-occ-b" class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-xs text-white focus:border-primary focus:ring-0 focus:outline-none">
                                        <option value="student">Student</option>
                                        <option value="employee">Employee</option>
                                        <option value="business-owner">Business Owner</option>
                                        <option value="unemployed">Unemployed</option>
                                    </select>
                                </div>
                                <div>
                                    <label for="input-habit-b" class="block text-[10px] font-label-mono text-on-surface-variant uppercase mb-1">Worst Habit</label>
                                    <input type="text" id="input-habit-b" required class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-xs text-white focus:border-primary focus:ring-0 focus:outline-none" placeholder="e.g. doom scrolling">
                                </div>
                                <div>
                                    <label for="input-screen-b" class="block text-[10px] font-label-mono text-on-surface-variant uppercase mb-1">Screen Time (hrs/day)</label>
                                    <input type="number" id="input-screen-b" min="1" max="24" value="6" class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-xs text-white focus:border-primary focus:ring-0 focus:outline-none">
                                </div>
                            </div>

                        </div>

                        <button type="submit" class="w-full py-4 bg-gradient-to-r from-primary to-inverse-primary text-background font-bold rounded shadow-[0_0_20px_rgba(221,183,255,0.2)] hover:shadow-[0_0_35px_rgba(221,183,255,0.4)] transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider">
                            Commence Roast Battle <span class="material-symbols-outlined text-sm">swords</span>
                        </button>
                    </form>
                </div>
            </div>
        `;
    }

    renderBattleStep() {
        this.container.innerHTML = `
            <div class="relative w-full max-w-2xl mx-auto px-gutter py-12 flex flex-col justify-center flex-grow z-10 crt-screen">
                <div class="glass-card p-8 rounded-xl border border-white/10 text-center">
                    <div class="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                        <div class="text-left">
                            <span class="text-[10px] font-mono text-primary uppercase">Player A</span>
                            <h3 class="text-lg font-bold text-white">${this.playerA.name}</h3>
                        </div>
                        <div class="text-xs font-bold text-error uppercase animate-pulse">VS</div>
                        <div class="text-right">
                            <span class="text-[10px] font-mono text-inverse-primary uppercase">Player B</span>
                            <h3 class="text-lg font-bold text-white">${this.playerB.name}</h3>
                        </div>
                    </div>

                    <div class="text-xs font-mono text-primary uppercase tracking-widest mb-2" id="battle-round-title">ROUND 1 of 3</div>
                    <div class="w-full bg-white/5 h-2 rounded overflow-hidden mb-6">
                        <div class="bg-primary h-full transition-all duration-500" style="width: 33%" id="battle-progress"></div>
                    </div>

                    <!-- Terminal Output Logger -->
                    <div class="bg-black/80 border border-white/10 rounded p-5 font-mono text-xs text-primary-fixed-dim/90 h-56 overflow-y-auto custom-scroll text-left leading-relaxed shadow-[inset_0_0_15px_rgba(0,0,0,0.8)]" id="battle-logger">
                        <div class="text-primary font-bold">> CONNECTING TO ARENA CORE SEED...</div>
                    </div>

                    <button id="btn-next-round" class="w-full mt-8 py-3.5 bg-gradient-to-r from-primary to-inverse-primary text-background font-bold rounded shadow-[0_0_15px_rgba(221,183,255,0.2)] transition-all flex items-center justify-center gap-1.5 text-xs uppercase tracking-wider hidden">
                        Advance Round <span class="material-symbols-outlined text-sm">chevron_right</span>
                    </button>
                </div>
            </div>
        `;
    }

    renderResultStep() {
        this.container.innerHTML = `
            <div class="relative w-full max-w-2xl mx-auto px-gutter py-8 flex flex-col justify-center flex-grow z-10">
                <div class="glass-card p-8 rounded-xl border border-white/10 relative text-center">
                    
                    <div class="inline-block px-3 py-1.5 border border-primary/20 bg-primary/5 text-primary text-[10px] font-bold rounded uppercase tracking-wider mb-6">
                        🏆 Battle Outcome Card
                    </div>

                    <h2 class="text-3xl font-extrabold font-display-lg tracking-tight text-glow uppercase text-white mb-2">BATTLE CERTIFICATE</h2>
                    <p class="text-xs text-on-surface-variant mb-6">Generated on official No Mercy V2 Battle Arena network.</p>

                    <!-- Certificate layout -->
                    <div class="border border-white/10 bg-gradient-to-br from-surface-container-low/50 to-surface/30 rounded-xl p-6 text-left mb-8">
                        <div class="flex justify-between items-center border-b border-white/5 pb-3 mb-4">
                            <span class="text-xs font-mono text-primary uppercase">Player Comparison</span>
                            <span class="text-xs font-mono text-error font-bold uppercase">WINNER: ${this.winner}</span>
                        </div>
                        
                        <div class="space-y-3 mb-6">
                            <div class="flex justify-between text-xs">
                                <span class="text-on-surface-variant font-medium">${this.playerA.name} (${this.playerA.occupation})</span>
                                <span class="font-bold text-white font-mono">Cringe Quotient: ${this.cringeA}%</span>
                            </div>
                            <div class="flex justify-between text-xs">
                                <span class="text-on-surface-variant font-medium">${this.playerB.name} (${this.playerB.occupation})</span>
                                <span class="font-bold text-white font-mono">Cringe Quotient: ${this.cringeB}%</span>
                            </div>
                        </div>

                        <span class="text-[10px] font-label-mono text-primary uppercase block mb-1">Final Summary Verdict:</span>
                        <p class="text-xs font-bold text-white italic bg-white/5 p-3 rounded border border-white/5 leading-relaxed font-mono">
                            "The battle reached an equilibrium of cringe, but ${this.winner} emerged victorious due to superior execution in avoiding responsibilities."
                        </p>
                    </div>

                    <div class="flex flex-wrap gap-4">
                        <button id="btn-share-battle" class="flex-grow py-3.5 bg-gradient-to-r from-primary to-inverse-primary text-background font-bold rounded shadow-[0_0_15px_rgba(221,183,255,0.2)] hover:shadow-[0_0_25px_rgba(221,183,255,0.4)] transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider">
                            Copy Battle Report <span class="material-symbols-outlined text-sm">content_copy</span>
                        </button>
                        <button id="btn-battle-again" class="px-6 py-3.5 bg-surface border border-white/15 text-white hover:border-primary/50 font-bold rounded transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider">
                            Re-Enter Arena <span class="material-symbols-outlined text-sm">replay</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    mount() {
        if (this.battleStep === 'input') {
            this.mountInputStep();
        } else if (this.battleStep === 'battle') {
            this.mountBattleStep();
        } else {
            this.mountResultStep();
        }
    }

    mountInputStep() {
        const form = document.getElementById('battle-input-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();

                this.playerA = {
                    name: document.getElementById('input-name-a').value.trim(),
                    occupation: document.getElementById('select-occ-a').value,
                    habit: document.getElementById('input-habit-a').value.trim(),
                    screenTime: parseInt(document.getElementById('input-screen-a').value) || 8
                };

                this.playerB = {
                    name: document.getElementById('input-name-b').value.trim(),
                    occupation: document.getElementById('select-occ-b').value,
                    habit: document.getElementById('input-habit-b').value.trim(),
                    screenTime: parseInt(document.getElementById('input-screen-b').value) || 6
                };

                this.battleStep = 'battle';
                this.currentRound = 1;
                this.render();
                this.mount();
            });
        }
    }

    mountBattleStep() {
        const logger = document.getElementById('battle-logger');
        const nextBtn = document.getElementById('btn-next-round');
        const progressFill = document.getElementById('battle-progress');
        const titleEl = document.getElementById('battle-round-title');

        if (!logger) return;

        // Generate custom round logs based on inputs
        this.roundLogs = [
            // Round 1
            `> ROUND 1: HABITS DUEL.`,
            `> Player A Habit: "${this.playerA.habit}" vs Player B Habit: "${this.playerB.habit}".`,
            `> AI verdict: ${this.playerA.name}'s habit suggests complete avoidance of tasks, while ${this.playerB.name} simply has low discipline.`,
            `> Point A compiles...`,
            
            // Round 2
            `> ROUND 2: SCREEN DURATION TEST.`,
            `> ${this.playerA.name} screen time: ${this.playerA.screenTime} hrs/day.`,
            `> ${this.playerB.name} screen time: ${this.playerB.screenTime} hrs/day.`,
            `> AI verdict: ${this.playerA.screenTime > this.playerB.screenTime ? `${this.playerA.name} has basically married their screen.` : `${this.playerB.name} has merged with their browser.`}`,
            
            // Round 3
            `> ROUND 3: CRINGE & DELUSION INDEX.`,
            `> Running calculations...`,
            `> Complete comparison of profile data completed. Declarations ready...`
        ];

        let index = 0;
        const printLogs = () => {
            const linesPerRound = 4;
            const start = (this.currentRound - 1) * linesPerRound;
            const end = Math.min(start + linesPerRound, this.roundLogs.length);
            
            let logIdx = start;
            const interval = setInterval(() => {
                if (logIdx < end) {
                    const el = document.createElement('div');
                    el.className = logIdx % 2 === 0 ? 'text-primary' : 'text-on-surface-variant/80';
                    el.innerText = this.roundLogs[logIdx];
                    logger.appendChild(el);
                    logger.scrollTop = logger.scrollHeight;
                    logIdx++;
                } else {
                    clearInterval(interval);
                    if (nextBtn) {
                        nextBtn.classList.remove('hidden');
                        if (this.currentRound === 3) {
                            nextBtn.innerText = 'Declare Winner';
                        }
                    }
                }
            }, 600);
        };

        printLogs();

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (this.currentRound < 3) {
                    this.currentRound++;
                    nextBtn.classList.add('hidden');
                    titleEl.innerText = `ROUND ${this.currentRound} of 3`;
                    progressFill.style.width = `${this.currentRound * 33}%`;
                    printLogs();
                } else {
                    // Declare outcome
                    this.cringeA = Math.round(50 + (this.playerA.screenTime * 1.5) + (this.playerA.occupation === 'unemployed' ? 15 : 0));
                    this.cringeB = Math.round(50 + (this.playerB.screenTime * 1.5) + (this.playerB.occupation === 'unemployed' ? 15 : 0));
                    this.winner = this.cringeA > this.cringeB ? this.playerA.name : this.playerB.name;
                    
                    // Save entry to store battles history
                    const roundRoasts = [
                        `Round 1: ${this.playerA.name} Snoozing habit: "${this.playerA.habit}" vs ${this.playerB.name} "${this.playerB.habit}".`,
                        `Round 2: screen comparison of ${this.playerA.screenTime} vs ${this.playerB.screenTime} hours.`
                    ];
                    this.store.addBattleEntry(this.playerA.name, this.playerB.name, this.cringeA, this.cringeB, this.winner, roundRoasts);

                    this.battleStep = 'result';
                    this.render();
                    this.mount();
                }
            });
        }
    }

    mountResultStep() {
        const againBtn = document.getElementById('btn-battle-again');
        if (againBtn) {
            againBtn.addEventListener('click', () => {
                this.battleStep = 'input';
                this.render();
                this.mount();
            });
        }

        const shareBtn = document.getElementById('btn-share-battle');
        if (shareBtn) {
            shareBtn.addEventListener('click', () => {
                const text = `⚔️ NO MERCY ROAST BATTLE CERTIFICATE ⚔️\nPlayer A: ${this.playerA.name} (Cringe Quotient: ${this.cringeA}%)\nPlayer B: ${this.playerB.name} (Cringe Quotient: ${this.cringeB}%)\nWINNER: ${this.winner}!\nGet your own scorecard at No Mercy AI!`;
                navigator.clipboard.writeText(text).then(() => {
                    alert("Battle outcome report copied to clipboard!");
                });
            });
        }
    }
}
