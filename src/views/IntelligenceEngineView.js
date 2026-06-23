import { BaseView } from './BaseView.js';

export class IntelligenceEngineView extends BaseView {
    constructor(container, store, router) {
        super(container, store, router);
        this.typingInterval = null;
    }

    render() {
        const currentIntensity = this.store.state.roastIntensity || 'burn';
        const currentGender = this.store.state.voiceGender || 'male';
        const currentStyle = this.store.state.voiceStyle || 'savage';

        const voiceStyles = [
            { id: 'friendly', name: 'Friendly Narrator' },
            { id: 'standup', name: 'Stand Up Comedian' },
            { id: 'savage', name: 'Savage Commentator' },
            { id: 'cricket', name: 'Cricket Commentator' },
            { id: 'bollywood', name: 'Bollywood Trailer Voice' },
            { id: 'corporate', name: 'Corporate HR Voice' },
            { id: 'professor', name: 'Professor Voice' }
        ];

        this.container.innerHTML = `
            <div class="relative w-full max-w-2xl mx-auto px-gutter py-12 flex flex-col justify-center flex-grow z-10 crt-screen">
                <div class="glass-card p-8 rounded-xl border border-white/10">
                    <h2 class="text-2xl font-bold font-headline-md text-white mb-2 uppercase">V2 Roast Compiler</h2>
                    <p class="text-xs text-on-surface-variant mb-6">Select the intensity, audio voice gender, and commentator style.</p>

                    <!-- Tone / Intensity Selector -->
                    <div class="mb-6 space-y-2">
                        <label class="block text-xs font-label-mono text-on-surface-variant/80 uppercase tracking-wider">Select Burn Intensity</label>
                        <div class="grid grid-cols-3 gap-3" id="intensity-select">
                            <label class="border ${currentIntensity === 'mild' ? 'border-primary bg-primary/5' : 'border-white/10 bg-surface/5'} rounded p-2.5 flex flex-col items-center cursor-pointer hover:border-primary/40 select-none text-center">
                                <input type="radio" name="intensity" value="mild" ${currentIntensity === 'mild' ? 'checked' : ''} class="hidden">
                                <span class="font-bold text-white text-xs">Level 1: Mild</span>
                            </label>
                            <label class="border ${currentIntensity === 'burn' ? 'border-primary bg-primary/5' : 'border-white/10 bg-surface/5'} rounded p-2.5 flex flex-col items-center cursor-pointer hover:border-primary/40 select-none text-center">
                                <input type="radio" name="intensity" value="burn" ${currentIntensity === 'burn' ? 'checked' : ''} class="hidden">
                                <span class="font-bold text-white text-xs">Level 2: Savage</span>
                            </label>
                            <label class="border ${currentIntensity === 'obliteration' ? 'border-error bg-error/5' : 'border-white/10 bg-surface/5'} rounded p-2.5 flex flex-col items-center cursor-pointer hover:border-primary/40 select-none text-center">
                                <input type="radio" name="intensity" value="obliteration" ${currentIntensity === 'obliteration' ? 'checked' : ''} class="hidden">
                                <span class="font-bold text-error text-xs">Level 3: Obliterate</span>
                            </label>
                        </div>
                    </div>

                    <!-- Voice Settings -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <!-- Gender Selection -->
                        <div class="space-y-2">
                            <label class="block text-xs font-label-mono text-on-surface-variant/80 uppercase tracking-wider">Voice Gender</label>
                            <div class="grid grid-cols-2 gap-3" id="gender-select">
                                <label class="border ${currentGender === 'male' ? 'border-primary bg-primary/5' : 'border-white/10 bg-surface/5'} rounded p-2 flex items-center justify-center gap-1.5 cursor-pointer hover:border-primary/45">
                                    <input type="radio" name="gender" value="male" ${currentGender === 'male' ? 'checked' : ''} class="hidden">
                                    <span class="material-symbols-outlined text-sm text-primary">man</span>
                                    <span class="text-xs text-white font-bold">Male</span>
                                </label>
                                <label class="border ${currentGender === 'female' ? 'border-primary bg-primary/5' : 'border-white/10 bg-surface/5'} rounded p-2 flex items-center justify-center gap-1.5 cursor-pointer hover:border-primary/45">
                                    <input type="radio" name="gender" value="female" ${currentGender === 'female' ? 'checked' : ''} class="hidden">
                                    <span class="material-symbols-outlined text-sm text-primary">woman</span>
                                    <span class="text-xs text-white font-bold">Female</span>
                                </label>
                            </div>
                        </div>

                        <!-- Voice Style Selection -->
                        <div class="space-y-2">
                            <label for="select-style" class="block text-xs font-label-mono text-on-surface-variant/80 uppercase tracking-wider">Voice Style</label>
                            <select id="select-style" class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-xs text-white focus:border-primary focus:ring-0 focus:outline-none">
                                ${voiceStyles.map(s => `
                                    <option value="${s.id}" ${currentStyle === s.id ? 'selected' : ''}>${s.name}</option>
                                `).join('')}
                            </select>
                        </div>
                    </div>

                    <!-- Terminal Output Box -->
                    <div class="bg-black border border-white/10 rounded p-4 font-mono text-xs text-primary-fixed-dim/90 relative shadow-[inset_0_0_15px_rgba(0,0,0,0.8)]">
                        <div class="flex items-center justify-between border-b border-white/5 pb-2 mb-3 text-[10px] text-on-surface-variant/60">
                            <span>TERMINAL // ROAST_COMPILER_V2.SH</span>
                            <span id="compiler-status" class="text-primary font-bold">READY</span>
                        </div>
                        <div class="h-44 overflow-y-auto custom-scroll leading-relaxed" id="roast-box">
                            <div class="text-on-surface-variant/40">> Configure parameters and deploy protocol...</div>
                        </div>
                    </div>

                    <!-- Compile & Finish Button -->
                    <div class="mt-6 flex gap-4">
                        <button id="btn-fire" class="flex-grow py-3.5 bg-gradient-to-r from-primary to-inverse-primary text-background font-bold rounded shadow-[0_0_20px_rgba(221,183,255,0.2)] hover:shadow-[0_0_35px_rgba(221,183,255,0.4)] transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider">
                            Deploy Burn Protocol <span class="material-symbols-outlined text-sm">local_fire_department</span>
                        </button>
                        <button id="btn-report" class="flex-grow py-3.5 bg-surface border border-white/15 text-white hover:border-primary/50 font-bold rounded transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider hidden">
                            Inspect V2 Report Card <span class="material-symbols-outlined text-sm">assignment</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    mount() {
        // Intensity selector radio style toggle
        const intensityLabels = document.querySelectorAll('#intensity-select label');
        intensityLabels.forEach(label => {
            const input = label.querySelector('input');
            input.addEventListener('change', () => {
                intensityLabels.forEach(l => {
                    l.classList.remove('border-primary', 'bg-primary/5', 'border-error', 'bg-error/5');
                    l.classList.add('border-white/10', 'bg-surface/5');
                });
                if (input.checked) {
                    this.store.setState({ roastIntensity: input.value });
                    if (input.value === 'obliteration') {
                        label.classList.remove('border-white/10', 'bg-surface/5');
                        label.classList.add('border-error', 'bg-error/5');
                    } else {
                        label.classList.remove('border-white/10', 'bg-surface/5');
                        label.classList.add('border-primary', 'bg-primary/5');
                    }
                }
            });
        });

        // Gender selector radio style toggle
        const genderLabels = document.querySelectorAll('#gender-select label');
        genderLabels.forEach(label => {
            const input = label.querySelector('input');
            input.addEventListener('change', () => {
                genderLabels.forEach(l => {
                    l.classList.remove('border-primary', 'bg-primary/5');
                    l.classList.add('border-white/10', 'bg-surface/5');
                });
                if (input.checked) {
                    label.classList.remove('border-white/10', 'bg-surface/5');
                    label.classList.add('border-primary', 'bg-primary/5');
                    this.store.setState({ voiceGender: input.value });
                }
            });
        });

        // Style dropdown selection
        const styleDropdown = document.getElementById('select-style');
        if (styleDropdown) {
            styleDropdown.addEventListener('change', (e) => {
                this.store.setState({ voiceStyle: e.target.value });
            });
        }

        const btnFire = document.getElementById('btn-fire');
        const btnReport = document.getElementById('btn-report');
        const statusEl = document.getElementById('compiler-status');
        const roastBox = document.getElementById('roast-box');

        if (btnFire) {
            btnFire.addEventListener('click', () => {
                btnFire.disabled = true;
                btnFire.classList.add('opacity-50', 'cursor-not-allowed');
                statusEl.innerText = "ROASTING...";
                statusEl.className = "text-error animate-pulse font-bold";

                const mode = this.store.state.roastMode || 'savage';
                const lang = this.store.state.roastLanguage || 'en';
                const roastText = this.store.generateRoastText(mode, lang);

                // Save generated roast in store
                this.store.setState({ generatedRoast: roastText });

                // Run typewriter effect
                this.typewrite(roastBox, roastText, () => {
                    statusEl.innerText = "COMPLETE";
                    statusEl.className = "text-emerald-400 font-bold";
                    btnReport.classList.remove('hidden');
                    btnFire.classList.add('hidden');

                    const name = this.store.state.profileData.name || "Victim";
                    const cringe = this.store.state.analysisScores.excuseScore;
                    const rating = this.store.state.rating;
                    const title = this.store.state.title;
                    const verdict = this.store.state.verdict;

                    // Automatically log entry to general leaderboard
                    this.store.addLeaderboardEntry(name, cringe, rating, title);

                    // Log history entry in dashboard
                    this.store.addHistoryEntry(name, mode, lang, this.store.state.analysisScores, roastText, verdict, title, rating);
                });
            });
        }

        if (btnReport) {
            btnReport.addEventListener('click', () => {
                this.router.navigate('report');
            });
        }
    }

    unmount() {
        if (this.typingInterval) {
            clearInterval(this.typingInterval);
        }
    }

    typewrite(container, text, callback) {
        container.innerHTML = '>';
        let index = 0;
        const speed = this.store.state.roastIntensity === 'obliteration' ? 12 : 20;

        this.typingInterval = setInterval(() => {
            if (index < text.length) {
                const char = text.charAt(index);
                if (char === '\n') {
                    container.innerHTML += '<br>> ';
                } else {
                    container.innerHTML += char;
                }
                index++;
                container.scrollTop = container.scrollHeight;
            } else {
                clearInterval(this.typingInterval);
                container.innerHTML += '<span class="terminal-cursor"></span>';
                if (callback) callback();
            }
        }, speed);
    }
}
