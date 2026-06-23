export class AppStore {
    constructor() {
        this.state = {
            roastType: 'everything', // Selected category card (compatibility with V1)
            roastMode: 'savage',     // 'friendly' | 'savage' | 'corporate' | 'professor' | 'bollywood' | 'cricket' | 'hacker' | 'parent' | 'motivational' | 'ai' | 'historical' | 'anime'
            profileData: null,       // Onboarding answers
            analysisScores: null,    // 8 scores
            roastIntensity: 'burn',  // 'mild' | 'burn' | 'obliteration'
            roastLanguage: 'en',     // 12 languages
            voiceGender: 'male',     // 'male' | 'female'
            voiceStyle: 'savage',    // 7 styles
            generatedRoast: '',      // Output text
            rating: 'F',             // Badge grade
            title: '',               // Badge title
            verdict: '',             // verdict string
            leaderboard: this.loadLeaderboard(),
            history: this.loadHistory(),
            battles: this.loadBattles()
        };
        this.listeners = [];
    }

    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    setState(newState) {
        this.state = { ...this.state, ...newState };
        if (newState.leaderboard) {
            this.saveLeaderboard(this.state.leaderboard);
        }
        if (newState.history) {
            this.saveHistory(this.state.history);
        }
        if (newState.battles) {
            this.saveBattles(this.state.battles);
        }
        this.listeners.forEach(listener => listener(this.state));
    }

    loadLeaderboard() {
        try {
            const data = localStorage.getItem('no_mercy_leaderboard_v2');
            if (data) return JSON.parse(data);
        } catch (e) {
            console.error("Failed to load leaderboard", e);
        }
        return [
            { id: 1, name: "LinkedIn_Guru", mode: "corporate", cringeQuotient: 98, rating: "F-", title: "Main Character Syndrome Patient" },
            { id: 2, name: "LateNightScroller", mode: "savage", cringeQuotient: 92, rating: "F", title: "Legendary Procrastinator" },
            { id: 3, name: "GymGhost99", mode: "friendly", cringeQuotient: 85, rating: "D+", title: "Gym Ghost" }
        ];
    }

    saveLeaderboard(leaderboard) {
        try {
            localStorage.setItem('no_mercy_leaderboard_v2', JSON.stringify(leaderboard));
        } catch (e) {
            console.error(e);
        }
    }

    loadHistory() {
        try {
            const data = localStorage.getItem('no_mercy_history_v2');
            if (data) return JSON.parse(data);
        } catch (e) {
            console.error(e);
        }
        return [];
    }

    saveHistory(history) {
        try {
            localStorage.setItem('no_mercy_history_v2', JSON.stringify(history));
        } catch (e) {
            console.error(e);
        }
    }

    loadBattles() {
        try {
            const data = localStorage.getItem('no_mercy_battles_v2');
            if (data) return JSON.parse(data);
        } catch (e) {
            console.error(e);
        }
        return [];
    }

    saveBattles(battles) {
        try {
            localStorage.setItem('no_mercy_battles_v2', JSON.stringify(battles));
        } catch (e) {
            console.error(e);
        }
    }

    addLeaderboardEntry(name, cringeQuotient, rating, title) {
        const newEntry = {
            id: Date.now(),
            name: name || "Anonymous Victim",
            mode: this.state.roastMode,
            cringeQuotient,
            rating,
            title
        };
        const updated = [...this.state.leaderboard, newEntry]
            .sort((a, b) => b.cringeQuotient - a.cringeQuotient)
            .slice(0, 10);
        this.setState({ leaderboard: updated });
    }

    addHistoryEntry(name, mode, language, scores, roast, verdict, title, rating) {
        const newEntry = {
            id: Date.now(),
            name,
            mode,
            language,
            scores,
            roast,
            verdict,
            title,
            rating,
            date: new Date().toLocaleDateString()
        };
        const updated = [newEntry, ...this.state.history].slice(0, 20);
        this.setState({ history: updated });
    }

    addBattleEntry(playerA, playerB, scoresA, scoresB, winner, roundRoasts) {
        const newBattle = {
            id: Date.now(),
            playerA,
            playerB,
            scoresA,
            scoresB,
            winner,
            roundRoasts,
            date: new Date().toLocaleDateString()
        };
        const updated = [newBattle, ...this.state.battles].slice(0, 20);
        this.setState({ battles: updated });
    }

    resetSession() {
        this.setState({
            profileData: null,
            analysisScores: null,
            generatedRoast: '',
            rating: 'F',
            title: '',
            verdict: ''
        });
    }

    generateRoastText(mode, lang, overrideData = null) {
        const data = overrideData || this.state.profileData || {
            name: "Victim",
            nickname: "Chump",
            insecurity: "fear of public speaking",
            worstHabit: "doom scrolling till 3 AM",
            occupation: "student",
            country: "India",
            sliders: { confidence: 50, discipline: 30 },
            screenTime: "8",
            instagramHours: "4",
            unfinishedProjects: "12",
            biggestDream: "becoming financially independent",
            friendTease: "being late to everything",
            embarrassingMoment: "tripping on the stairs"
        };

        const name = data.nickname || data.name || "Victim";
        const insecurity = data.insecurity || "general profile";
        const habit = data.worstHabit || "procrastinating";
        const screenTime = data.screenTime || "9";
        const country = data.country || "Earth";
        const occ = data.occupation || "human";
        const unfinished = data.unfinishedProjects || "5";
        const dream = data.biggestDream || "nothing";
        const tease = data.friendTease || "sleeping";
        const embarrassing = data.embarrassingMoment || "breathing";

        // V2 dynamic exact roaster assembler database
        const assemblers = {
            en: {
                friendly: `Hey ${name}, we know you dream of "${dream}" in ${country}. But spending ${screenTime} hours on screens while your worst habit is "${habit}" makes those ${unfinished} unfinished tasks look permanent. Don't worry about "${insecurity}", we still support you!`,
                savage: `Listen up ${name}, you lazy ${occ} from ${country}. You claim to dream of "${dream}", yet you waste ${screenTime} hours daily on screens, leaving ${unfinished} projects rotting while doing "${habit}". Your friends tease you for "${tease}"—honestly, they are being generous.`,
                corporate: `Dear ${name}, regarding your proposed goal of "${dream}" in ${country}. Your recorded log of ${screenTime} hours screen time and habit of "${habit}" indicates a performance bottleneck. The ${unfinished} unfinished projects are a critical risk. Let's touch base on reality.`,
                professor: `Class, observe ${name}. A ${occ} from ${country} who claims to study "${dream}" but spends ${screenTime} hours scrolling. With ${unfinished} unfinished tasks and a habit of "${habit}", their grade is fail-certified.`,
                bollywood: `Aye ${name}! Bade aaye ${country} ke superstar banne. Sapne hain "${dream}" ke, par ${screenTime} ghante screen par beeta kar aur "${habit}" kar ke kya milega? Friends toh abhi se tumhari "${tease}" par haste hain!`,
                cricket: `And ${name} walks to the crease from ${country}, but what a terrible stance! Spending ${screenTime} hours in the screen dugout and practicing "${habit}". With ${unfinished} unfinished matches, they are heading straight to the pavilion.`,
                hacker: `Target: ${name}. Location: ${country}. Process compromised: "${habit}". Uptime (screen-time): ${screenTime} hrs. CPU stalled on ${unfinished} unfinished threads. Dream queue for "${dream}" is blocked. System failure.`,
                parent: `Look at ${name}! Staring at a screen for ${screenTime} hours in ${country} won't get you a job. You have ${unfinished} unfinished chores, your habit is "${habit}", and you keep crying about "${insecurity}". Go clean your room!`,
                motivational: `Rise and grind ${name}! Stop letting your insecurity about "${insecurity}" hold you back in ${country}. Yes, you waste ${screenTime} hours on screens and your worst habit is "${habit}", but you can turn it around!`,
                ai: `AI Analysis: ${name}. Parameters: Occupation = ${occ}, Screen-time = ${screenTime} hrs, Unfinished = ${unfinished}. Verdict: You are a poorly programmed simulation.`,
                historical: `Hear ye, ${name}! A traveler from ${country} who seeks "${dream}" but spends ${screenTime} hours gazing at a magic scroll. Thy habit is "${habit}" and thy dungeon is ready.`,
                anime: `Nani?! ${name}! A simple ${occ} from ${country} with zero power level. You spend ${screenTime} hours looking at screens and doing "${habit}". Finish those ${unfinished} tasks first, Baka!`
            },
            hi: {
                friendly: `हे ${name}, आप ${country} में "${dream}" चाहते हैं, यह अच्छी बात है। पर ये ${screenTime} घंटे स्क्रीन पर बिताना और "${habit}" करना छोड़ दो भाई, ताकि ${unfinished} काम पूरे हो सकें।`,
                savage: `सुनो ${name}, तुम ${country} के सबसे बड़े कामचोर ${occ} हो। सपने "${dream}" के हैं, लेकिन ${screenTime} घंटे फोन पर बिताते हो और बुरी आदत "${habit}" है। दोस्त भी तुम्हारी "${tease}" पर मजे लेते हैं।`,
                corporate: `प्रिय ${name}, आपकी कमजोरी "${insecurity}" और प्रोजेक्ट "${unfinished}" के संबंध में, कृपया ध्यान दें कि आपका ${screenTime} घंटे का स्क्रीन टाइम और "${habit}" कंपनी के लिए गैर-उत्पादक है।`,
                professor: `ध्यान दें, ${name} एक ${occ} हैं जो ${country} में रहते हैं। इनके पास ${unfinished} अधूरे काम हैं और मुख्य आदत "${habit}" है। ये परीक्षा में फेल होने के पूरे हकदार हैं।`,
                bollywood: `पिक्चर फ्लॉप हो जाएगी ${name}! ${country} में रहकर सपने "${dream}" के देखते हो पर पूरा दिन "${habit}" और ${screenTime} घंटे स्क्रीन पर निकालते हो। यह ड्रामा अब बंद करो।`,
                cricket: `${name} क्रीज पर आए हैं, लेकिन ${insecurity} की कमजोरी ने फंसाया। ${screenTime} घंटे स्क्रीन टाइम और "${habit}" की आदत के साथ ये सिर्फ डगआउट में बैठने के लायक हैं।`,
                hacker: `सिस्टम हैक: ${name}। देश: ${country}। एरर कोड: ${unfinished} अधूरे काम। बग: "${habit}"। स्क्रीन टाइम: ${screenTime} घंटे। रिकवरी नामुमकिन है।`,
                parent: `देखो ${name} को! ${country} में रहकर दिनभर ${screenTime} घंटे फोन देखना ही काम है इनका। हाथ में ${unfinished} अधूरे काम हैं और आदत "${habit}" है। जाओ जाकर कमरा साफ करो!`,
                motivational: `उठो ${name}! अपनी कमजोरी "${insecurity}" को भूल जाओ। भले ही तुम्हारी आदत "${habit}" है और तुम ${screenTime} घंटे स्क्रीन देखते हो, पर आज ही नया इतिहास रचो!`,
                ai: `एआई डेटा: ${name}। स्थान: ${country}। एरर: "${habit}"। स्क्रीन: ${screenTime} घंटे। निष्कर्ष: आप एक असफल कोडिंग वाले रोबोट हैं।`,
                historical: `सुनो ${name}! तुम ${country} से आए हो पर ${screenTime} घंटे इस मायावी यंत्र को देखते हो। तुम्हारी आदत "${habit}" तुम्हें सीधे कारागार ले जाएगी।`,
                anime: `नानी?! ${name}, तुम्हारी ताकत शून्य है! कमजोरी "${insecurity}" है और मुख्य आदत "${habit}" है। ${screenTime} घंटे स्क्रीन देखना बंद करो, बाका!`
            }
        };

        const langDb = assemblers[lang] || assemblers['en'];
        const formattedRoast = langDb[mode] || langDb['savage'] || "You have enough potential to succeed. The only thing missing is evidence.";

        // Inject intensity variations
        if (this.state.roastIntensity === 'mild') {
            return formattedRoast + " (But we still believe in you!)";
        } else if (this.state.roastIntensity === 'obliteration') {
            return "💥 CRITICAL EGO FAILURE. " + formattedRoast.toUpperCase();
        }
        return formattedRoast;
    }

    getVerdictText(title, lang) {
        const verdicts = {
            en: {
                "Excuse Master": "You possess enough potential to succeed. The only thing missing is actual evidence.",
                "Legendary Procrastinator": "Your schedule has more 'thinking about working' than actual work. Evidence of productivity is still pending.",
                "Gym Ghost": "Your membership card is active, but your muscle cells have forgotten your presence.",
                "Course Collector": "You buy knowledge to avoid using it. An library of unread PDFs is your primary legacy.",
                "Productivity Survivor": "You survived another day of doing absolutely nothing while feeling incredibly busy."
            },
            hi: {
                "Excuse Master": "तुम्हारे पास काबिलियत है, बस करने की इच्छा की कमी है।",
                "Legendary Procrastinator": "तुम्हारे शेड्यूल में काम करने के बारे में सोचने में ज्यादा समय निकलता है, काम करने में कम।",
                "Gym Ghost": "जिम की मेंबरशिप चालू है, लेकिन जिम की मशीनों ने तुम्हारी शक्ल देखना बंद कर दिया है।",
                "Course Collector": "तुम कोर्स सिर्फ खरीदने के लिए लेते हो, पढ़ने के लिए नहीं। ई-बुक्स का कब्रस्तान बनाया हुआ है।",
                "Productivity Survivor": "बधाई हो, तुमने बिना कुछ किए पूरा दिन खुद को व्यस्त दिखाने का रिकॉर्ड बनाया है।"
            }
        };

        const defaultVerdicts = verdicts[lang] || verdicts['en'];
        const enVerdicts = verdicts['en'];
        
        return defaultVerdicts[title] || enVerdicts[title] || "You have enough potential to succeed. The only thing missing is evidence.";
    }
}

export const store = new AppStore();
