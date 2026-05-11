const gameData = {
    scenes: {
        "start": {
            id: "ACT I, SCENE 1",
            chapter: 1,
            title: "ALEXANDRIA",
            background: "images/optimized/egypt_garden.webp",
            name: "Philo",
            text: "He once commanded armies with a glance, Demetrius. Now look at him... a servant to a smile, drifting further every day into this Egyptian fog.",
            situation: "Antony is in Alexandria, indulging in the luxuries of Egypt while ignoring the growing pressure from Rome.",
            next: "scene1_philo_2"
        },
        "scene1_philo_2": {
            id: "ACT I, SCENE 1",
            chapter: 1,
            name: "Demetrius",
            text: "And now he waits for a smile from her, as if it were a command from the Senate itself. Is this the same Antony that the world once feared?",
            next: "scene1_entrance"
        },
        "scene1_entrance": {
            id: "ACT I, SCENE 1",
            chapter: 1,
            title: "THE QUEEN'S MEASURE",
            background: "images/optimized/egypt_palace.webp",
            name: "Cleopatra",
            text: "You were feared once, Antony. A colossus of Rome. Tell me... if it be love indeed, tell me how much.",
            next: "scene1_antony_1"
        },
        "scene1_antony_1": {
            id: "ACT I, SCENE 1",
            chapter: 1,
            title: "THE QUEEN'S MEASURE",
            name: "Antony",
            text: "Love is not a thing to be counted, Cleopatra. It is something that reshapes a man entirely. There's beggary in the love that can be reckon'd.",
            next: "scene1_cleopatra_2"
        },
        "scene1_cleopatra_2": {
            id: "ACT I, SCENE 1",
            chapter: 1,
            title: "THE QUEEN'S MEASURE",
            name: "Cleopatra",
            text: "Now you are desired. And that is a far more dangerous throne to sit upon. Does Rome still speak to you in the night?",
            next: "scene1_antony_2"
        },
        "scene1_antony_2": {
            id: "ACT I, SCENE 1",
            chapter: 1,
            title: "THE QUEEN'S MEASURE",
            name: "Antony",
            text: "Only when you are silent do I hear the faint echoes of the Tiber. When you speak, the world is reborn. Kingdoms are clay; we stand up peerless.",
            next: "choice_scene1_love"
        },
        "choice_scene1_love": {
            type: "choice",
            background: "images/optimized/egypt_palace.webp",
            choices: [
                {
                    text: "Every word is true.",
                    action: () => {
                        gameEngine.updateStat("love", 15);
                        gameEngine.updateStat("trust_cleopatra", 10);
                        gameEngine.remember("promised_cleopatra");
                        gameEngine.goToScene("scene1_reaction_high");
                    }
                },
                {
                    text: "Negotiate with calm strategy.",
                    requirement: { mental_state: 50 },
                    lockMessage: "Requires Mental State > 50",
                    action: () => {
                        gameEngine.updateStat("influence", 15);
                        gameEngine.updateStat("mental_state", 10);
                        gameEngine.remember("measured_words");
                        gameEngine.goToScene("scene1_messenger");
                    }
                }
            ]
        },
        "scene1_reaction_high": {
            id: "ACT I, SCENE 1",
            chapter: 1,
            title: "THE QUEEN'S TRUST",
            background: "images/optimized/egypt_palace.webp",
            name: "Cleopatra",
            text: "Then I will believe you… and that is not something I give easily. But listen... Rome knocks at our gate.",
            onEnter: () => {
                gameEngine.addItem("cleopatra_gift", "Cleopatra's Gift", "💛");
                return null;
            },
            next: "scene1_messenger"
        },
        "scene1_messenger": {
            id: "ACT I, SCENE 1",
            chapter: 1,
            title: "THE ROMAN NEWS",
            background: "images/optimized/egypt_chamber.webp",
            name: "Messenger",
            text: "My lord… urgent news from Rome. Caesar grows impatient. He says the sum of your revelries has reached a limit.",
            next: "scene2_cleopatra_1"
        },
        "scene2_cleopatra_1": {
            id: "ACT I, SCENE 1",
            chapter: 1,
            title: "THE ROMAN NEWS",
            name: "Cleopatra",
            text: "Even now your eyes wander toward Rome as he speaks. Does the cold marble still call to you?",
            next: "choice_scene1_messenger"
        },
        "choice_scene1_messenger": {
            type: "choice",
            background: "images/optimized/egypt_chamber.webp",
            choices: [
                {
                    text: "Hear message with Roman dignity.",
                    requirement: { duty: 50 },
                    lockMessage: "Requires Roman Duty > 50",
                    action: () => {
                        gameEngine.updateStat("duty", 15);
                        gameEngine.updateStat("trust_rome", 10);
                        gameEngine.remember("heard_rome");
                        gameEngine.addItem("caesar_letter", "Letter from Caesar", "✉");
                        gameEngine.goToScene("scene2_warning");
                    }
                },
                {
                    text: "Ignore messenger for the Queen.",
                    action: () => {
                        gameEngine.updateStat("love", 10);
                        gameEngine.updateStat("duty", -15);
                        gameEngine.updateStat("trust_rome", -10);
                        gameEngine.remember("ignored_rome");
                        gameEngine.goToScene("scene2_warning");
                    }
                }
            ]
        },
        "scene2_warning": {
            type: "warning",
            chapter: 2,
            title: "ACT II",
            text: "THE ESCALATING PRESSURE",
            next: "scene3_news"
        },
        "scene3_news": {
            id: "ACT I, SCENE 3",
            chapter: 2,
            title: "FULVIA’S DEATH",
            background: "images/optimized/egypt_bedroom.webp",
            name: "Messenger",
            text: "Fulvia… is dead, my lord. She died in Sicyon, speaking your name with a fire that Rome could not quench.",
            next: "scene3_antony_1"
        },
        "scene3_antony_1": {
            id: "ACT I, SCENE 3",
            chapter: 2,
            title: "FULVIA’S DEATH",
            name: "Antony",
            text: "(Long silence) That is not mercy. That is punishment. I thought distance would simplify things... I was wrong.",
            next: "scene3_cleopatra_1"
        },
        "scene3_cleopatra_1": {
            id: "ACT I, SCENE 3",
            chapter: 2,
            title: "FULVIA’S DEATH",
            name: "Cleopatra",
            text: "Do you mourn her? Or do you mourn the man you were when you loved her?",
            next: "choice_scene3_fulvia"
        },
        "choice_scene3_fulvia": {
            type: "choice",
            background: "images/optimized/egypt_bedroom.webp",
            choices: [
                {
                    text: "I failed her (Honest Grief).",
                    action: () => {
                        gameEngine.updateStat("mental_state", 15);
                        gameEngine.updateStat("trust_cleopatra", 5);
                        gameEngine.remember("honest_grief");
                        gameEngine.addItem("fulvia_memory", "Fulvia's Memory", "🕯");
                        gameEngine.goToScene("scene4_warning");
                    }
                },
                {
                    text: "She chose her path (Cold).",
                    action: () => {
                        gameEngine.updateStat("love", -10);
                        gameEngine.updateStat("duty", 15);
                        gameEngine.updateStat("mental_state", -10);
                        gameEngine.remember("cold_fulvia");
                        gameEngine.goToScene("scene4_warning");
                    }
                }
            ]
        },
        "scene4_warning": {
            type: "warning",
            chapter: 3,
            title: "ACT III",
            text: "ROME’S JUDGMENT",
            next: "scene4_caesar_1"
        },
        "scene4_caesar_1": {
            id: "ACT I, SCENE 4",
            chapter: 3,
            title: "THE ROMAN SENATE",
            background: "images/optimized/rome_senate.webp",
            name: "Octavius Caesar",
            text: "While Antony hides in luxury, Rome weakens. He fishes, drinks, and wastes the lamps of night in revel.",
            next: "scene4_lepidus_1"
        },
        "scene4_lepidus_1": {
            id: "ACT I, SCENE 4",
            chapter: 3,
            title: "THE ROMAN SENATE",
            name: "Lepidus",
            text: "He was not always like this, Caesar. I must not think there are evils enow to darken all his goodness.",
            next: "scene4_caesar_2"
        },
        "scene4_caesar_2": {
            id: "ACT I, SCENE 4",
            chapter: 3,
            title: "THE ROMAN SENATE",
            name: "Octavius Caesar",
            text: "A divided man cannot rule. The people question his loyalty, and they question because I allow them to. Let us send a final word.",
            next: "choice_scene4_rome"
        },
        "choice_scene4_rome": {
            type: "choice",
            background: "images/optimized/rome_senate.webp",
            mood: "cold",
            choices: [
                {
                    text: "Answer Caesar with a sealed apology.",
                    requirement: { item: "caesar_letter" },
                    lockMessage: "Requires Letter from Caesar",
                    action: () => {
                        gameEngine.updateStat("duty", 15);
                        gameEngine.updateStat("trust_rome", 20);
                        gameEngine.updateStat("influence", 10);
                        gameEngine.remember("sealed_apology");
                        gameEngine.addItem("sealed_pardon", "Sealed Apology", "📜");
                        gameEngine.goToScene("scene5_warning");
                    }
                },
                {
                    text: "Defy Caesar in public.",
                    action: () => {
                        gameEngine.updateStat("love", 10);
                        gameEngine.updateStat("duty", -20);
                        gameEngine.updateStat("trust_rome", -25);
                        gameEngine.updateStat("influence", -10);
                        gameEngine.memory.betrayal_count++;
                        gameEngine.remember("public_defiance");
                        gameEngine.addItem("roman_censure", "Roman Censure", "⚖");
                        gameEngine.goToScene("scene5_warning");
                    }
                },
                {
                    text: "Say nothing and let the Senate guess.",
                    action: () => {
                        gameEngine.updateStat("mental_state", -15);
                        gameEngine.updateStat("trust_cleopatra", -10);
                        gameEngine.updateStat("trust_rome", -10);
                        gameEngine.memory.lies_count++;
                        gameEngine.remember("political_silence");
                        gameEngine.addItem("unanswered_summons", "Unanswered Summons", "⌛");
                        gameEngine.goToScene("scene5_warning");
                    }
                }
            ]
        },
        "scene5_warning": {
            type: "warning",
            chapter: 4,
            title: "ACT IV",
            text: "CLEOPATRA ALONE",
            next: "scene5_cleopatra_1"
        },
        "scene5_cleopatra_1": {
            id: "ACT I, SCENE 5",
            chapter: 4,
            title: "THE QUEEN'S CHAMBER",
            background: "images/optimized/egypt_chamber.webp",
            name: "Cleopatra",
            text: "Silence becomes unbearable when someone leaves part of themselves behind. Rome steals people slowly, Charmian.",
            next: "scene5_charmian_1"
        },
        "scene5_charmian_1": {
            id: "ACT I, SCENE 5",
            chapter: 4,
            title: "THE QUEEN'S CHAMBER",
            name: "Charmian",
            text: "Then perhaps he will return for it, my lady. A man does not leave his heart in a palace without the intent to reclaim it.",
            next: "choice_scene5_cleopatra"
        },
        "choice_scene5_cleopatra": {
            type: "choice",
            background: "images/optimized/egypt_chamber.webp",
            mood: "night",
            choices: [
                {
                    text: "Send Cleopatra's Gift back to Antony.",
                    requirement: { item: "cleopatra_gift" },
                    lockMessage: "Requires Cleopatra's Gift",
                    action: () => {
                        gameEngine.updateStat("love", 20);
                        gameEngine.updateStat("trust_cleopatra", 20);
                        gameEngine.updateStat("duty", -10);
                        gameEngine.remember("gift_returned");
                        gameEngine.addItem("returned_token", "Returned Token", "🏺");
                        gameEngine.goToScene("ending_check");
                    }
                },
                {
                    text: "Prepare Egypt for Rome's arrival.",
                    action: () => {
                        gameEngine.updateStat("duty", 10);
                        gameEngine.updateStat("influence", 15);
                        gameEngine.updateStat("trust_cleopatra", -5);
                        gameEngine.remember("egypt_prepared");
                        gameEngine.addItem("war_accounts", "War Accounts", "📚");
                        gameEngine.goToScene("ending_check");
                    }
                },
                {
                    text: "Close the chamber and trust no one.",
                    action: () => {
                        gameEngine.updateStat("mental_state", -20);
                        gameEngine.updateStat("trust_cleopatra", -15);
                        gameEngine.updateStat("trust_rome", -10);
                        gameEngine.memory.betrayal_count++;
                        gameEngine.remember("sealed_chamber");
                        gameEngine.addItem("sealed_chamber", "Sealed Chamber", "🔒");
                        gameEngine.goToScene("ending_check");
                    }
                }
            ]
        },
        "ending_check": {
            onEnter: () => {
                return gameEngine.chooseEnding();
            }
        },
        "ending_dual_crown": {
            title: "THE DUAL CROWN",
            background: "images/optimized/egypt_palace.webp",
            mood: "warm",
            name: "Antony",
            text: "Rome receives its answer. Egypt keeps its queen. For one impossible season, diplomacy does what armies could not.",
            next: "end_game"
        },
        "ending_abandoned": {
            title: "ABANDONED BY BOTH",
            background: "images/optimized/egypt_palace.webp",
            mood: "dark",
            name: "Antony",
            text: "I tried to hold everything… and now I have nothing. The world is a great field where I have sown only salt.",
            next: "end_game"
        },
        "ending_unstable": {
            title: "A MIND UNRAVELED",
            background: "images/optimized/egypt_chamber.webp",
            mood: "night",
            name: "Antony",
            text: "The shadows… they speak louder than the Senate. I belong only to the madness I've created.",
            next: "end_game"
        },
        "ending_emperor": {
            title: "THE ROMAN TRIUMPH",
            background: "images/optimized/rome_senate.webp",
            mood: "cold",
            name: "Octavius Caesar",
            text: "You chose well, Antony. Rome is stable once more. We stand as brothers, and the world is ours to rule.",
            next: "end_game"
        },
        "ending_cold_regent": {
            title: "THE COLD REGENT",
            background: "images/optimized/rome_senate.webp",
            mood: "cold",
            name: "Antony",
            text: "Love is left outside the Senate doors. Antony survives by becoming useful, precise, and almost unrecognizable.",
            next: "end_game"
        },
        "ending_obsession": {
            title: "THE EGYPTIAN DREAM",
            background: "images/optimized/egypt_palace.webp",
            mood: "warm",
            name: "Cleopatra",
            text: "We stand up peerless, my Antony. Let Rome burn if it must. Here, in the sun of Alexandria, we are gods.",
            next: "end_game"
        },
        "ending_exile": {
            title: "THE QUIET EXILE",
            background: "images/optimized/egypt_garden.webp",
            mood: "exterior",
            name: "Antony",
            text: "No triumph waits. No throne calls. Antony leaves with memory, shame, and enough honesty to remain alive.",
            next: "end_game"
        },
        "ending_last_queen": {
            title: "THE LAST QUEEN",
            background: "images/optimized/egypt_chamber.webp",
            mood: "night",
            name: "Cleopatra",
            text: "The chamber closes. Antony becomes rumor. Cleopatra keeps Egypt breathing one careful hour at a time.",
            next: "end_game"
        }
    }
};

const gameEngine = {
    currentScene: "start",
    lastSafeScene: "start",
    playingSpecificChapter: false,
    chapterLimit: null,
    devMode: false,
    typing: false,
    typingInterval: null,
    warningTimeout: null,
    fullText: "",
    imageCache: {},
    pendingBackground: null,
    backgroundRequestId: 0,
    stats: { love: 50, duty: 50, trust_cleopatra: 50, trust_rome: 50, mental_state: 50, influence: 50 },
    memory: { betrayal_count: 0, lies_count: 0, ignored_rome_count: 0, flags: {}, turns: 0 },
    inventory: [],
    maxChapterReached: 1,
    characterSprites: {
        "Antony": "images/optimized/antony.webp",
        "Cleopatra": "images/optimized/cleopatra.webp",
        "Octavius Caesar": "images/optimized/octavius.webp",
        "Philo": "images/optimized/philo.webp",
        "Demetrius": "images/optimized/demetrius.webp",
        "Messenger": "images/optimized/messenger.webp",
        "Enobarbus": "images/optimized/enobarbarus.webp",
        "Lepidus": "images/optimized/lepidus.webp",
        "Charmian": "images/optimized/charmian.webp"
    },

    init: function() {
        console.log("Engine online.");
        this.preloadImages();
        this.setupListeners();
        this.checkSave();
        this.showScreen("start-screen");
    },

    getImageSources: function() {
        const sources = new Set(Object.values(this.characterSprites));
        sources.add("images/optimized/main_menu.webp");
        Object.values(gameData.scenes).forEach(scene => {
            if (scene.background) sources.add(scene.background);
        });
        return [...sources];
    },

    preloadImages: function() {
        this.getImageSources().forEach(src => {
            if (this.imageCache[src]) return;
            const img = new Image();
            img.decoding = "async";
            img.loading = "eager";
            img.src = src;
            this.imageCache[src] = img;
            if (img.decode) img.decode().catch(() => {});
        });
    },

    setBackground: function(src) {
        const bgEl = document.getElementById("background");
        if (!bgEl || !src || this.pendingBackground === src) return;
        this.pendingBackground = src;
        const requestId = ++this.backgroundRequestId;
        const img = this.imageCache[src] || new Image();
        this.imageCache[src] = img;
        const apply = () => {
            if (requestId !== this.backgroundRequestId) return;
            bgEl.style.backgroundImage = `url('${src}')`;
            this.pendingBackground = null;
        };
        if (img.complete) {
            apply();
            return;
        }
        img.onload = apply;
        img.onerror = () => { this.pendingBackground = null; };
        img.decoding = "async";
        img.loading = "eager";
        img.src = src;
    },

    setSprite: function(sprite, src) {
        if (!sprite || !src) return;
        const img = this.imageCache[src] || new Image();
        this.imageCache[src] = img;
        const apply = () => {
            sprite.src = src;
            sprite.style.display = "block";
            sprite.style.opacity = 1;
        };
        if (img.complete) {
            apply();
            return;
        }
        sprite.style.opacity = 0;
        img.onload = apply;
        img.onerror = () => { sprite.style.display = "none"; };
        img.decoding = "async";
        img.loading = "eager";
        img.src = src;
    },

    toggleDevMode: function() {
        if (!this.devMode) {
            const pass = prompt("ENTER ACCESS CODE:");
            if (pass !== "4231") { alert("ACCESS DENIED"); return; }
        }
        this.devMode = !this.devMode;
        const btn = document.getElementById("dev-toggle");
        const nav = document.getElementById("chapter-nav-container");
        if (this.devMode) {
            btn.innerText = "DEV MODE: ON";
            btn.style.color = "var(--gold)";
            btn.style.borderColor = "var(--gold)";
            nav.classList.remove("hidden");
        } else {
            btn.innerText = "ENABLE DEV MODE (PASS: 4231)";
            btn.style.color = "rgba(157, 124, 74, 0.3)";
            btn.style.borderColor = "rgba(157, 124, 74, 0.1)";
            nav.classList.add("hidden");
        }
        this.updateChapterGrid();
    },

    setupListeners: function() {
        document.getElementById("start-game-btn").onclick = () => this.startGame();
        document.getElementById("continue-game-btn").onclick = () => this.loadGame();
    },

    checkSave: function() {
        const saved = localStorage.getItem("antony_save");
        const max = localStorage.getItem("antony_max_chapter");
        if (max) this.maxChapterReached = parseInt(max, 10) || 1;
        const btn = document.getElementById("continue-game-btn");
        if (saved) btn.classList.remove("hidden");
        else btn.classList.add("hidden");
        this.updateChapterGrid();
    },

    updateChapterGrid: function() {
        const btns = document.querySelectorAll(".chapter-grid button");
        btns.forEach((btn, index) => {
            const chapterNum = index + 1;
            const isUnlocked = chapterNum <= this.maxChapterReached || this.devMode;
            const isFinished = chapterNum <= 4;
            if (!isFinished && !this.devMode) {
                btn.innerText = `[?]`; btn.classList.add("locked"); btn.style.pointerEvents = "none";
            } else if (isUnlocked) {
                btn.classList.remove("locked"); btn.style.opacity = "1"; btn.style.pointerEvents = "auto";
                if (this.devMode && chapterNum > this.maxChapterReached) btn.innerText = `${index + 1} [DEV]`;
                else { const roman = ["I", "II", "III", "IV", "V"]; btn.innerText = roman[index]; }
            } else {
                btn.classList.add("locked"); btn.style.opacity = "0.3"; btn.style.pointerEvents = "none";
            }
        });
    },

    saveGame: function() {
        const data = { scene: this.currentScene, lastSafe: this.lastSafeScene, stats: this.stats, memory: this.memory, inventory: this.inventory };
        localStorage.setItem("antony_save", JSON.stringify(data));
        const scene = gameData.scenes[this.currentScene];
        if (scene && scene.chapter > this.maxChapterReached) {
            this.maxChapterReached = scene.chapter;
            localStorage.setItem("antony_max_chapter", this.maxChapterReached);
        }
    },

    loadGame: function() {
        const saved = localStorage.getItem("antony_save");
        if (saved) {
            let data;
            try {
                data = JSON.parse(saved);
            } catch (error) {
                localStorage.removeItem("antony_save");
                this.checkSave();
                return;
            }
            this.stats = { love: 50, duty: 50, trust_cleopatra: 50, trust_rome: 50, mental_state: 50, influence: 50, ...(data.stats || {}) };
            this.memory = this.normalizeMemory(data.memory);
            this.inventory = data.inventory || [];
            this.lastSafeScene = data.lastSafe || "start";
            this.updateStatDisplay();
            this.updateInventoryUI();
            this.showScreen("game-ui");
            this.goToScene(this.lastSafeScene);
        }
    },

    startGame: function() {
        this.stats = { love: 50, duty: 50, trust_cleopatra: 50, trust_rome: 50, mental_state: 50, influence: 50 };
        this.memory = this.normalizeMemory();
        this.inventory = [];
        this.playingSpecificChapter = false;
        this.chapterLimit = null;
        this.updateStatDisplay();
        this.updateInventoryUI();
        this.showScreen("game-ui");
        this.goToScene("start");
    },

    resetToStart: function() { this.showScreen("start-screen"); this.checkSave(); },

    jumpToChapter: function(id) {
        this.startGame();
        this.playingSpecificChapter = true;
        this.chapterLimit = gameData.scenes[id]?.chapter || 1;
        this.goToScene(id);
    },

    normalizeMemory: function(memory = {}) {
        return {
            betrayal_count: memory.betrayal_count || 0,
            lies_count: memory.lies_count || 0,
            ignored_rome_count: memory.ignored_rome_count || 0,
            flags: memory.flags || {},
            turns: memory.turns || 0
        };
    },

    remember: function(flag) {
        this.memory.flags[flag] = true;
        this.memory.turns++;
    },

    hasFlag: function(flag) {
        return !!this.memory.flags[flag];
    },

    hasItem: function(id) {
        return this.inventory.some(item => item.id === id);
    },

    chooseEnding: function() {
        const s = this.stats;
        const romeScore = s.duty + s.trust_rome + s.influence;
        const cleoScore = s.love + s.trust_cleopatra;
        const balance = Math.abs(romeScore - cleoScore);
        const collapseScore = (100 - s.mental_state) + (this.memory.betrayal_count * 22) + (this.memory.lies_count * 12);

        if (collapseScore >= 105 || s.mental_state <= 20) return "ending_unstable";
        if (this.hasFlag("political_silence") && !this.hasFlag("gift_returned") && !this.hasFlag("sealed_apology") && !this.hasFlag("sealed_chamber")) return "ending_abandoned";
        if (this.hasFlag("sealed_chamber") && s.trust_cleopatra < 45) return "ending_last_queen";
        if (this.hasItem("sealed_pardon") && this.hasItem("cleopatra_gift") && s.mental_state >= 55 && balance <= 45) return "ending_dual_crown";
        if (romeScore >= 190 && this.hasItem("sealed_pardon")) return "ending_emperor";
        if (romeScore >= 170 && this.hasFlag("cold_fulvia")) return "ending_cold_regent";
        if (cleoScore >= 160 && this.hasFlag("gift_returned") && s.duty <= 65) return "ending_obsession";
        if (this.hasFlag("honest_grief") && s.mental_state >= 55 && romeScore < 170 && cleoScore < 170) return "ending_exile";
        if (romeScore < 115 && cleoScore < 115) return "ending_abandoned";
        return romeScore >= cleoScore ? "ending_cold_regent" : "ending_last_queen";
    },

    addItem: function(id, name, icon) {
        if (!this.inventory.find(i => i.id === id)) { this.inventory.push({ id, name, icon }); this.updateInventoryUI(); }
    },

    updateInventoryUI: function() {
        const grid = document.getElementById("inventory-grid");
        if (!grid) return; grid.innerHTML = "";
        this.inventory.forEach(item => {
            const slot = document.createElement("div");
            slot.className = "inventory-slot tooltip";
            slot.setAttribute("data-tooltip", item.name);
            slot.innerHTML = `<span class="inventory-icon">${item.icon || "?"}</span><span class="inventory-name">${item.name}</span>`;
            grid.appendChild(slot);
        });
    },

    showScreen: function(id) {
        const screens = ["start-screen", "game-ui", "game-over", "ending-screen", "chapter-warning"];
        screens.forEach(s => {
            const el = document.getElementById(s);
            if (el) el.classList.toggle("hidden", s !== id);
        });
        if (id === "start-screen") {
            if (this.warningTimeout) {
                clearTimeout(this.warningTimeout);
                this.warningTimeout = null;
            }
            this.setBackground("images/optimized/main_menu.webp");
        }
    },

    updateStat: function(stat, val) {
        if (this.stats[stat] === undefined) this.stats[stat] = 50;
        if (stat === "duty" && val < 0) this.memory.ignored_rome_count++;
        this.stats[stat] = Math.max(0, Math.min(100, this.stats[stat] + val));
        this.updateStatDisplay();
        this.showFeedback(stat, val);
    },

    showFeedback: function(stat, val) {
        const idMap = { love: "love-feedback", duty: "duty-feedback", mental_state: "stability-feedback" };
        const labelMap = { love: "LOVE", duty: "DUTY", mental_state: "MENTAL" };
        const el = document.getElementById(idMap[stat]);
        if (el) {
            el.innerText = `${val > 0 ? '+' : ''}${Math.round(val)} ${labelMap[stat]}`;
            el.className = `stat-feedback ${val > 0 ? 'show-plus' : 'show-minus'}`;
            setTimeout(() => { el.className = "stat-feedback"; }, 2000);
        }
    },

    updateStatDisplay: function() {
        const s = this.stats;
        const lBar = document.getElementById("love-bar");
        const dBar = document.getElementById("duty-bar");
        const sBar = document.getElementById("stability-bar");
        if (lBar) lBar.style.width = s.love + "%";
        if (dBar) dBar.style.width = s.duty + "%";
        if (sBar) sBar.style.width = s.mental_state + "%";
    },

    updateContextPanel: function(scene) {
        const sit = document.getElementById("situation-summary");
        if (sit) sit.innerText = scene.situation || "The chronicle of Antony and Cleopatra continues.";
        const s = this.stats;
        let cleoOp = '"Antony is the space where I breathe."';
        if (s.trust_cleopatra < 30) cleoOp = '"I watch him... and I see a Roman lies behind every Egyptian word."';
        let caesarOp = '"Antony is a partner who needs guidance."';
        if (s.trust_rome < 30) caesarOp = '"He is a traitor to the Republic. He wastes the lamps of night in revel."';
        const cOp = document.getElementById("opinion-cleo");
        const rOp = document.getElementById("opinion-caesar");
        if (cOp) cOp.innerText = cleoOp;
        if (rOp) rOp.innerText = caesarOp;
    },

    handleDialogueClick: function() {
        const dialogueText = document.getElementById("dialogue-text");
        if (this.typing) {
            // SKIP TYPING
            if (this.typingInterval) clearInterval(this.typingInterval);
            dialogueText.textContent = this.fullText;
            this.typing = false;
            return;
        }
        const scene = gameData.scenes[this.currentScene];
        if (scene && scene.next && scene.type !== "choice") { this.goToScene(scene.next); }
    },

    typeText: function(text, element) {
        if (this.typingInterval) clearInterval(this.typingInterval);
        this.typing = true;
        this.fullText = text;
        element.textContent = "";
        let i = 0;
        this.typingInterval = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(this.typingInterval);
                this.typingInterval = null;
                this.typing = false;
            }
        }, 15);
    },

    goToScene: function(id) {
        if (id === "end_game") { this.showEnding(); return; }
        const scene = gameData.scenes[id];
        if (!scene) return;
        if (this.playingSpecificChapter && this.chapterLimit && scene.chapter > this.chapterLimit) {
            this.resetToStart();
            return;
        }
        if (scene.onEnter) {
            const nextId = scene.onEnter();
            if (nextId && nextId !== id) { this.goToScene(nextId); return; }
        }
        this.currentScene = id;
        if (scene.type !== "choice" && scene.type !== "warning") { this.lastSafeScene = id; }
        this.saveGame();
        if (scene.type === "warning") { this.showChapterWarning(scene); return; }
        this.updateContextPanel(scene);
        const indicator = document.getElementById("scene-indicator");
        const title = scene.title || "THE CHRONICLE";
        if (indicator) indicator.innerText = scene.id ? `${scene.id} - ${title}` : title;
        
        const bgEl = document.getElementById("background");
        const containerEl = document.getElementById("game-container");
        
        // Atmospheric Themes
        if (containerEl) {
            containerEl.classList.remove("theme-egypt", "theme-rome", "theme-warm", "theme-cold", "theme-dark", "theme-night", "theme-exterior", "theme-hospital");
            const mood = scene.mood || (scene.background && scene.background.includes("senate") ? "cold" : "warm");
            containerEl.classList.add(`theme-${mood}`);
        }

        if (scene.background) this.setBackground(scene.background);
        const charStage = document.getElementById("character-stage");
        const dialoguePanel = document.getElementById("dialogue-panel");
        const choicePanel = document.getElementById("choice-panel");
        const dialogueText = document.getElementById("dialogue-text");

        if (scene.type === "choice") {
            dialoguePanel.classList.add("hidden");
            choicePanel.classList.remove("hidden");
            charStage.className = "stage-lower";
            choicePanel.innerHTML = "";
            scene.choices.forEach(c => {
                const btn = document.createElement("button");
                btn.className = "choice-btn";
                
                let isLocked = false;
                let reqText = "";
                if (c.requirement) {
                    for (let key in c.requirement) {
                        if (key === "item") { 
                            if (!this.inventory.find(i => i.id === c.requirement[key])) {
                                isLocked = true;
                                reqText = c.lockMessage || `Requires Item: ${c.requirement[key]}`;
                            }
                        }
                        else { 
                            if (this.stats[key] < c.requirement[key]) {
                                isLocked = true;
                                reqText = c.lockMessage || `Requires ${key.replace('_', ' ').toUpperCase()} > ${c.requirement[key]}`;
                            }
                        }
                    }
                }

                if (isLocked && !this.devMode) {
                    btn.classList.add("locked");
                    btn.innerHTML = `🔒 ${c.text}<span class="choice-req">${reqText}</span>`;
                    btn.onclick = (e) => { e.stopPropagation(); };
                } else {
                    if (isLocked && this.devMode) {
                        btn.innerHTML = `[DEV UNLOCK] ${c.text}<span class="choice-req">Originally: ${reqText}</span>`;
                    } else {
                        btn.innerText = c.text;
                    }
                    btn.onclick = () => c.action();
                }
                choicePanel.appendChild(btn);
            });
        } else {
            dialoguePanel.classList.remove("hidden");
            choicePanel.classList.add("hidden");
            charStage.className = "stage-center";
            document.getElementById("name-tag").innerText = scene.name || "ANTONY";
            this.typeText(scene.text, dialogueText);
            const sprite = document.getElementById("character-sprite");
            const path = this.characterSprites[scene.name];
            if (path) this.setSprite(sprite, path);
            else { sprite.style.display = "none"; }
        }
    },

    showChapterWarning: function(w) {
        document.getElementById("warning-title").innerText = w.title;
        document.getElementById("warning-text").innerText = w.text;
        this.showScreen("chapter-warning");
        if (this.warningTimeout) clearTimeout(this.warningTimeout);
        this.warningTimeout = setTimeout(() => {
            this.warningTimeout = null;
            this.showScreen("game-ui");
            this.goToScene(w.next);
        }, 3000);
    },

    showEnding: function() {
        const scene = gameData.scenes[this.currentScene];
        this.showScreen("ending-screen");
        const bgEl = document.getElementById("background");
        if (bgEl && scene.background) this.setBackground(scene.background);
        const containerEl = document.getElementById("game-container");
        if (containerEl) {
            containerEl.classList.remove("theme-egypt", "theme-rome", "theme-warm", "theme-cold", "theme-dark", "theme-night", "theme-exterior", "theme-hospital");
            containerEl.classList.add(`theme-${scene.mood || "dark"}`);
        }
        document.getElementById("ending-title").innerText = scene.title || "THE END";
        document.getElementById("ending-description").innerText = scene.text || "";
        localStorage.removeItem("antony_save");
        this.playingSpecificChapter = false;
    }
};
window.onload = () => gameEngine.init();
