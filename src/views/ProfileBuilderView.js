import { BaseView } from './BaseView.js';

export class ProfileBuilderView extends BaseView {
    constructor(container, store, router) {
        super(container, store, router);
        this.currentStep = 1; // Steps 1 to 5
        this.answers = {
            name: '',
            nickname: '',
            ageGroup: '18-24',
            country: '',
            occupation: 'student',
            sliders: {
                confidence: 50,
                discipline: 50,
                patience: 50,
                focus: 50,
                socialSkills: 50,
                ego: 50,
                stability: 50
            },
            lifestyle: [], // Checkboxes
            insecurity: '',
            embarrassingMoment: '',
            friendTease: '',
            worstHabit: '',
            biggestFailure: '',
            biggestDream: '',
            screenTime: 6,
            instagramHours: 2,
            youtubeHours: 2,
            unfinishedProjects: 3
        };
    }

    render() {
        const progressPct = Math.round((this.currentStep / 5) * 100);
        let stepHTML = '';

        if (this.currentStep === 1) {
            stepHTML = `
                <!-- Step 1: Basic Identity -->
                <div class="space-y-4">
                    <h3 class="text-base font-bold font-headline-md text-primary uppercase">Step 1: Basic Identity</h3>
                    <div>
                        <label for="input-name" class="block text-xs font-label-mono text-on-surface-variant uppercase mb-1">Full Name</label>
                        <input type="text" id="input-name" required value="${this.answers.name}" class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-sm text-white focus:border-primary focus:ring-0 focus:outline-none" placeholder="e.g. Khan">
                    </div>
                    <div>
                        <label for="input-nickname" class="block text-xs font-label-mono text-on-surface-variant uppercase mb-1">Nickname</label>
                        <input type="text" id="input-nickname" value="${this.answers.nickname}" class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-sm text-white focus:border-primary focus:ring-0 focus:outline-none" placeholder="e.g. Procrastinator99">
                    </div>
                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <label for="select-age" class="block text-xs font-label-mono text-on-surface-variant uppercase mb-1">Age Group</label>
                            <select id="select-age" class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-sm text-white focus:border-primary focus:ring-0 focus:outline-none">
                                <option value="under-18" ${this.answers.ageGroup === 'under-18' ? 'selected' : ''}>Under 18</option>
                                <option value="18-24" ${this.answers.ageGroup === '18-24' ? 'selected' : ''}>18 - 24</option>
                                <option value="25-34" ${this.answers.ageGroup === '25-34' ? 'selected' : ''}>25 - 34</option>
                                <option value="35-plus" ${this.answers.ageGroup === '35-plus' ? 'selected' : ''}>35+</option>
                            </select>
                        </div>
                        <div>
                            <label for="input-country" class="block text-xs font-label-mono text-on-surface-variant uppercase mb-1">Country</label>
                            <input type="text" id="input-country" value="${this.answers.country}" class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-sm text-white focus:border-primary focus:ring-0 focus:outline-none" placeholder="e.g. India">
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs font-label-mono text-on-surface-variant uppercase mb-2">Occupation Status</label>
                        <div class="grid grid-cols-2 gap-2" id="occupation-select">
                            ${['Student', 'Employee', 'Business Owner', 'Unemployed'].map(occ => {
                                const val = occ.toLowerCase().replace(' ', '-');
                                const active = this.answers.occupation === val;
                                return `
                                    <label class="border ${active ? 'border-primary bg-primary/10' : 'border-white/10 bg-surface/5'} rounded p-2 flex flex-col items-center justify-center cursor-pointer hover:border-primary/40 select-none text-center">
                                        <input type="radio" name="occupation" value="${val}" ${active ? 'checked' : ''} class="hidden">
                                        <span class="font-bold text-white text-xs">${occ}</span>
                                    </label>
                                `;
                            }).join('')}
                        </div>
                    </div>
                </div>
            `;
        } else if (this.currentStep === 2) {
            const slidersList = [
                { id: 'confidence', label: 'Confidence' },
                { id: 'discipline', label: 'Discipline' },
                { id: 'patience', label: 'Patience' },
                { id: 'focus', label: 'Focus / Attention Span' },
                { id: 'socialSkills', label: 'Social Skills' },
                { id: 'ego', label: 'Ego Size' },
                { id: 'stability', label: 'Emotional Stability' }
            ];
            stepHTML = `
                <!-- Step 2: Personality Assessment -->
                <div class="space-y-4">
                    <h3 class="text-base font-bold font-headline-md text-primary uppercase">Step 2: Personality Sliders</h3>
                    ${slidersList.map(s => {
                        const val = this.answers.sliders[s.id];
                        return `
                            <div>
                                <div class="flex justify-between text-[11px] font-mono mb-1">
                                    <span class="text-on-surface-variant uppercase">${s.label}</span>
                                    <span id="slider-val-${s.id}" class="text-primary font-bold">${val}%</span>
                                </div>
                                <input type="range" data-slider="${s.id}" min="0" max="100" value="${val}" class="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-primary">
                            </div>
                        `;
                    }).join('')}
                </div>
            `;
        } else if (this.currentStep === 3) {
            const habits = [
                { id: 'procrastinate', label: 'I procrastinate 24/7' },
                { id: 'doomscroll', label: 'Doom Scroll till my eyes burn' },
                { id: 'gym', label: 'Gym Member (Donates fee monthly)' },
                { id: 'gamer', label: 'Gamer (Stays up late gaming)' },
                { id: 'course', label: 'Course Collector (Buys but never reads)' },
                { id: 'netflix', label: 'Netflix Addict (Binge watcher)' },
                { id: 'sleeper', label: 'Late Sleeper (Alarm snoozer)' },
                { id: 'shopper', label: 'Online Shopper (Adds to cart, is broke)' }
            ];
            stepHTML = `
                <!-- Step 3: Lifestyle Checkboxes -->
                <div class="space-y-3">
                    <h3 class="text-base font-bold font-headline-md text-primary uppercase">Step 3: Lifestyle Habits</h3>
                    <p class="text-xs text-on-surface-variant mb-2">Check all confessions that apply to you:</p>
                    <div class="grid grid-cols-1 gap-2">
                        ${habits.map(h => {
                            const checked = this.answers.lifestyle.includes(h.id);
                            return `
                                <label class="flex items-center gap-3 p-3 border border-white/10 rounded bg-surface/20 cursor-pointer select-none hover:border-primary/45 transition-colors">
                                    <input type="checkbox" name="lifestyle" value="${h.id}" ${checked ? 'checked' : ''} class="w-4 h-4 bg-surface border-white/10 rounded text-primary focus:ring-0">
                                    <span class="text-xs text-white">${h.label}</span>
                                </label>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        } else if (this.currentStep === 4) {
            stepHTML = `
                <!-- Step 4: Self Roast Information -->
                <div class="space-y-4 max-h-[420px] overflow-y-auto pr-1 custom-scroll">
                    <h3 class="text-base font-bold font-headline-md text-primary uppercase">Step 4: Self Roast Data</h3>
                    <div>
                        <label for="input-insecurity" class="block text-xs font-label-mono text-on-surface-variant uppercase mb-1">Biggest Insecurity</label>
                        <input type="text" id="input-insecurity" value="${this.answers.insecurity}" class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-xs text-white focus:border-primary focus:ring-0 focus:outline-none" placeholder="e.g. speaking in public, hair line">
                    </div>
                    <div>
                        <label for="input-embarrassing" class="block text-xs font-label-mono text-on-surface-variant uppercase mb-1">Embarrassing Moment</label>
                        <input type="text" id="input-embarrassing" value="${this.answers.embarrassingMoment}" class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-xs text-white focus:border-primary focus:ring-0 focus:outline-none" placeholder="e.g. waved at a stranger who was waving at someone else">
                    </div>
                    <div>
                        <label for="input-tease" class="block text-xs font-label-mono text-on-surface-variant uppercase mb-1">What Friends Tease You About</label>
                        <input type="text" id="input-tease" value="${this.answers.friendTease}" class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-xs text-white focus:border-primary focus:ring-0 focus:outline-none" placeholder="e.g. running late, bad jokes">
                    </div>
                    <div>
                        <label for="input-worsthabit" class="block text-xs font-label-mono text-on-surface-variant uppercase mb-1">Worst Habit</label>
                        <input type="text" id="input-worsthabit" value="${this.answers.worstHabit}" class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-xs text-white focus:border-primary focus:ring-0 focus:outline-none" placeholder="e.g. sleeping at 4 AM, checking phone in meetings">
                    </div>
                    <div class="grid grid-cols-2 gap-2">
                        <div>
                            <label for="input-failure" class="block text-xs font-label-mono text-on-surface-variant uppercase mb-1">Biggest Failure</label>
                            <input type="text" id="input-failure" value="${this.answers.biggestFailure}" class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-xs text-white focus:border-primary focus:ring-0 focus:outline-none" placeholder="e.g. fitness goals">
                        </div>
                        <div>
                            <label for="input-dream" class="block text-xs font-label-mono text-on-surface-variant uppercase mb-1">Biggest Dream</label>
                            <input type="text" id="input-dream" value="${this.answers.biggestDream}" class="block w-full px-3 py-2 bg-surface border border-white/10 rounded text-xs text-white focus:border-primary focus:ring-0 focus:outline-none" placeholder="e.g. passive income">
                        </div>
                    </div>
                </div>
            `;
        } else if (this.currentStep === 5) {
            stepHTML = `
                <!-- Step 5: Digital Lifestyle -->
                <div class="space-y-4">
                    <h3 class="text-base font-bold font-headline-md text-primary uppercase">Step 5: Digital Statistics</h3>
                    <div>
                        <div class="flex justify-between text-xs font-mono mb-1">
                            <span class="text-on-surface-variant uppercase">Daily Screen Time (Hours)</span>
                            <span id="screen-val" class="text-primary font-bold">${this.answers.screenTime} hrs</span>
                        </div>
                        <input type="range" id="screen-slider" min="1" max="24" value="${this.answers.screenTime}" class="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-primary">
                    </div>
                    <div>
                        <div class="flex justify-between text-xs font-mono mb-1">
                            <span class="text-on-surface-variant uppercase">Instagram Hours / Day</span>
                            <span id="insta-val" class="text-primary font-bold">${this.answers.instagramHours} hrs</span>
                        </div>
                        <input type="range" id="insta-slider" min="0" max="24" value="${this.answers.instagramHours}" class="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-primary">
                    </div>
                    <div>
                        <div class="flex justify-between text-xs font-mono mb-1">
                            <span class="text-on-surface-variant uppercase">YouTube Hours / Day</span>
                            <span id="youtube-val" class="text-primary font-bold">${this.answers.youtubeHours} hrs</span>
                        </div>
                        <input type="range" id="youtube-slider" min="0" max="24" value="${this.answers.youtubeHours}" class="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-primary">
                    </div>
                    <div>
                        <div class="flex justify-between text-xs font-mono mb-1">
                            <span class="text-on-surface-variant uppercase">Unfinished Projects / Goals</span>
                            <span id="projects-val" class="text-primary font-bold">${this.answers.unfinishedProjects} items</span>
                        </div>
                        <input type="range" id="projects-slider" min="0" max="50" value="${this.answers.unfinishedProjects}" class="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-primary">
                    </div>
                </div>
            `;
        }

        this.container.innerHTML = `
            <div class="relative w-full max-w-md mx-auto px-gutter py-12 flex flex-col justify-center flex-grow z-10">
                <div class="glass-card p-8 rounded-xl border border-white/10">
                    <!-- Navigation header -->
                    <div class="flex justify-between items-center mb-6">
                        <button id="btn-quiz-back" class="flex items-center gap-1 text-xs text-on-surface-variant hover:text-white uppercase tracking-wider">
                            <span class="material-symbols-outlined text-sm">arrow_back</span> ${this.currentStep === 1 ? 'Exit' : 'Back'}
                        </button>
                        <span class="text-xs font-label-mono text-primary font-bold">Step ${this.currentStep} of 5</span>
                    </div>

                    <!-- Progress bar -->
                    <div class="w-full bg-white/5 rounded-full h-1.5 mb-8 overflow-hidden">
                        <div class="bg-primary h-full transition-all duration-300" style="width: ${progressPct}%"></div>
                    </div>

                    <!-- Form -->
                    <form id="quiz-flow-form" class="space-y-8">
                        ${stepHTML}
                        
                        <button type="submit" class="w-full py-4 bg-gradient-to-r from-primary to-inverse-primary text-background font-bold rounded-lg shadow-[0_0_20px_rgba(221,183,255,0.2)] hover:shadow-[0_0_35px_rgba(221,183,255,0.4)] transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wider">
                            ${this.currentStep === 5 ? 'Compile V2 Analysis' : 'Next Step'}
                        </button>
                    </form>
                </div>
            </div>
        `;
    }

    mount() {
        const back = document.getElementById('btn-quiz-back');
        if (back) {
            back.addEventListener('click', () => {
                if (this.currentStep === 1) {
                    this.router.navigate('landing');
                } else {
                    this.currentStep--;
                    this.render();
                    this.mount();
                }
            });
        }

        // Step 1: Radio occupation styles
        if (this.currentStep === 1) {
            const labels = document.querySelectorAll('#occupation-select label');
            labels.forEach(label => {
                const input = label.querySelector('input');
                input.addEventListener('change', () => {
                    labels.forEach(l => l.classList.remove('border-primary', 'bg-primary/10'));
                    if (input.checked) {
                        label.classList.add('border-primary', 'bg-primary/10');
                        this.answers.occupation = input.value;
                    }
                });
            });
        }

        // Step 2: Sliders listener
        if (this.currentStep === 2) {
            const sliders = document.querySelectorAll('input[data-slider]');
            sliders.forEach(slider => {
                const id = slider.getAttribute('data-slider');
                const valEl = document.getElementById(`slider-val-${id}`);
                slider.addEventListener('input', () => {
                    valEl.innerText = `${slider.value}%`;
                    this.answers.sliders[id] = parseInt(slider.value);
                });
            });
        }

        // Step 5: Digital sliders
        if (this.currentStep === 5) {
            const screenS = document.getElementById('screen-slider');
            const screenV = document.getElementById('screen-val');
            screenS.addEventListener('input', () => {
                screenV.innerText = `${screenS.value} hrs`;
                this.answers.screenTime = parseInt(screenS.value);
            });

            const instaS = document.getElementById('insta-slider');
            const instaV = document.getElementById('insta-val');
            instaS.addEventListener('input', () => {
                instaV.innerText = `${instaS.value} hrs`;
                this.answers.instagramHours = parseInt(instaS.value);
            });

            const youtubeS = document.getElementById('youtube-slider');
            const youtubeV = document.getElementById('youtube-val');
            youtubeS.addEventListener('input', () => {
                youtubeV.innerText = `${youtubeS.value} hrs`;
                this.answers.youtubeHours = parseInt(youtubeS.value);
            });

            const projectsS = document.getElementById('projects-slider');
            const projectsV = document.getElementById('projects-val');
            projectsS.addEventListener('input', () => {
                projectsV.innerText = `${projectsS.value} items`;
                this.answers.unfinishedProjects = parseInt(projectsS.value);
            });
        }

        // Submit form
        const form = document.getElementById('quiz-flow-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();

                // Save data before changing step
                if (this.currentStep === 1) {
                    this.answers.name = document.getElementById('input-name').value.trim();
                    this.answers.nickname = document.getElementById('input-nickname').value.trim();
                    this.answers.ageGroup = document.getElementById('select-age').value;
                    this.answers.country = document.getElementById('input-country').value.trim();
                } else if (this.currentStep === 3) {
                    const selected = [];
                    document.querySelectorAll('input[name="lifestyle"]:checked').forEach(c => {
                        selected.push(c.value);
                    });
                    this.answers.lifestyle = selected;
                } else if (this.currentStep === 4) {
                    this.answers.insecurity = document.getElementById('input-insecurity').value.trim();
                    this.answers.embarrassingMoment = document.getElementById('input-embarrassing').value.trim();
                    this.answers.friendTease = document.getElementById('input-tease').value.trim();
                    this.answers.worstHabit = document.getElementById('input-worsthabit').value.trim();
                    this.answers.biggestFailure = document.getElementById('input-failure').value.trim();
                    this.answers.biggestDream = document.getElementById('input-dream').value.trim();
                }

                if (this.currentStep === 5) {
                    // Finished onboarding, save state and route to analysis scanner
                    this.store.setState({ profileData: this.answers });
                    this.router.navigate('analysis');
                } else {
                    this.currentStep++;
                    this.render();
                    this.mount();
                }
            });
        }
    }
}
