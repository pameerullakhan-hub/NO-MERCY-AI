import { BaseView } from './BaseView.js';

export class PersonalityAnalysisView extends BaseView {
    constructor(container, store, router) {
        super(container, store, router);
        this.progress = 0;
        this.interval = null;
        this.logIndex = 0;
        this.scanLogs = [];
    }

    render() {
        this.container.innerHTML = `
            <div class="relative w-full max-w-lg mx-auto px-gutter py-12 flex flex-col justify-center flex-grow z-10 crt-screen">
                <div class="glass-card p-8 rounded-xl border border-white/10">
                    <div class="flex items-center justify-between mb-8">
                        <div class="flex items-center gap-2">
                            <span class="h-3.5 w-3.5 rounded-full bg-primary animate-ping"></span>
                            <h2 class="text-xl font-bold font-headline-md tracking-wider text-white">SCANNING BRAIN CELLS</h2>
                        </div>
                        <span id="scan-pct" class="text-2xl font-bold font-label-mono text-primary text-glow">0%</span>
                    </div>

                    <!-- Progress Bar -->
                    <div class="w-full bg-white/5 rounded-full h-3 mb-8 overflow-hidden border border-white/5 shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                        <div id="progress-fill" class="bg-gradient-to-r from-primary to-inverse-primary h-full rounded-full transition-all duration-100 ease-out" style="width: 0%"></div>
                    </div>

                    <!-- Scan Logs Terminal -->
                    <div class="bg-black/50 border border-white/5 p-4 rounded-lg h-48 overflow-y-auto font-mono text-xs text-on-surface-variant/80 space-y-2 custom-scroll" id="log-terminal">
                        <div class="text-primary font-bold">> DETECTING TARGET PERSONA...</div>
                    </div>

                    <!-- Action Button -->
                    <div class="mt-8 hidden" id="action-area">
                        <button id="btn-proceed" class="w-full py-4 bg-gradient-to-r from-primary to-inverse-primary text-background font-bold rounded-lg shadow-[0_0_20px_rgba(221,183,255,0.3)] hover:shadow-[0_0_35px_rgba(221,183,255,0.5)] transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wider">
                            Generate Roast <span class="material-symbols-outlined">bolt</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    mount() {
        const data = this.store.state.profileData;
        if (!data) {
            this.router.navigate('landing');
            return;
        }

        // Custom V2 scan logs based on chosen Roast Mode
        const modeLabel = (this.store.state.roastMode || 'savage').toUpperCase();
        this.scanLogs = [
            `Initializing V2 Compile Protocol [MODE: ${modeLabel}]...`,
            "Accessing personal excuse repository database...",
            `Mapping memory folders for nickname: "${data.nickname || 'Unknown Chump'}"...`,
            `Reading country codes... verified: ${data.country || 'Everywhere'}`,
            "Calculating screen-time dopamine quotient...",
            `Analyzing Instagram footprint: ${data.instagramHours} hrs/day...`,
            `Found ${data.unfinishedProjects} unfinished projects. Loading excuses...`,
            `Scanning biggest insecurity: "${data.insecurity || 'general existence'}"...`,
            "Evaluating self-confidence vs. self-discipline indices...",
            "Running Main Character Syndrome diagnostics...",
            "Compiling final psychological scores..."
        ];

        // Calculate V2 scores
        const analysis = this.calculateV2Scores(data);
        this.store.setState(analysis);

        const logTerminal = document.getElementById('log-terminal');
        const progressFill = document.getElementById('progress-fill');
        const scanPct = document.getElementById('scan-pct');
        const actionArea = document.getElementById('action-area');

        this.interval = setInterval(() => {
            this.progress += Math.floor(Math.random() * 8) + 5;
            if (this.progress >= 100) {
                this.progress = 100;
                clearInterval(this.interval);
                
                actionArea.classList.remove('hidden');
                
                const finalLog = document.createElement('div');
                finalLog.className = 'text-primary font-bold mt-2';
                finalLog.innerHTML = `> SCAN COMPLETE.<br>> BADGE EARNED: [${analysis.title.toUpperCase()}]<br>> GRADE LEVEL: ${analysis.rating}`;
                logTerminal.appendChild(finalLog);
                logTerminal.scrollTop = logTerminal.scrollHeight;
            }

            progressFill.style.width = `${this.progress}%`;
            scanPct.innerText = `${this.progress}%`;

            const totalSteps = this.scanLogs.length;
            const targetLogIndex = Math.floor((this.progress / 100) * totalSteps);
            while (this.logIndex < targetLogIndex && this.logIndex < totalSteps) {
                const logItem = document.createElement('div');
                logItem.className = 'text-on-surface-variant/70';
                logItem.innerText = `> ${this.scanLogs[this.logIndex]}`;
                logTerminal.appendChild(logItem);
                this.logIndex++;
                logTerminal.scrollTop = logTerminal.scrollHeight;
            }
        }, 100);

        const proceedBtn = document.getElementById('btn-proceed');
        if (proceedBtn) {
            proceedBtn.addEventListener('click', () => {
                this.router.navigate('intelligence');
            });
        }
    }

    unmount() {
        if (this.interval) {
            clearInterval(this.interval);
        }
    }

    calculateV2Scores(data) {
        const sliders = data.sliders || { confidence: 50, discipline: 50, patience: 50, focus: 50, socialSkills: 50, ego: 50, stability: 50 };
        const lifestyle = data.lifestyle || [];
        const screenTime = data.screenTime || 6;
        const unfinished = data.unfinishedProjects || 3;

        // 1. Confidence Score
        let confidenceScore = Math.round(sliders.confidence * 0.8 + sliders.ego * 0.2);

        // 2. Discipline Score
        let disciplineScore = Math.round(sliders.discipline);
        if (lifestyle.includes('procrastinate')) disciplineScore -= 15;
        if (lifestyle.includes('late-nights') || lifestyle.includes('sleeper')) disciplineScore -= 5;
        disciplineScore = Math.max(5, Math.min(99, disciplineScore));

        // 3. Focus Score
        let focusScore = Math.round(sliders.focus);
        if (lifestyle.includes('doomscroll')) focusScore -= 20;
        if (screenTime > 8) focusScore -= 10;
        focusScore = Math.max(5, Math.min(99, focusScore));

        // 4. Delusion Score
        let delusionScore = Math.round((sliders.ego * 0.7 + sliders.confidence * 0.3));
        if (data.biggestDream && data.biggestDream.length > 5) delusionScore += 10;
        if (lifestyle.includes('course')) delusionScore += 10;
        delusionScore = Math.max(10, Math.min(99, delusionScore));

        // 5. Execution Score
        let executionScore = Math.round(disciplineScore * 0.6 + focusScore * 0.4);
        if (unfinished > 5) executionScore -= 15;
        executionScore = Math.max(5, Math.min(99, executionScore));

        // 6. Main Character Syndrome
        let mainCharacterSyndrome = Math.round((sliders.ego * 0.6 + sliders.socialSkills * 0.4));
        if (lifestyle.includes('doomscroll') || lifestyle.includes('netflix')) mainCharacterSyndrome += 10;
        if (data.instagramHours > 4) mainCharacterSyndrome += 15;
        mainCharacterSyndrome = Math.max(5, Math.min(99, mainCharacterSyndrome));

        // 7. Excuse Generation Index
        let excuseScore = Math.round((100 - disciplineScore) * 0.7 + (100 - focusScore) * 0.3);
        if (lifestyle.includes('procrastinate')) excuseScore += 15;
        excuseScore = Math.max(10, Math.min(99, excuseScore));

        // 8. Overthinking Index
        let overthinkingIndex = Math.round((100 - sliders.stability) * 0.7 + (100 - focusScore) * 0.3);
        if (lifestyle.includes('doomscroll') || screenTime > 9) overthinkingIndex += 15;
        overthinkingIndex = Math.max(5, Math.min(99, overthinkingIndex));

        // Map user to V2 custom badge
        let title = "Productivity Survivor";
        let rating = "D+";

        if (excuseScore > 75) {
            title = "Excuse Master";
            rating = "F";
        } else if (lifestyle.includes('procrastinate') && excuseScore > 65) {
            title = "Legendary Procrastinator";
            rating = "F-";
        } else if (lifestyle.includes('gym') && disciplineScore < 45) {
            title = "Gym Ghost";
            rating = "D-";
        } else if (lifestyle.includes('course')) {
            title = "Course Collector";
            rating = "D";
        } else {
            title = "Productivity Survivor";
            rating = "C";
        }

        // Fetch verdict based on badge and lang
        const lang = this.store.state.roastLanguage || 'en';
        const verdict = this.store.getVerdictText(title, lang);

        return {
            analysisScores: {
                confidenceScore,
                disciplineScore,
                focusScore,
                delusionScore,
                executionScore,
                mainCharacterSyndrome,
                excuseScore,
                overthinkingIndex
            },
            rating,
            title,
            verdict
        };
    }
}
