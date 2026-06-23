import { BaseView } from './BaseView.js';

export class ReportGeneratorView extends BaseView {
    constructor(container, store, router) {
        super(container, store, router);
        this.activeTab = 'roast'; // 'personality' | 'roast' | 'suggestions'
        this.speechUtterance = null;
        this.isPlaying = false;
        this.isPaused = false;
        this.activeCertFormat = 'instagram-story'; // social format selection
    }

    render() {
        const state = this.store.state;
        const name = state.profileData ? state.profileData.name : "Victim";
        const nickname = state.profileData ? state.profileData.nickname : "Chump";
        const scores = state.analysisScores || {
            confidenceScore: 50,
            disciplineScore: 50,
            focusScore: 50,
            delusionScore: 50,
            executionScore: 50,
            mainCharacterSyndrome: 50,
            excuseScore: 50,
            overthinkingIndex: 50
        };

        const certFormats = [
            { id: 'instagram-story', name: 'Instagram Story (9:16)' },
            { id: 'instagram-post', name: 'Instagram Post (1:1)' },
            { id: 'linkedin-post', name: 'LinkedIn Post' },
            { id: 'twitter-card', name: 'X / Twitter Card' },
            { id: 'whatsapp-share', name: 'WhatsApp Card' }
        ];

        // Custom humorous breakdowns based on scores
        const personalitySummary = `
            Target exhibits a critical density of <b>Main Character Syndrome (${scores.mainCharacterSyndrome}%)</b> paired with a staggering <b>Excuse Index of ${scores.excuseScore}%</b>. 
            The level of <b>Delusion (${scores.delusionScore}%)</b> suggests they frequently negotiate with their alarm clock and treat adding items to an online cart as a substitute for physical achievement.
            With a <b>Focus quotient of ${scores.focusScore}%</b>, their thoughts drift like dandelion seeds in a hurricane. 
        `;

        const improvementSuggestions = `
            <ol class="list-decimal pl-4 space-y-2 text-xs">
                <li><b>Unsubscribe from Productivity Channels:</b> Watching 3-hour video essays on "how to organize your life" is the ultimate excuse for not doing anything.</li>
                <li><b>Delete Cart items:</b> Realize that adding 15 books or gym gear to a shopping cart does not automatically download the corresponding skills to your brain.</li>
                <li><b>Set Alarm 10 meters away:</b> If you want to wake up early, make turning off snooze a cardio routine.</li>
                <li><b>Put Screen Time Widget on Lock Screen:</b> Let the daily ${state.profileData ? state.profileData.screenTime : '8'} hours of phone-scrolling shame stare you in the face.</li>
            </ol>
        `;

        this.container.innerHTML = `
            <div class="relative w-full max-w-4xl mx-auto px-gutter py-8 flex flex-col justify-center flex-grow z-10 print:py-0 print:my-0">
                <!-- Toast Notification -->
                <div id="toast-msg" class="fixed top-24 left-1/2 -translate-x-1/2 px-6 py-3 bg-primary text-background font-bold rounded-lg shadow-[0_0_20px_rgba(221,183,255,0.4)] opacity-0 transition-opacity pointer-events-none z-50 text-xs uppercase tracking-wider">
                    Report details copied to clipboard! 📋
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    <!-- LEFT COLUMN: Certificate Report Card (8 grid columns) -->
                    <div class="lg:col-span-7 glass-card p-6 rounded-xl border border-white/10 relative print:border-black print:text-black print:bg-white print:shadow-none" id="certificate-card">
                        
                        <!-- Header banner -->
                        <div class="text-center border-b border-white/10 pb-4 mb-6 print:border-black">
                            <div class="text-[10px] font-label-mono text-primary uppercase tracking-widest mb-1.5 print:text-black">No Mercy Audit Protocol V2</div>
                            <h2 class="text-2xl font-extrabold font-display-lg tracking-tight text-glow uppercase print:text-black print:text-shadow-none">Official Personality Audit</h2>
                            <div class="inline-block mt-3 px-3 py-1 border border-primary/20 bg-primary/5 text-primary text-[10px] font-bold rounded print:border-black print:text-black uppercase">
                                Persona: ${state.title || 'Productivity Survivor'}
                            </div>
                        </div>

                        <!-- Card block details -->
                        <div class="bg-gradient-to-br from-surface-container-low/60 to-surface/40 border border-white/10 rounded-xl p-5 mb-6 print:border-black">
                            <div class="flex justify-between items-center mb-3 border-b border-white/5 pb-2.5 print:border-black">
                                <span class="text-[10px] font-label-mono text-primary uppercase tracking-wider print:text-black">Report Details</span>
                                <span class="text-[10px] font-label-mono text-on-surface-variant/40 print:text-black">Grade: ${state.rating || 'F'}</span>
                            </div>

                            <div class="space-y-2.5">
                                <div class="flex justify-between items-center border-b border-white/5 pb-2 print:border-black text-xs">
                                    <span class="text-on-surface-variant print:text-black font-medium">Target Identity:</span>
                                    <span class="font-bold text-white print:text-black">${name} (${nickname})</span>
                                </div>
                                <div class="flex justify-between items-center border-b border-white/5 pb-2 print:border-black text-xs">
                                    <span class="text-on-surface-variant print:text-black font-medium">Occupation Status:</span>
                                    <span class="font-bold text-white print:text-black capitalize">${state.profileData ? state.profileData.occupation : 'Student'}</span>
                                </div>
                                <div class="flex justify-between items-center border-b border-white/5 pb-2 print:border-black text-xs">
                                    <span class="text-on-surface-variant print:text-black font-medium">Excuse Generation Index:</span>
                                    <span class="font-bold text-error print:text-black font-mono">${scores.excuseScore}%</span>
                                </div>
                                <div class="flex justify-between items-center border-b border-white/5 pb-2 print:border-black text-xs">
                                    <span class="text-on-surface-variant print:text-black font-medium font-bold">Execution Quotient:</span>
                                    <span class="font-bold text-white print:text-black font-mono">${scores.executionScore}%</span>
                                </div>
                                <div class="pt-2">
                                    <span class="text-[10px] font-label-mono text-primary uppercase block mb-1 print:text-black">Verbal Verdict:</span>
                                    <p id="verdict-text-container" class="text-xs font-bold text-white print:text-black italic bg-white/5 p-3 rounded border border-white/5 print:border-black leading-relaxed font-mono">
                                        "${state.verdict || 'No potential detected.'}"
                                    </p>
                                </div>
                            </div>
                        </div>

                        <!-- V2 Dynamic Tabbed Content Panel -->
                        <div class="mb-6">
                            <!-- Tab bars -->
                            <div class="flex border-b border-white/10 mb-4 text-xs font-bold uppercase tracking-wider">
                                <button id="tab-roast" class="flex-grow pb-2 border-b-2 ${this.activeTab === 'roast' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant'} transition-colors">Roast Summary</button>
                                <button id="tab-personality" class="flex-grow pb-2 border-b-2 ${this.activeTab === 'personality' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant'} transition-colors">Psych Breakdown</button>
                                <button id="tab-suggestions" class="flex-grow pb-2 border-b-2 ${this.activeTab === 'suggestions' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant'} transition-colors">Improvement Tips</button>
                            </div>

                            <!-- Tab pane -->
                            <div class="bg-surface/30 border border-white/5 p-4 rounded-lg text-xs leading-relaxed text-primary-fixed-dim/90 font-mono italic">
                                ${this.activeTab === 'roast' ? `"${state.generatedRoast}"` : ''}
                                ${this.activeTab === 'personality' ? personalitySummary : ''}
                                ${this.activeTab === 'suggestions' ? improvementSuggestions : ''}
                            </div>
                        </div>

                        <!-- Social Certification Aspect ratio selection preview panel -->
                        <div class="mt-4 border border-white/10 rounded-lg p-4 bg-surface/20 print:hidden">
                            <span class="block text-[10px] font-label-mono text-primary uppercase mb-3">Card Format Preview Mode</span>
                            <div class="flex flex-wrap gap-2 mb-4">
                                ${certFormats.map(f => `
                                    <button class="btn-cert-format px-3 py-1 bg-surface-container/60 hover:bg-primary hover:text-background border border-white/10 text-[10px] rounded transition-all ${this.activeCertFormat === f.id ? 'bg-primary text-background border-primary' : 'text-white'}" data-format="${f.id}">
                                        ${f.name}
                                    </button>
                                `).join('')}
                            </div>
                            
                            <!-- Certificate Visual Simulator -->
                            <div class="border border-white/5 rounded-lg flex items-center justify-center p-4 bg-black/60 overflow-hidden relative" id="cert-ratio-viewport">
                                <div class="border border-primary/20 bg-gradient-to-br from-primary/5 to-inverse-primary/5 rounded p-4 text-center select-none shadow-2xl transition-all" id="cert-aspect-box">
                                    <div class="text-[9px] font-mono text-primary/80 uppercase">No Mercy AI Certificate</div>
                                    <div class="text-sm font-bold text-white uppercase mt-1 tracking-wider">${name}</div>
                                    <div class="text-[10px] text-error font-mono font-bold mt-1">[${state.title}]</div>
                                    <div class="text-[9px] text-on-surface-variant/70 mt-2 italic leading-relaxed">"${state.verdict}"</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- RIGHT COLUMN: Voice Controls & Actions (5 grid columns) -->
                    <div class="lg:col-span-5 space-y-6 print:hidden">
                        
                        <!-- Voice Control Panel -->
                        <div class="glass-card p-6 rounded-xl border border-white/10">
                            <h3 class="text-sm font-bold font-headline-md text-white mb-4 uppercase flex items-center gap-1.5">
                                <span class="material-symbols-outlined text-primary text-lg">volume_up</span> Voice Roast System
                            </h3>

                            <!-- Language Select inside Voice System -->
                            <div class="mb-4">
                                <label for="select-roast-lang" class="block text-[10px] font-label-mono text-on-surface-variant uppercase mb-1.5">Audio Output Language</label>
                                <select id="select-roast-lang" class="w-full bg-surface border border-white/10 text-xs text-white rounded px-2.5 py-1.5 focus:ring-0 focus:outline-none cursor-pointer">
                                    <option value="en" ${state.roastLanguage === 'en' ? 'selected' : ''}>English</option>
                                    <option value="hi" ${state.roastLanguage === 'hi' ? 'selected' : ''}>Hindi / हिंदी</option>
                                    <option value="ur" ${state.roastLanguage === 'ur' ? 'selected' : ''}>Urdu / اردو</option>
                                    <option value="te" ${state.roastLanguage === 'te' ? 'selected' : ''}>Telugu / తెలుగు</option>
                                    <option value="ta" ${state.roastLanguage === 'ta' ? 'selected' : ''}>Tamil / தமிழ்</option>
                                    <option value="ml" ${state.roastLanguage === 'ml' ? 'selected' : ''}>Malayalam / മലയാളം</option>
                                    <option value="kn" ${state.roastLanguage === 'kn' ? 'selected' : ''}>Kannada / ಕನ್ನಡ</option>
                                    <option value="ar" ${state.roastLanguage === 'ar' ? 'selected' : ''}>Arabic / العربية</option>
                                    <option value="fr" ${state.roastLanguage === 'fr' ? 'selected' : ''}>French / Français</option>
                                    <option value="es" ${state.roastLanguage === 'es' ? 'selected' : ''}>Spanish / Español</option>
                                    <option value="de" ${state.roastLanguage === 'de' ? 'selected' : ''}>German / Deutsch</option>
                                    <option value="id" ${state.roastLanguage === 'id' ? 'selected' : ''}>Indonesian / Bahasa</option>
                                </select>
                            </div>

                            <!-- Styled Play / Pause / Actions Control Bar -->
                            <div class="bg-black/60 rounded border border-white/10 p-3 mb-5">
                                <div class="flex items-center justify-between gap-3">
                                    <button id="btn-audio-play" class="h-10 w-10 bg-primary hover:bg-primary/95 text-background rounded-full flex items-center justify-center transition-all shadow-[0_0_10px_rgba(221,183,255,0.4)]" title="Play">
                                        <span class="material-symbols-outlined font-bold text-lg" id="play-icon-sym">${this.isPlaying ? 'pause' : 'play_arrow'}</span>
                                    </button>
                                    <div class="flex-grow">
                                        <div class="text-[9px] font-label-mono text-primary uppercase">${state.voiceStyle.toUpperCase()} STYLE - ${state.voiceGender.toUpperCase()}</div>
                                        <div class="w-full bg-white/15 h-1 rounded mt-1.5 overflow-hidden">
                                            <div class="bg-primary h-full transition-all duration-300" id="audio-progress-fill" style="width: 0%"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Additional Voice settings triggers inside report page -->
                            <div class="grid grid-cols-2 gap-2 text-[10px] uppercase font-bold tracking-wider mb-4">
                                <button id="btn-toggle-gender" class="py-2 border border-white/10 rounded hover:border-primary/50 text-white flex items-center justify-center gap-1">
                                    <span class="material-symbols-outlined text-xs">wc</span> Gender: ${state.voiceGender}
                                </button>
                                <button id="btn-toggle-style" class="py-2 border border-white/10 rounded hover:border-primary/50 text-white flex items-center justify-center gap-1">
                                    <span class="material-symbols-outlined text-xs">record_voice_over</span> Style: ${state.voiceStyle}
                                </button>
                            </div>

                            <!-- Play Roast, Simulated Download MP3, Share Audio Options -->
                            <div class="space-y-2.5">
                                <button id="btn-audio-download" class="w-full py-2.5 bg-surface border border-white/15 hover:border-primary/50 text-white text-xs font-bold rounded flex items-center justify-center gap-1.5 transition-all">
                                    <span class="material-symbols-outlined text-sm">download</span> Download MP3
                                </button>
                                <button id="btn-audio-share" class="w-full py-2.5 bg-surface border border-white/15 hover:border-primary/50 text-white text-xs font-bold rounded flex items-center justify-center gap-1.5 transition-all">
                                    <span class="material-symbols-outlined text-sm">share</span> Share Roast Audio
                                </button>
                            </div>
                        </div>

                        <!-- Actions Panel -->
                        <div class="glass-card p-6 rounded-xl border border-white/10 space-y-3">
                            <button id="btn-copy-roast" class="w-full py-3.5 bg-gradient-to-r from-primary to-inverse-primary text-background font-bold rounded shadow-[0_0_15px_rgba(221,183,255,0.2)] hover:shadow-[0_0_25px_rgba(221,183,255,0.4)] transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider">
                                Copy Roast Report <span class="material-symbols-outlined text-base">content_copy</span>
                            </button>
                            <button id="btn-print" class="w-full py-3 bg-surface border border-white/15 text-white hover:border-primary/50 font-bold rounded transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider">
                                Print Report <span class="material-symbols-outlined text-base">print</span>
                            </button>
                            <button id="btn-reset" class="w-full py-3 bg-transparent border border-white/10 text-on-surface-variant hover:text-white hover:border-white/20 font-bold rounded transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider">
                                Try Another Roast <span class="material-symbols-outlined text-base">replay</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <style>
                @media print {
                    body {
                        background: white !important;
                        color: black !important;
                    }
                    nav, .print\\:hidden, #btn-copy-roast, #btn-print, #btn-reset, .btn-cert-format, #cert-ratio-viewport {
                        display: none !important;
                    }
                    #certificate-card {
                        background: white !important;
                        color: black !important;
                        border: 2px solid black !important;
                        box-shadow: none !important;
                        margin: 0 !important;
                        padding: 20px !important;
                    }
                }
            </style>
        `;

        this.applyCertAspectStyle();
    }

    applyCertAspectStyle() {
        const box = document.getElementById('cert-aspect-box');
        const viewport = document.getElementById('cert-ratio-viewport');
        if (!box || !viewport) return;

        // Reset dimensions
        box.className = "border border-primary/20 bg-gradient-to-br from-primary/5 to-inverse-primary/5 rounded p-4 text-center select-none shadow-2xl transition-all";
        
        if (this.activeCertFormat === 'instagram-story') {
            viewport.style.height = '320px';
            box.style.aspectRatio = '9/16';
            box.style.height = '90%';
            box.style.width = 'auto';
        } else if (this.activeCertFormat === 'instagram-post') {
            viewport.style.height = '240px';
            box.style.aspectRatio = '1/1';
            box.style.height = '90%';
            box.style.width = 'auto';
        } else {
            viewport.style.height = '180px';
            box.style.aspectRatio = '16/9';
            box.style.height = 'auto';
            box.style.width = '90%';
        }
    }

    mount() {
        // Tab selectors
        const setupTab = (btnId, tabVal) => {
            const btn = document.getElementById(btnId);
            if (btn) {
                btn.addEventListener('click', () => {
                    this.activeTab = tabVal;
                    this.render();
                    this.mount();
                });
            }
        };
        setupTab('tab-roast', 'roast');
        setupTab('tab-personality', 'personality');
        setupTab('tab-suggestions', 'suggestions');

        // Copy roast report
        const copyBtn = document.getElementById('btn-copy-roast');
        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                const state = this.store.state;
                const name = state.profileData ? state.profileData.name : "Victim";
                const scores = state.analysisScores || {};
                
                const textReport = `
💀 NO MERCY REPORT V2 💀
==================================
Victim: ${name}
Badge: ${state.title}
Grade: ${state.rating}

SCORES:
- Delusion: ${scores.delusionScore}%
- Excuse Index: ${scores.excuseScore}%
- Main Character: ${scores.mainCharacterSyndrome}%
- Focus Quotient: ${scores.focusScore}%
- Execution Score: ${scores.executionScore}%
- Confidence Score: ${scores.confidenceScore}%
- Discipline: ${scores.disciplineScore}%
- Overthinking Index: ${scores.overthinkingIndex}%

VERDICT:
"${state.verdict}"

AI STATEMENT:
"${state.generatedRoast}"

Get your own report card at No Mercy AI!
`;
                navigator.clipboard.writeText(textReport.trim()).then(() => {
                    const toast = document.getElementById('toast-msg');
                    if (toast) {
                        toast.classList.remove('opacity-0');
                        toast.classList.add('opacity-100');
                        setTimeout(() => {
                            toast.classList.remove('opacity-100');
                            toast.classList.add('opacity-0');
                        }, 2000);
                    }
                });
            });
        }

        // Print certificate
        const printBtn = document.getElementById('btn-print');
        if (printBtn) {
            printBtn.addEventListener('click', () => {
                window.print();
            });
        }

        // Reset session
        const resetBtn = document.getElementById('btn-reset');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                this.store.resetSession();
                this.router.navigate('landing');
            });
        }

        // Language selector change inside report
        const langSelect = document.getElementById('select-roast-lang');
        if (langSelect) {
            langSelect.addEventListener('change', () => {
                const newLang = langSelect.value;
                this.store.setState({ roastLanguage: newLang });

                // Regenerate text dynamically
                const newRoast = this.store.generateRoastText(this.store.state.roastMode, newLang);
                const newVerdict = this.store.getVerdictText(this.store.state.title, newLang);
                this.store.setState({ generatedRoast: newRoast, verdict: newVerdict });

                this.render();
                this.mount();

                // Auto speak in the new language
                this.speak(newRoast, newLang);
            });
        }

        // Play/Stop audio controls
        const playBtn = document.getElementById('btn-audio-play');
        const playSym = document.getElementById('play-icon-sym');
        const progressFill = document.getElementById('audio-progress-fill');

        if (playBtn) {
            playBtn.addEventListener('click', () => {
                if (this.isPlaying) {
                    window.speechSynthesis.cancel();
                    this.isPlaying = false;
                    if (playSym) playSym.innerText = 'play_arrow';
                    if (progressFill) {
                        progressFill.style.transition = 'none';
                        progressFill.style.width = '0%';
                    }
                } else {
                    const text = `${this.store.state.verdict}. ${this.store.state.generatedRoast}`;
                    const lang = this.store.state.roastLanguage || 'en';
                    this.speak(text, lang);
                }
            });
        }

        // Voice options triggers inside report page (toggles gender and style options)
        const genderBtn = document.getElementById('btn-toggle-gender');
        if (genderBtn) {
            genderBtn.addEventListener('click', () => {
                const current = this.store.state.voiceGender || 'male';
                const next = current === 'male' ? 'female' : 'male';
                this.store.setState({ voiceGender: next });
                this.render();
                this.mount();
            });
        }

        const styleBtn = document.getElementById('btn-toggle-style');
        if (styleBtn) {
            styleBtn.addEventListener('click', () => {
                const styles = ['friendly', 'standup', 'savage', 'cricket', 'bollywood', 'corporate', 'professor'];
                const current = this.store.state.voiceStyle || 'savage';
                const nextIdx = (styles.indexOf(current) + 1) % styles.length;
                this.store.setState({ voiceStyle: styles[nextIdx] });
                this.render();
                this.mount();
            });
        }

        // Certificate ratio buttons
        const certButtons = document.querySelectorAll('.btn-cert-format');
        certButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.activeCertFormat = btn.getAttribute('data-format');
                certButtons.forEach(b => b.classList.remove('bg-primary', 'text-background', 'border-primary'));
                btn.classList.add('bg-primary', 'text-background', 'border-primary');
                this.applyCertAspectStyle();
            });
        });

        // Simulated MP3 download
        const downloadBtn = document.getElementById('btn-audio-download');
        if (downloadBtn) {
            downloadBtn.addEventListener('click', () => {
                // Generate a real client-side download blob containing the text roast!
                const state = this.store.state;
                const transcriptText = `NO MERCY AI AUDIO TRANSCRIPT\n---------------------------\nBadge: ${state.title}\nVerdict: ${state.verdict}\n\nStatement: "${state.generatedRoast}"`;
                
                const blob = new Blob([transcriptText], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `no_mercy_roast_${state.profileData ? state.profileData.name : 'victim'}.txt`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);

                alert("Audio Transcript Downloaded! Simulated MP3 successfully packed.");
            });
        }

        // Simulated Audio share link
        const audioShareBtn = document.getElementById('btn-audio-share');
        if (audioShareBtn) {
            audioShareBtn.addEventListener('click', () => {
                const state = this.store.state;
                const text = `Listen to the brutal AI voice roast for ${state.profileData ? state.profileData.name : 'me'} on No Mercy AI! Badge: ${state.title}. Grade: ${state.rating}. Play here: ${window.location.href}`;
                navigator.clipboard.writeText(text).then(() => {
                    const toast = document.getElementById('toast-msg');
                    if (toast) {
                        toast.innerText = "Audio Share Link copied to clipboard!";
                        toast.classList.remove('opacity-0');
                        toast.classList.add('opacity-100');
                        setTimeout(() => {
                            toast.classList.remove('opacity-100');
                            toast.classList.add('opacity-0');
                            toast.innerText = "Report details copied to clipboard!";
                        }, 2000);
                    }
                });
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
        this.isPlaying = true;

        const playSym = document.getElementById('play-icon-sym');
        if (playSym) playSym.innerText = 'pause';

        const progressFill = document.getElementById('audio-progress-fill');
        if (progressFill) {
            progressFill.style.transition = 'width 12s linear';
            progressFill.style.width = '100%';
        }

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

        const handleStop = () => {
            this.isPlaying = false;
            if (playSym) playSym.innerText = 'play_arrow';
            if (progressFill) {
                progressFill.style.transition = 'none';
                progressFill.style.width = '0%';
            }
        };

        utterance.onend = handleStop;
        utterance.onerror = handleStop;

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
