import { BaseView } from './BaseView.js';

export class LandingView extends BaseView {
    render() {
        const lang = this.store.state.roastLanguage || 'en';

        // Translation database for front page (12 languages support)
        const translations = {
            en: {
                headline: `TELL US ABOUT YOURSELF.<br class="hidden md:inline"/>WE'LL TELL YOU <span class="neon-text-gradient">WHAT'S WRONG</span> WITH YOU.`,
                subheadline: "Answer a few brutally honest questions and receive a personalized AI roast report.",
                btnGetRoasted: "Get Roasted",
                btnSample: "See Sample Roast",
                selectLanguageLabel: "Select Language:",
                sampleTitle: "Sample Roast Preview",
                sampleRoast: "You spend more time planning your sleep schedule than you do actually working. You have enough potential to succeed; the only thing missing is evidence.",
                btnListen: "Listen Aloud",
                title: "ROAST MODES"
            },
            hi: {
                headline: `अपने बारे में बताएं।<br class="hidden md:inline"/>हम बताएंगे कि आपमें <span class="neon-text-gradient">क्या खराबी</span> है।`,
                subheadline: "कुछ बेहद ईमानदार सवालों के जवाब दें और एक व्यक्तिगत AI रोस्ट रिपोर्ट प्राप्त करें।",
                btnGetRoasted: "रोस्ट होना है",
                btnSample: "सैंपल रोस्ट सुनें",
                selectLanguageLabel: "भाषा चुनें:",
                sampleTitle: "सैंपल रोस्ट पूर्वावलोकन",
                sampleRoast: "तुम सोने के प्लान बनाने में जितना समय लगाते हो, उतना काम करने में लगाते तो आज कहीं और होते। तुम्हारे पास क्षमता है, बस करने की इच्छा नहीं है।",
                btnListen: "आवाज में सुनें",
                title: "रोस्ट मोड"
            },
            ur: {
                headline: `اپنے بارے میں بتائیں۔<br class="hidden md:inline"/>ہم بتائیں گے کہ آپ میں <span class="neon-text-gradient">کیا خرابی</span> ہے۔`,
                subheadline: "کچھ انتہائی ایماندارانہ سوالات کے جوابات دیں اور ایک ذاتی نوعیت کی AI روسٹ رپورٹ حاصل کریں۔",
                btnGetRoasted: "روسٹ ہونا ہے",
                btnSample: "نمونہ روسٹ سنیں",
                selectLanguageLabel: "زبان منتخب کریں:",
                sampleTitle: "نمونہ روسٹ کا معائنہ",
                sampleRoast: "تم سونے کے منصوبے بنانے میں جتنا وقت لگاتے ہو، اتنا کام کرنے میں لگاتے تو آج کامیاب ہوتے। تمہارے پاس صلاحیت ہے، بس کرنے کی ہمت نہیں ہے۔",
                btnListen: "آواز میں سنیں",
                title: "روسٹ موڈز"
            },
            te: {
                headline: `మీ గురించి మాకు చెప్పండి.<br class="hidden md:inline"/>మీలో ఉన్న <span class="neon-text-gradient">ಲೋపాలను</span> మేము చెప్తాము.`,
                subheadline: "కొన్ని నిజాయితీ గల ప్రశ్నలకు సమాధానమివ్వండి మరియు వ్యక్తిగతీకరించిన AI రోస్ట్ నివేదికను పొందండి.",
                btnGetRoasted: "రోస్ట్ అవ్వండి",
                btnSample: "నమూనా రోస్ట్ వినండి",
                selectLanguageLabel: "భాష ఎంచుకోండి:",
                sampleTitle: "నమూనా రోస్ట్ ప్రివ్యూ",
                sampleRoast: "నువ్వు నిద్రపోయే ప్లాన్ల గురించి ఆలోచించే సమయంలో సగం పని మీద పెడితే బాగుండేది. నీకు విజయం సాధించడానికి కావలసినంత ప్రతిభ ఉంది, కానీ చేయడానికి శ్రద్ధ లేదు.",
                btnListen: "వినండి",
                title: "రోస్ట్ మోడ్‌లు"
            }
        };

        // Fallback translation mapper
        const t = translations[lang] || translations['en'];

        // Mode cards details
        const modeCards = [
            { id: 'friendly', title: 'Friendly Roast', icon: 'mood', desc: 'Mild sarcasm. AI teases your quirks with a smile.' },
            { id: 'savage', title: 'Savage Roast', icon: 'local_fire_department', desc: 'Atomic ego destruction. No mercy whatsoever.' },
            { id: 'corporate', title: 'Corporate Roast', icon: 'business_center', desc: 'Passive-aggressive HR feedback. Highly non-billable.' },
            { id: 'professor', title: 'Professor Roast', icon: 'school', desc: 'Academic breakdown. Rated fail-certified.' },
            { id: 'bollywood', title: 'Bollywood Roast', icon: 'movie', desc: 'Full dramatic trailer style. Full masala drama.' },
            { id: 'cricket', title: 'Cricket Roast', icon: 'sports_cricket', desc: 'Commentary style. Exposes you in the dugout.' },
            { id: 'hacker', title: 'Hacker Roast', icon: 'terminal', desc: 'System breakdown logs. Your ego gets compromised.' },
            { id: 'parent', title: 'Parent Roast', icon: 'family_restroom', desc: 'Classic lecture. Go clean your room right now.' },
            { id: 'motivational', title: 'Motivational Roast', icon: 'trending_up', desc: 'Sarcastic morning grind advice. Rise and crash.' },
            { id: 'ai', title: 'AI Roast', icon: 'smart_toy', desc: 'Poorly programmed bot rating your existence.' },
            { id: 'historical', title: 'Historical King', icon: 'gavel', desc: 'Medieval decree. Send thy lazines to the dungeon.' },
            { id: 'anime', title: 'Anime Roast', icon: 'sports_esports', desc: 'Nani?! Exposing your zero power level, Baka!' }
        ];

        this.container.innerHTML = `
            <div class="relative w-full max-w-container-max mx-auto px-gutter py-12 flex flex-col justify-between flex-grow">
                <!-- Glowing Accents -->
                <div class="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none"></div>
                <div class="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-inverse-primary/10 blur-3xl pointer-events-none"></div>

                <!-- Hero Section -->
                <div class="text-center mt-8 mb-12 relative z-10">
                    <div class="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold tracking-widest uppercase mb-6 shadow-[0_0_10px_rgba(221,183,255,0.05)] animate-pulse">
                        🔥 V2: The AI That Knows Too Much About You
                    </div>
                    
                    <!-- Global Language Selector -->
                    <div class="flex items-center gap-2 justify-center mb-8">
                        <span class="text-xs font-label-mono text-on-surface-variant/80 uppercase">${t.selectLanguageLabel || 'Select Language:'}</span>
                        <select id="select-landing-lang" class="bg-surface/50 border border-white/10 text-xs text-white rounded-lg px-3 py-1.5 focus:ring-0 focus:outline-none cursor-pointer hover:border-primary/50 transition-colors">
                            <option value="en" ${lang === 'en' ? 'selected' : ''}>English</option>
                            <option value="hi" ${lang === 'hi' ? 'selected' : ''}>Hindi / हिंदी</option>
                            <option value="ur" ${lang === 'ur' ? 'selected' : ''}>Urdu / اردو</option>
                            <option value="te" ${lang === 'te' ? 'selected' : ''}>Telugu / తెలుగు</option>
                            <option value="ta" ${lang === 'ta' ? 'selected' : ''}>Tamil / தமிழ்</option>
                            <option value="ml" ${lang === 'ml' ? 'selected' : ''}>Malayalam / മലയാളം</option>
                            <option value="kn" ${lang === 'kn' ? 'selected' : ''}>Kannada / ಕನ್ನಡ</option>
                            <option value="ar" ${lang === 'ar' ? 'selected' : ''}>Arabic / العربية</option>
                            <option value="fr" ${lang === 'fr' ? 'selected' : ''}>French / Français</option>
                            <option value="es" ${lang === 'es' ? 'selected' : ''}>Spanish / Español</option>
                            <option value="de" ${lang === 'de' ? 'selected' : ''}>German / Deutsch</option>
                            <option value="id" ${lang === 'id' ? 'selected' : ''}>Indonesian / Bahasa</option>
                        </select>
                    </div>

                    <h1 class="text-4xl md:text-6xl font-extrabold font-display-2xl tracking-tighter text-glow mb-6 leading-none uppercase">
                        ${t.headline}
                    </h1>
                    <p class="text-base md:text-lg text-on-surface-variant font-body-lg max-w-2xl mx-auto mb-10">
                        ${t.subheadline}
                    </p>
                    <div class="flex flex-wrap justify-center gap-4 mb-10">
                        <button id="btn-get-roasted" class="px-8 py-4 bg-gradient-to-r from-primary to-inverse-primary text-background font-bold rounded-lg shadow-[0_0_20px_rgba(221,183,255,0.4)] hover:shadow-[0_0_30px_rgba(221,183,255,0.6)] transform hover:-translate-y-0.5 transition-all text-base uppercase tracking-wider">
                            ${t.btnGetRoasted}
                        </button>
                        <button id="btn-see-sample" class="px-8 py-4 bg-transparent border border-white/20 text-on-surface hover:border-primary/50 font-bold rounded-lg transition-all flex items-center gap-2 text-base uppercase tracking-wider">
                            ${t.btnSample} <span class="material-symbols-outlined text-base">sentiment_very_satisfied</span>
                        </button>
                    </div>
                </div>

                <!-- Sample Preview Box -->
                <div id="sample-preview-container" class="max-w-xl mx-auto w-full mb-16 relative z-10 hidden">
                    <div class="glass-card p-6 rounded-xl border border-white/10 relative shadow-[0_0_15px_rgba(221,183,255,0.05)]">
                        <div class="flex justify-between items-center border-b border-white/5 pb-2.5 mb-4">
                            <span class="text-[10px] font-label-mono text-primary uppercase tracking-wider font-bold">${t.sampleTitle}</span>
                            <button id="btn-sample-speak" class="h-7 px-2.5 bg-primary text-background font-bold rounded flex items-center gap-1 hover:shadow-[0_0_12px_rgba(221,183,255,0.4)] transition-all text-xs" title="Read Aloud">
                                <span class="material-symbols-outlined text-[14px]">volume_up</span> ${t.btnListen}
                            </button>
                        </div>
                        <p class="font-mono text-sm leading-relaxed text-primary-fixed-dim/90 italic" id="sample-text-content">
                            "${t.sampleRoast}"
                        </p>
                    </div>
                </div>

                <!-- 12 Roast Modes Grid -->
                <div class="text-center mb-6 relative z-10">
                    <h2 class="text-xl font-bold font-headline-md uppercase tracking-widest text-primary">${t.title || 'ROAST MODES'}</h2>
                    <p class="text-xs text-on-surface-variant/70 mt-1">Select a mode below to launch the Profile Builder</p>
                </div>

                <div id="roast-cards-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16 relative z-10 scroll-mt-24">
                    ${modeCards.map(c => `
                        <div class="glass-card p-5 rounded-xl flex flex-col justify-between cursor-pointer group" data-mode="${c.id}">
                            <div>
                                <div class="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform shadow-[0_0_10px_rgba(221,183,255,0.1)]">
                                    <span class="material-symbols-outlined text-2xl">${c.icon}</span>
                                </div>
                                <h3 class="text-lg font-bold font-headline-md mb-1.5 text-white group-hover:text-primary transition-colors">${c.title}</h3>
                                <p class="text-xs text-on-surface-variant/80 leading-normal">${c.desc}</p>
                            </div>
                            <div class="flex items-center gap-1 text-primary text-xs font-semibold mt-6 group-hover:translate-x-1 transition-transform">
                                Launch Mode <span class="material-symbols-outlined text-[10px]">arrow_forward</span>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <!-- Ticker Footer -->
                <div class="w-full bg-surface-container-lowest/80 border border-white/5 py-4 rounded-lg overflow-hidden roast-slider-container relative z-10">
                    <div class="flex gap-12 animate-[marquee_20s_linear_infinite] whitespace-nowrap" id="ticker-content">
                        <span class="text-sm font-label-mono text-on-surface-variant flex items-center gap-2">
                            <span class="h-2 w-2 rounded-full bg-primary animate-pulse"></span> "My screen time was verified at 11 hours. Parent mode destroyed me." - @savage_fan
                        </span>
                        <span class="text-sm font-label-mono text-on-surface-variant flex items-center gap-2">
                            <span class="h-2 w-2 rounded-full bg-primary animate-pulse"></span> "Corporate mode told me my laziness is non-billable. Ouch." - @linkedin_survivor
                        </span>
                        <span class="text-sm font-label-mono text-on-surface-variant flex items-center gap-2">
                            <span class="h-2 w-2 rounded-full bg-primary animate-pulse"></span> "Anime Mode rate: Bakka level over 9000!" - @otaku_2026
                        </span>
                    </div>
                </div>
            </div>
            
            <style>
                @keyframes marquee {
                    0% { transform: translateX(10%); }
                    100% { transform: translateX(-50%); }
                }
            </style>
        `;
    }

    mount() {
        const getRoasted = document.getElementById('btn-get-roasted');
        if (getRoasted) {
            getRoasted.addEventListener('click', () => {
                document.getElementById('roast-cards-grid').scrollIntoView({ behavior: 'smooth' });
            });
        }

        // Language Selector dropdown updates state and refreshes page instantly
        const langDropdown = document.getElementById('select-landing-lang');
        if (langDropdown) {
            langDropdown.addEventListener('change', (e) => {
                this.store.setState({ roastLanguage: e.target.value });
                this.render();
                this.mount();
            });
        }

        // See Sample Roast opens preview box inside homepage
        const seeSample = document.getElementById('btn-see-sample');
        const previewContainer = document.getElementById('sample-preview-container');
        if (seeSample && previewContainer) {
            seeSample.addEventListener('click', () => {
                previewContainer.classList.remove('hidden');
                previewContainer.scrollIntoView({ behavior: 'smooth' });
            });
        }

        // Listen to Sample Roast speech click
        const speakBtn = document.getElementById('btn-sample-speak');
        if (speakBtn) {
            speakBtn.addEventListener('click', () => {
                const lang = this.store.state.roastLanguage || 'en';
                const content = document.getElementById('sample-text-content').innerText;
                this.speak(content, lang);
            });
        }

        // Mode cards trigger builder onboarding
        const cards = this.container.querySelectorAll('[data-mode]');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const mode = card.getAttribute('data-mode');
                this.store.resetSession();
                this.store.setState({ roastMode: mode });
                this.router.navigate('builder');
            });
        });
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
        const voice = voices.find(v => v.lang.startsWith(utterance.lang));
        if (voice) {
            utterance.voice = voice;
        }

        // Wait 50ms to allow browser Speech Synthesis queue to clear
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
