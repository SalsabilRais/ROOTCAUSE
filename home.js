
(() => {
    "use strict";

    const L = (en, fr, ar) => ({ en, fr, ar });

    function tr(value) {
        return value[document.documentElement.lang] ||
            value.en;
    }

    const T = {
        slogan1: L(
            "Beyond the code.",
            "Au-delà du code.",
            "ما وراء البرمجة."
        ),

        slogan2: L(
            "Beyond the answers.",
            "Au-delà des réponses.",
            "ما وراء الإجابات."
        ),

        slogan3: L(
            "Think like an engineer.",
            "Pense comme un ingénieur.",
            "فكّر كمهندس."
        ),

        description: L(
            "Develop your engineering intuition through experimentation, simulation and evidence-based reasoning. Use AI as a mentor, not as a substitute for thinking.",
            "Développe ton intuition d'ingénieur grâce à l'expérimentation, à la simulation et au raisonnement fondé sur les preuves. Utilise l'IA comme mentor, et non comme substitut à la réflexion.",
            "طوّر حدسك الهندسي من خلال التجربة والمحاكاة والاستدلال المبني على الأدلة. استخدم الذكاء الاصطناعي كمرشد وليس بديلاً عن التفكير."
        ),

        explore: L(
            "Explore the labs",
            "Explorer les laboratoires",
            "استكشف المختبرات"
        ),

        investigate: L(
            "Start investigating",
            "Commencer une investigation",
            "ابدأ التحقيق"
        ),

        workspace: L(
            "Your engineering workspace",
            "Ton espace de travail d'ingénieur",
            "مساحة عملك الهندسية"
        ),

        open: L(
            "Explore",
            "Explorer",
            "استكشف"
        )
    };

    const labs = [
        {
            id: "learning",
            icon: "[01]",
            title: L(
                "Learning Lab",
                "Laboratoire d'apprentissage",
                "مختبر التعلم"
            ),

            description: L(
                "Understand PWM, I²C, GPIO, ADC, gyroscopes and PID through interactive experiments.",
                "Comprends le PWM, l'I²C, les GPIO, l'ADC, le gyroscope et le PID grâce aux expériences interactives.",
                "تعلم PWM وI²C وGPIO وADC والجيروسكوب وPID عبر التجارب التفاعلية."
            )
        },

        {
            id: "training",
            icon: "[02]",
            title: L(
                "Training Lab",
                "Laboratoire d'entraînement",
                "مختبر التدريب"
            ),

            description: L(
                "Investigate realistic engineering failures and discover their root causes.",
                "Analyse des pannes réalistes et découvre leurs causes profondes.",
                "حقق في الأعطال الهندسية واكتشف أسبابها الجذرية."
            )
        },

        {
            id: "simulation",
            icon: "[03]",
            title: L(
                "Virtual Prototyping Lab",
                "Prototypage virtuel",
                "مختبر النماذج الافتراضية"
            ),

            description: L(
                "Design circuits and test embedded firmware with Wokwi.",
                "Conçois des circuits et teste tes programmes embarqués avec Wokwi.",
                "صمم الدارات واختبر البرامج المضمنة باستخدام Wokwi."
            )
        },

        {
            id: "safety",
            icon: "[04]",
            title: L(
                "Electrical Safety Checker",
                "Sécurité électrique",
                "السلامة الكهربائية"
            ),

            description: L(
                "Calculate electrical parameters and identify potential wiring hazards.",
                "Calcule les paramètres électriques et identifie les risques de câblage.",
                "احسب المعلمات الكهربائية وحدد مخاطر التوصيلات المحتملة."
            )
        },

        {
            id: "free-investigation",
            icon: "[05]",
            title: L(
                "Intelligent Investigation Lab",
                "Investigation intelligente",
                "مختبر التحقيق الذكي"
            ),

            description: L(
                "Build hypotheses, collect evidence and request personalized AI feedback.",
                "Formule des hypothèses, collecte des preuves et demande un retour personnalisé à l'IA.",
                "ضع الفرضيات واجمع الأدلة واحصل على تقييم من الذكاء الاصطناعي."
            )
        },

        {
            id: "real-project",
            icon: "[06]",
            title: L(
                "Real Project Lab",
                "Laboratoire de projets réels",
                "مختبر المشاريع الحقيقية"
            ),

            description: L(
                "Apply structured engineering reasoning to your own technical projects.",
                "Applique une démarche de raisonnement structurée à tes propres projets techniques.",
                "طبق التفكير الهندسي المنظم على مشاريعك التقنية."
            )
        }
    ];


    // =========================================
    // ELECTRONIC CHIP VISUALIZATION
    // =========================================

    function chipVisual() {
        let pins = "";
        let nodes = "";

        for (let i = 0; i < 10; i++) {
            const p = 133 + i * 15;

            pins += `
                <path d="
                    M${p} 105 V125
                    M${p} 275 V295
                    M105 ${p} H125
                    M275 ${p} H295
                "
                stroke="#36dfb4"
                stroke-width="3"/>
            `;
        }

        for (let i = 0; i < 8; i++) {

            const angle = i * Math.PI / 4;

            const x = 200 + 165 * Math.cos(angle);
            const y = 200 + 165 * Math.sin(angle);

            nodes += `
                <circle
                    class="rc-node"
                    cx="${x}"
                    cy="${y}"
                    r="5"
                    fill="#36dfb4"
                    style="animation-delay:${i * 0.25}s"
                />
            `;
        }

        return `
            <svg
                viewBox="0 0 400 400"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="ROOTCAUSE microchip">

                <g fill="none"
                    stroke="#36dfb4"
                    opacity=".3">

                    <circle cx="200" cy="200" r="165"/>

                    <circle cx="200" cy="200" r="145"/>

                    <path d="
                        M200 35 V105
                        M200 295 V365
                        M35 200 H105
                        M295 200 H365
                        M83 83 L125 125
                        M317 83 L275 125
                        M83 317 L125 275
                        M317 317 L275 275
                    "/>

                </g>

                <g class="rc-orbit">

                    <circle
                        cx="200" cy="200" r="183"
                        fill="none"
                        stroke="#36dfb4"
                        stroke-width="1"
                        stroke-dasharray="5 12"
                        opacity=".5"
                    />

                </g>

                ${nodes}

                <g class="rc-chip">

                    ${pins}

                    <rect
                        x="125" y="125"
                        width="150" height="150"
                        rx="18"
                        fill="#12312f"
                        stroke="#36dfb4"
                        stroke-width="3"
                    />

                    <rect
                        x="138" y="138"
                        width="124" height="124"
                        rx="10"
                        fill="#0e131b"
                        stroke="#36dfb455"
                    />

                    <text
                        x="200" y="192"
                        fill="#ffffff"
                        font-size="26"
                        text-anchor="middle"
                        font-weight="900">

                        ROOT

                    </text>

                    <text
                        x="200" y="222"
                        fill="#36dfb4"
                        font-size="26"
                        text-anchor="middle"
                        font-weight="900">

                        CAUSE

                    </text>

                </g>

            </svg>
        `;
    }


    // =========================================
    // RENDER HOME PAGE
    // =========================================

    function renderHome() {

        const home = document.getElementById("home");

        if (!home) return;

        const content = home.querySelector(".hero-content");

        if (!content) return;

        const title = content.querySelector("h1");

        if (title) {

            title.removeAttribute("data-i18n");

            title.innerHTML = `
                <span>${tr(T.slogan1)}</span>
                <span>${tr(T.slogan2)}</span>
                <span class="hero-accent">
                    ${tr(T.slogan3)}
                </span>
            `;
        }

        const description =
            content.querySelector(".hero-description");

        if (description) {

            description.removeAttribute("data-i18n");

            description.textContent =
                tr(T.description);
        }

        const label =
            content.querySelector(".section-label");

        if (label) {

            label.removeAttribute("data-i18n");

            label.textContent =
                "THE ENGINEERING REASONING LAB · V2.0";
        }

        const buttons =
            content.querySelector(".hero-buttons");

        if (buttons) {

            buttons.innerHTML = `
                <a href="#rc-workspace"
                    class="btn btn-primary">

                    ${tr(T.explore)} →

                </a>

                <a href="#free-investigation"
                    class="btn btn-secondary">

                    ${tr(T.investigate)}

                </a>
            `;
        }


        // Add animated microchip.

        let visual =
            home.querySelector(".rc-hero-visual");

        if (!visual) {

            visual = document.createElement("div");

            visual.className = "rc-hero-visual";

            content.after(visual);
        }

        visual.innerHTML = chipVisual();


        // Add platform statistics.

        let stats =
            home.querySelector(".rc-home-stats");

        if (!stats) {

            stats = document.createElement("div");

            stats.className = "rc-home-stats";

            home.appendChild(stats);
        }

        const items = [
            {
                value: "06",
                label: L(
                    "Learning modules",
                    "Modules pédagogiques",
                    "وحدات تعليمية"
                )
            },

            {
                value: "03",
                label: L(
                    "Debugging challenges",
                    "Défis de diagnostic",
                    "تحديات التشخيص"
                )
            },

            {
                value: "AI",
                label: L(
                    "Engineering mentor",
                    "Mentor d'ingénierie",
                    "مرشد هندسي"
                )
            },

            {
                value: "04",
                label: L(
                    "Safety tools",
                    "Outils de sécurité",
                    "أدوات السلامة"
                )
            }
        ];

        stats.innerHTML = items.map(item => `
            <div class="rc-stat">

                <strong>${item.value}</strong>

                <span>${tr(item.label)}</span>

            </div>
        `).join("");


        // Add laboratory cards.

        let workspace =
            document.getElementById("rc-workspace");

        if (!workspace) {

            workspace = document.createElement("div");

            workspace.id = "rc-workspace";

            workspace.className = "rc-workspace";

            home.appendChild(workspace);
        }

        workspace.innerHTML = `
            <h2>${tr(T.workspace)}</h2>

            <div class="rc-lab-grid">

                ${labs.map(lab => `
                    <a href="#${lab.id}"
                        class="rc-lab-card">

                        <div class="rc-lab-icon">

                            ${lab.icon}

                        </div>

                        <h3>${tr(lab.title)}</h3>

                        <p>${tr(lab.description)}</p>

                        <span class="rc-lab-link">

                            ${tr(T.open)} →

                        </span>

                    </a>
                `).join("")}

            </div>
        `;
    }


    // =========================================
    // COMPACT NAVIGATION
    // =========================================

    function updateNavigation() {

        const labels = {
            "#home": L(
                "Home", "Accueil", "الرئيسية"
            ),

            "#learning": L(
                "Learn", "Apprendre", "تعلم"
            ),

            "#training": L(
                "Train", "Entraînement", "تدريب"
            ),

            "#simulation": L(
                "Simulate", "Simuler", "محاكاة"
            ),

            "#safety": L(
                "Safety", "Sécurité", "السلامة"
            ),

            "#free-investigation": L(
                "Investigate", "Investiguer", "تحقيق"
            ),

            "#real-project": L(
                "Projects", "Projets", "مشاريع"
            ),

            "#about": L(
                "About", "À propos", "حول"
            )
        };

        document.querySelectorAll(".nav-links a")
            .forEach(link => {

                const href =
                    link.getAttribute("href");

                if (labels[href]) {

                    link.removeAttribute("data-i18n");

                    link.textContent =
                        tr(labels[href]);
                }

            });
    }


    // =========================================
    // INITIALIZATION
    // =========================================

    function init() {
        renderHome();
        updateNavigation();
    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            init
        );

    } else {
        init();
    }

    document.addEventListener(
        "languageChanged",
        init
    );

})();
