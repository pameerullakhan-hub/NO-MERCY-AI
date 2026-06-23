import { BaseView } from './BaseView.js';

export class UserDashboardView extends BaseView {
    constructor(container, store, router) {
        super(container, store, router);
        this.activeSubTab = 'history'; // 'history' | 'battles' | 'badges' | 'settings'
    }

    render() {
        const state = this.store.state;
        const history = state.history || [];
        const battles = state.battles || [];
        const activeLang = state.roastLanguage || 'en';

        // Badges list & details
        const badgesConfig = [
            { id: 'Excuse Master', label: 'Excuse Master', desc: 'Excuse Index > 75%', icon: 'assignment_late' },
            { id: 'Legendary Procrastinator', label: 'Legendary Procrastinator', desc: 'Laziness/Procrastination > 75%', icon: 'snooze' },
            { id: 'Gym Ghost', label: 'Gym Ghost', desc: 'Checked Gym habit with low discipline', icon: 'fitness_center' },
            { id: 'Course Collector', label: 'Course Collector', desc: 'Checked Course Collector habit', icon: 'auto_stories' },
            { id: 'Productivity Survivor', label: 'Productivity Survivor', desc: 'Completed a roast successfully', icon: 'emoji_events' }
        ];

        // Unlocked titles in history list
        const unlockedBadges = history.map(h => h.title);
        // Always unlock "Productivity Survivor" if there is at least 1 history item
        if (history.length > 0) unlockedBadges.push("Productivity Survivor");

        this.container.innerHTML = `
            <div class="relative w-full max-w-4xl mx-auto px-gutter py-8 flex flex-col justify-center flex-grow z-10">
                <!-- Header Card -->
                <div class="glass-card p-6 rounded-xl border border-white/10 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div class="flex items-center gap-4 text-left">
                        <div class="h-16 w-16 bg-gradient-to-br from-primary to-inverse-primary rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(221,183,255,0.4)]">
                            <span class="material-symbols-outlined text-background text-3xl font-bold">person</span>
                        </div>
                        <div>
                            <h2 class="text-xl font-bold text-white uppercase">${history[0] ? history[0].name : 'Victim Profile'}</h2>
                            <p class="text-xs text-on-surface-variant/80">Global Preference: <span class="text-primary font-bold uppercase">${activeLang}</span> | Mode: <span class="text-primary font-bold uppercase">${state.roastMode}</span></p>
                        </div>
                    </div>

                    <!-- Statistics box -->
                    <div class="flex gap-6 text-center text-xs font-mono border-l border-white/10 pl-6 print:border-black">
                        <div>
                            <span class="block text-primary font-bold text-lg">${history.length}</span>
                            <span class="text-on-surface-variant/70 uppercase text-[9px]">Roasts Compiled</span>
                        </div>
                        <div>
                            <span class="block text-inverse-primary font-bold text-lg">${battles.length}</span>
                            <span class="text-on-surface-variant/70 uppercase text-[9px]">Battles Commenced</span>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
                    
                    <!-- Left Tab list navigation (1 grid column) -->
                    <div class="md:col-span-1 glass-card p-4 rounded-xl border border-white/10 flex flex-col gap-2">
                        <button id="btn-subtab-history" class="w-full text-left py-2.5 px-3 rounded text-xs font-semibold flex items-center gap-2 transition-all ${this.activeSubTab === 'history' ? 'bg-primary text-background' : 'hover:bg-white/5 text-white'}">
                            <span class="material-symbols-outlined text-sm">history</span> Roast History
                        </button>
                        <button id="btn-subtab-battles" class="w-full text-left py-2.5 px-3 rounded text-xs font-semibold flex items-center gap-2 transition-all ${this.activeSubTab === 'battles' ? 'bg-primary text-background' : 'hover:bg-white/5 text-white'}">
                            <span class="material-symbols-outlined text-sm">swords</span> Battle Logs
                        </button>
                        <button id="btn-subtab-badges" class="w-full text-left py-2.5 px-3 rounded text-xs font-semibold flex items-center gap-2 transition-all ${this.activeSubTab === 'badges' ? 'bg-primary text-background' : 'hover:bg-white/5 text-white'}">
                            <span class="material-symbols-outlined text-sm">emoji_events</span> Badges (${unlockedBadges.length ? [...new Set(unlockedBadges)].filter(b => badgesConfig.some(bc => bc.id === b)).length : 0})
                        </button>
                        <button id="btn-subtab-settings" class="w-full text-left py-2.5 px-3 rounded text-xs font-semibold flex items-center gap-2 transition-all ${this.activeSubTab === 'settings' ? 'bg-primary text-background' : 'hover:bg-white/5 text-white'}">
                            <span class="material-symbols-outlined text-sm">settings</span> Preferences
                        </button>
                    </div>

                    <!-- Right tab content panels (3 grid columns) -->
                    <div class="md:col-span-3 glass-card p-6 rounded-xl border border-white/10">
                        
                        <!-- Panel 1: Roast History -->
                        ${this.activeSubTab === 'history' ? `
                            <h3 class="text-sm font-bold text-white mb-4 uppercase">Saved Voice Roasts</h3>
                            ${history.length === 0 ? `
                                <div class="text-center py-12 text-xs text-on-surface-variant/40">
                                    <span class="material-symbols-outlined text-4xl block mb-2">history</span>
                                    No roasts generated yet. Go to Home to get roasted!
                                </div>
                            ` : `
                                <div class="space-y-4">
                                    ${history.map((h, idx) => `
                                        <div class="border border-white/5 bg-surface/20 rounded p-4 flex justify-between items-start gap-4">
                                            <div class="flex-grow">
                                                <div class="flex items-center gap-2">
                                                    <span class="text-xs font-bold text-white">${h.name}</span>
                                                    <span class="text-[9px] bg-primary/10 text-primary border border-primary/20 px-1.5 rounded uppercase font-bold">${h.title}</span>
                                                </div>
                                                <p class="text-xs text-on-surface-variant italic mt-2 leading-relaxed">"${h.roast}"</p>
                                                <div class="text-[9px] font-mono text-on-surface-variant/40 mt-3 uppercase">Date: ${h.date} | Mode: ${h.mode} | Language: ${h.language}</div>
                                            </div>
                                            <button class="btn-play-history-roast h-8 w-8 bg-primary/10 hover:bg-primary hover:text-background text-primary rounded-full flex items-center justify-center transition-all" data-roast-text="${h.verdict}. ${h.roast}" data-roast-lang="${h.language}">
                                                <span class="material-symbols-outlined text-sm">volume_up</span>
                                            </button>
                                        </div>
                                    `).join('')}
                                </div>
                            `}
                        ` : ''}

                        <!-- Panel 2: Battle Logs -->
                        ${this.activeSubTab === 'battles' ? `
                            <h3 class="text-sm font-bold text-white mb-4 uppercase">Roast Battle logs</h3>
                            ${battles.length === 0 ? `
                                <div class="text-center py-12 text-xs text-on-surface-variant/40">
                                    <span class="material-symbols-outlined text-4xl block mb-2">swords</span>
                                    No battles completed yet. Enter the Arena to compete!
                                </div>
                            ` : `
                                <div class="space-y-4">
                                    ${battles.map(b => `
                                        <div class="border border-white/5 bg-surface/20 rounded p-4">
                                            <div class="flex justify-between items-center border-b border-white/5 pb-2 mb-3">
                                                <span class="text-[9px] font-mono text-on-surface-variant/50 uppercase">Date: ${b.date}</span>
                                                <span class="text-xs font-bold text-error uppercase">Winner: ${b.winner}</span>
                                            </div>
                                            <div class="grid grid-cols-2 gap-4 text-xs font-mono">
                                                <div>
                                                    <span class="block text-on-surface-variant">${b.playerA}</span>
                                                    <span class="text-primary font-bold">Cringe Index: ${b.scoresA}%</span>
                                                </div>
                                                <div class="text-right">
                                                    <span class="block text-on-surface-variant">${b.playerB}</span>
                                                    <span class="text-primary font-bold">Cringe Index: ${b.scoresB}%</span>
                                                </div>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            `}
                        ` : ''}

                        <!-- Panel 3: Badges Collection -->
                        ${this.activeSubTab === 'badges' ? `
                            <h3 class="text-sm font-bold text-white mb-4 uppercase">Achievements & Badges</h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                ${badgesConfig.map(b => {
                                    const unlocked = unlockedBadges.includes(b.id);
                                    return `
                                        <div class="border ${unlocked ? 'border-primary/30 bg-primary/5' : 'border-white/5 bg-white/2 opacity-40'} rounded p-4 flex items-center gap-3">
                                            <div class="h-10 w-10 ${unlocked ? 'bg-primary text-background' : 'bg-white/10 text-white'} rounded-full flex items-center justify-center shadow-lg">
                                                <span class="material-symbols-outlined text-lg">${b.icon}</span>
                                            </div>
                                            <div>
                                                <span class="block text-xs font-bold text-white">${b.label}</span>
                                                <span class="text-[10px] text-on-surface-variant/80 block mt-0.5">${b.desc}</span>
                                                <span class="text-[9px] font-bold ${unlocked ? 'text-primary' : 'text-on-surface-variant/40'} uppercase mt-1 block">
                                                    ${unlocked ? '🔓 Unlocked' : '🔒 Locked'}
                                                </span>
                                            </div>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        ` : ''}

                        <!-- Panel 4: Voice & Preferences Settings -->
                        ${this.activeSubTab === 'settings' ? `
                            <h3 class="text-sm font-bold text-white mb-4 uppercase">Global Settings Preferences</h3>
                            <div class="space-y-4">
                                <div>
                                    <label for="select-global-lang" class="block text-[10px] font-label-mono text-on-surface-variant uppercase mb-1.5">Default Language</label>
                                    <select id="select-global-lang" class="w-full bg-surface border border-white/10 text-xs text-white rounded px-2.5 py-1.5 focus:outline-none">
                                        <option value="en" ${activeLang === 'en' ? 'selected' : ''}>English</option>
                                        <option value="hi" ${activeLang === 'hi' ? 'selected' : ''}>Hindi / हिंदी</option>
                                        <option value="ur" ${activeLang === 'ur' ? 'selected' : ''}>Urdu / اردو</option>
                                        <option value="te" ${activeLang === 'te' ? 'selected' : ''}>Telugu / తెలుగు</option>
                                        <option value="ta" ${activeLang === 'ta' ? 'selected' : ''}>Tamil / தமிழ்</option>
                                        <option value="ml" ${activeLang === 'ml' ? 'selected' : ''}>Malayalam / മലയാളം</option>
                                        <option value="kn" ${activeLang === 'kn' ? 'selected' : ''}>Kannada / ಕನ್ನಡ</option>
                                        <option value="ar" ${activeLang === 'ar' ? 'selected' : ''}>Arabic / العربية</option>
                                        <option value="fr" ${activeLang === 'fr' ? 'selected' : ''}>French / Français</option>
                                        <option value="es" ${activeLang === 'es' ? 'selected' : ''}>Spanish / Español</option>
                                        <option value="de" ${activeLang === 'de' ? 'selected' : ''}>German / Deutsch</option>
                                        <option value="id" ${activeLang === 'id' ? 'selected' : ''}>Indonesian / Bahasa</option>
                                    </select>
                                </div>

                                <div>
                                    <label for="select-global-gender" class="block text-[10px] font-label-mono text-on-surface-variant uppercase mb-1.5">Voice Gender</label>
                                    <select id="select-global-gender" class="w-full bg-surface border border-white/10 text-xs text-white rounded px-2.5 py-1.5 focus:outline-none">
                                        <option value="male" ${state.voiceGender === 'male' ? 'selected' : ''}>Male Voice</option>
                                        <option value="female" ${state.voiceGender === 'female' ? 'selected' : ''}>Female Voice</option>
                                    </select>
                                </div>

                                <div>
                                    <label for="select-global-style" class="block text-[10px] font-label-mono text-on-surface-variant uppercase mb-1.5">Audio style type</label>
                                    <select id="select-global-style" class="w-full bg-surface border border-white/10 text-xs text-white rounded px-2.5 py-1.5 focus:outline-none">
                                        <option value="friendly" ${state.voiceStyle === 'friendly' ? 'selected' : ''}>Friendly Narrator</option>
                                        <option value="standup" ${state.voiceStyle === 'standup' ? 'selected' : ''}>Stand Up Comedian</option>
                                        <option value="savage" ${state.voiceStyle === 'savage' ? 'selected' : ''}>Savage Commentator</option>
                                        <option value="cricket" ${state.voiceStyle === 'cricket' ? 'selected' : ''}>Cricket Commentator</option>
                                        <option value="bollywood" ${state.voiceStyle === 'bollywood' ? 'selected' : ''}>Bollywood Trailer Voice</option>
                                        <option value="corporate" ${state.voiceStyle === 'corporate' ? 'selected' : ''}>Corporate HR Voice</option>
                                        <option value="professor" ${state.voiceStyle === 'professor' ? 'selected' : ''}>Professor Voice</option>
                                    </select>
                                </div>
                            </div>
                        ` : ''}

                    </div>
                </div>
            </div>
        `;
    }

    mount() {
        const setupSubTab = (btnId, subTabVal) => {
            const btn = document.getElementById(btnId);
            if (btn) {
                btn.addEventListener('click', () => {
                    this.activeSubTab = subTabVal;
                    this.render();
                    this.mount();
                });
            }
        };
        setupSubTab('btn-subtab-history', 'history');
        setupSubTab('btn-subtab-battles', 'battles');
        setupSubTab('btn-subtab-badges', 'badges');
        setupSubTab('btn-subtab-settings', 'settings');

        // Play history voice roast buttons
        const playHistoryButtons = this.container.querySelectorAll('.btn-play-history-roast');
        playHistoryButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const text = btn.getAttribute('data-roast-text');
                const lang = btn.getAttribute('data-roast-lang');
                this.speak(text, lang);
            });
        });

        // Settings save selectors
        const globalLang = document.getElementById('select-global-lang');
        if (globalLang) {
            globalLang.addEventListener('change', (e) => {
                this.store.setState({ roastLanguage: e.target.value });
            });
        }

        const globalGender = document.getElementById('select-global-gender');
        if (globalGender) {
            globalGender.addEventListener('change', (e) => {
                this.store.setState({ voiceGender: e.target.value });
            });
        }

        const globalStyle = document.getElementById('select-global-style');
        if (globalStyle) {
            globalStyle.addEventListener('change', (e) => {
                this.store.setState({ voiceStyle: e.target.value });
            });
        }
    }

    speak(text, lang) {
        if (!('speechSynthesis' in window)) {
            console.warn("Speech Synthesis is not supported in this browser.");
            return;
        }

        if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
        }
        window.speechSynthesis.cancel();

        const locales = {
            en: 'en-US',
            hi: 'hi-IN',
            ur: 'ur-PK',
            te: 'te-IN',
            ta: 'ta-IN',
            ml: 'ml-IN',
            kn: 'kn-IN',
            ar: 'ar-AE',
            fr: 'fr-FR',
            es: 'es-ES',
            de: 'de-DE',
            id: 'id-ID'
        };

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = locales[lang] || 'en-US';

        const voices = window.speechSynthesis.getVoices();
        
        // Pitch/rate speed styles adjustments
        const style = this.store.state.voiceStyle || 'savage';
        const stylesConfig = {
            friendly: { pitch: 1.0, rate: 1.0 },
            standup: { pitch: 1.1, rate: 1.15 },
            savage: { pitch: 0.95, rate: 1.25 },
            cricket: { pitch: 1.1, rate: 1.35 },
            bollywood: { pitch: 0.75, rate: 0.85 },
            corporate: { pitch: 1.15, rate: 1.0 },
            professor: { pitch: 0.85, rate: 0.9 }
        };

        const config = stylesConfig[style] || stylesConfig['savage'];
        utterance.pitch = config.pitch;
        utterance.rate = config.rate;

        // Try to filter voice by Gender preference keyword
        const gender = this.store.state.voiceGender || 'male';
        let matchedVoice = null;
        
        if (gender === 'female') {
            matchedVoice = voices.find(v => v.lang.startsWith(utterance.lang) && 
                (v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('zira') || v.name.toLowerCase().includes('hazel') || v.name.toLowerCase().includes('google us english')));
        } else {
            matchedVoice = voices.find(v => v.lang.startsWith(utterance.lang) && 
                (v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('david') || v.name.toLowerCase().includes('google uk english male')));
        }

        if (!matchedVoice) {
            matchedVoice = voices.find(v => v.lang.startsWith(utterance.lang));
        }

        if (matchedVoice) {
            utterance.voice = matchedVoice;
        }

        setTimeout(() => {
            window.speechSynthesis.speak(utterance);
        }, 50);
    }

    unmount() {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
    }
}
