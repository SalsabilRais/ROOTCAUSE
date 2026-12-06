
(() => {
    "use strict";

    const L = (en, fr, ar) => ({ en, fr, ar });

    function tr(value) {
        if (typeof value === "string") return value;

        const lang = document.documentElement.lang || "en";

        return value[lang] || value.en;
    }

    const T = {
        title: L(
            "Virtual Prototyping Lab",
            "Laboratoire de prototypage virtuel",
            "مختبر النماذج الأولية الافتراضية"
        ),

        description: L(
            "Design your circuit, test your firmware with Wokwi and investigate potential errors before building your physical prototype.",
            "Conçois ton circuit, teste ton programme avec Wokwi et analyse les erreurs potentielles avant de réaliser ton prototype physique.",
            "صمم دارتك واختبر برنامجك باستخدام Wokwi وحلل الأخطاء المحتملة قبل بناء النموذج الحقيقي."
        ),

        open: L(
            "Open simulator",
            "Ouvrir le simulateur",
            "فتح المحاكي"
        ),

        allBoards: L(
            "Explore all supported boards",
            "Explorer toutes les cartes disponibles",
            "استكشف جميع اللوحات المتاحة"
        ),

        workspace: L(
            "Project workspace",
            "Espace de travail",
            "مساحة عمل المشروع"
        ),

        projectName: L(
            "Project name",
            "Nom du projet",
            "اسم المشروع"
        ),

        board: L(
            "Microcontroller",
            "Microcontrôleur",
            "المتحكم الدقيق"
        ),

        projectUrl: L(
            "Wokwi project URL (optional)",
            "Lien du projet Wokwi (facultatif)",
            "رابط مشروع Wokwi (اختياري)"
        ),

        openProject: L(
            "Open my Wokwi project",
            "Ouvrir mon projet Wokwi",
            "فتح مشروعي"
        ),

        objective: L(
            "Project objective",
            "Objectif du projet",
            "هدف المشروع"
        ),

        problem: L(
            "Problem or unexpected behavior",
            "Problème ou comportement inattendu",
            "المشكلة أو السلوك غير المتوقع"
        ),

        components: L(
            "Components used",
            "Composants utilisés",
            "المكونات المستخدمة"
        ),

        diagram: L(
            "Circuit configuration — diagram.json",
            "Configuration du circuit — diagram.json",
            "تهيئة الدارة — diagram.json"
        ),

        diagramHelp: L(
            "Copy the contents of diagram.json from your Wokwi project and paste them here.",
            "Copie le contenu du fichier diagram.json de ton projet Wokwi et colle-le ici.",
            "انسخ محتوى ملف diagram.json من مشروع Wokwi والصقه هنا."
        ),

        code: L(
            "Firmware / source code",
            "Firmware / code source",
            "البرنامج / الكود المصدري"
        ),

        codeHelp: L(
            "Paste your Arduino C/C++, MicroPython or other source code.",
            "Colle ton code Arduino C/C++, MicroPython ou autre.",
            "الصق كود Arduino C/C++ أو MicroPython أو غيره."
        ),

        serial: L(
            "Simulation results / serial monitor",
            "Résultats de simulation / moniteur série",
            "نتائج المحاكاة / المراقب التسلسلي"
        ),

        validate: L(
            "Check diagram structure",
            "Vérifier la structure du circuit",
            "تحقق من بنية الدارة"
        ),

        transfer: L(
            "Transfer to Intelligent Lab",
            "Transférer vers Intelligent Lab",
            "إرسال إلى مختبر التحقيق"
        ),

        save: L(
            "Save locally",
            "Sauvegarder localement",
            "حفظ محلي"
        ),

        reset: L(
            "Clear workspace",
            "Vider l'espace de travail",
            "مسح مساحة العمل"
        ),

        workflow: L(
            "Simulation workflow",
            "Démarche de simulation",
            "خطوات المحاكاة"
        ),

        saved: L(
            "Project saved in this browser.",
            "Projet sauvegardé dans ce navigateur.",
            "تم حفظ المشروع في هذا المتصفح."
        ),

        saveError: L(
            "Local storage is unavailable.",
            "La sauvegarde locale est indisponible.",
            "التخزين المحلي غير متاح."
        ),

        transferred: L(
            "Project transferred. Review your information before requesting AI analysis.",
            "Projet transféré. Vérifie tes informations avant de demander une analyse IA.",
            "تم نقل المشروع. راجع المعلومات قبل طلب تحليل الذكاء الاصطناعي."
        ),

        invalidUrl: L(
            "Enter a valid HTTPS Wokwi project URL.",
            "Saisis un lien HTTPS Wokwi valide.",
            "أدخل رابط Wokwi صالحاً."
        ),

        missingProblem: L(
            "Describe the problem or project objective first.",
            "Décris d'abord le problème ou l'objectif du projet.",
            "صف المشكلة أو هدف المشروع أولاً."
        ),

        confirmTransfer: L(
            "Replace the current problem, system information and source code in Intelligent Lab?",
            "Remplacer le problème, les informations système et le code actuels dans Intelligent Lab ?",
            "هل تريد استبدال المشكلة ومعلومات النظام والكود الحالية؟"
        ),

        confirmReset: L(
            "Clear all saved simulation workspace information?",
            "Effacer toutes les informations sauvegardées dans cet espace ?",
            "هل تريد مسح جميع المعلومات المحفوظة؟"
        ),

        safety: L(
            "A successful virtual simulation does not guarantee electrical safety. Real components may have voltage, current, thermal and transient limitations not represented by the simulator.",
            "Une simulation réussie ne garantit pas la sécurité électrique. Les composants réels peuvent présenter des limites de tension, de courant, de température et des phénomènes transitoires non représentés.",
            "نجاح المحاكاة لا يضمن السلامة الكهربائية. قد توجد حدود للجهد والتيار والحرارة وظواهر عابرة لا تمثلها المحاكاة."
        ),

        privacy: L(
            "Local saving stores project information in this browser. Do not save passwords, API keys or confidential code.",
            "La sauvegarde locale conserve les informations dans ce navigateur. N'enregistre pas de mots de passe, clés API ou code confidentiel.",
            "يحفظ التخزين المحلي المعلومات في هذا المتصفح. لا تحفظ كلمات المرور أو المفاتيح السرية."
        ),

        external: L(
            "Simulation is performed on Wokwi in a separate tab. ROOTCAUSE does not automatically retrieve the external simulation results.",
            "La simulation est réalisée sur Wokwi dans un autre onglet. ROOTCAUSE ne récupère pas automatiquement les résultats externes.",
            "تتم المحاكاة على Wokwi في تبويب منفصل. لا يسترجع ROOTCAUSE النتائج الخارجية تلقائياً."
        )
    };

    const boards = [
        {
            id: "esp32",
            name: "ESP32",
            color: "#64748b",
            url: "https://wokwi.com/projects/new/esp32",
            description: L(
                "IoT, Wi-Fi, Bluetooth and embedded applications.",
                "IoT, Wi-Fi, Bluetooth et applications embarquées.",
                "إنترنت الأشياء والاتصال والأنظمة المضمنة."
            )
        },

        {
            id: "arduino",
            name: "Arduino Uno",
            color: "#087f8c",
            url: "https://wokwi.com/projects/new/arduino-uno",
            description: L(
                "Learn electronics and microcontroller programming.",
                "Apprendre l'électronique et la programmation.",
                "تعلم الإلكترونيات وبرمجة المتحكمات."
            )
        },

        {
            id: "stm32",
            name: "STM32",
            color: "#334155",
            url: "https://wokwi.com/projects/new",
            description: L(
                "ARM-based embedded systems and control applications.",
                "Systèmes embarqués ARM et applications de contrôle.",
                "الأنظمة المضمنة وتطبيقات التحكم."
            )
        },

        {
            id: "pico",
            name: "Raspberry Pi Pico",
            color: "#16845b",
            url: "https://wokwi.com/projects/new",
            description: L(
                "RP2040, MicroPython and digital electronics.",
                "RP2040, MicroPython et électronique numérique.",
                "RP2040 وMicroPython والإلكترونيات الرقمية."
            )
        }
    ];

    const STORAGE_KEY = "rootcause-simulation-v1";

    const el = id => document.getElementById(id);

    function defaultState() {
        return {
            name: "",
            board: "ESP32",
            url: "",
            objective: "",
            problem: "",
            components: "",
            diagram: "",
            code: "",
            serial: ""
        };
    }

    function loadState() {
        try {
            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "{}"
            );

            const result = defaultState();

            Object.keys(result).forEach(key => {
                if (typeof saved[key] === "string") {
                    result[key] = saved[key];
                }
            });

            return result;

        } catch {
            return defaultState();
        }
    }

    let state = loadState();

    function putStatus(message) {
        const element = el("sim-status");

        if (element) {
            element.textContent = tr(message);
        }
    }

    // ==========================================
    // BOARD VISUALIZATIONS
    // ==========================================

    function boardSVG(board) {
        let pins = "";

        for (let i = 0; i < 12; i++) {
            pins += `
                <circle cx="47" cy="${23 + i * 9}"
                    r="2.6" fill="#d4b46a"/>

                <circle cx="113" cy="${23 + i * 9}"
                    r="2.6" fill="#d4b46a"/>
            `;
        }

        return `
            <svg viewBox="0 0 160 150"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="${board.name}">

                <rect x="39" y="8"
                    width="82" height="130"
                    rx="7"
                    fill="${board.color}"
                    stroke="#94a3b8"/>

                ${pins}

                <rect x="57" y="17"
                    width="46" height="42"
                    rx="3" fill="#cbd5e1"/>

                <rect x="64" y="72"
                    width="32" height="28"
                    rx="3" fill="#080d16"
                    stroke="#64748b"/>

                <rect x="66" y="126"
                    width="28" height="16"
                    fill="#cbd5e1"/>

                <circle cx="60" cy="112"
                    r="3" fill="#36dfb4"/>

                <path d="M57 67 H102
                    M57 104 H102"
                    stroke="#d4b46a"
                    stroke-width=".7"/>

                <text x="80" y="45"
                    text-anchor="middle"
                    font-size="9"
                    fill="#0c111b"
                    font-weight="bold">

                    MCU

                </text>

            </svg>
        `;
    }

    // ==========================================
    // FORM FIELDS
    // ==========================================

    function field(key, label, rows = 3, extra = "") {
        return `
            <div class="sim-field">
                <label for="sim-${key}">
                    ${tr(label)}
                </label>

                <textarea
                    id="sim-${key}"
                    rows="${rows}"
                    ${extra}
                ></textarea>
            </div>
        `;
    }

    function bindFields() {
        Object.keys(state).forEach(key => {
            const element = el("sim-" + key);

            if (!element) return;

            element.value = state[key];

            element.addEventListener("input", () => {
                state[key] = element.value;

                const output = el("sim-check-output");

                if (output) output.hidden = true;

                putStatus("");
            });
        });
    }

    // ==========================================
    // OPEN WOKWI PROJECT
    // ==========================================

    function openProject() {
        try {
            const url = new URL(state.url.trim());

            const isWokwi =
                url.hostname === "wokwi.com" ||
                url.hostname === "www.wokwi.com";

            if (
                url.protocol !== "https:" ||
                !isWokwi ||
                !url.pathname.startsWith("/projects/") ||
                url.username ||
                url.password
            ) {
                throw new Error("Invalid URL");
            }

            window.open(
                url.href,
                "_blank",
                "noopener,noreferrer"
            );

        } catch {
            putStatus(T.invalidUrl);
        }
    }

    // ==========================================
    // BASIC CIRCUIT STRUCTURE VALIDATION
    // ==========================================

    function checkDiagram() {
        const output = el("sim-check-output");

        output.hidden = false;

        let diagram;

        try {
            diagram = JSON.parse(state.diagram);

        } catch {
            output.textContent = tr(L(
                "ERROR: Invalid JSON. Copy the complete diagram.json file from Wokwi.",
                "ERREUR : JSON invalide. Copie le fichier diagram.json complet depuis Wokwi.",
                "خطأ: JSON غير صالح. انسخ ملف diagram.json كاملاً."
            ));

            return;
        }

        if (
            !diagram ||
            typeof diagram !== "object" ||
            !Array.isArray(diagram.parts) ||
            !Array.isArray(diagram.connections)
        ) {
            output.textContent = tr(L(
                "ERROR: The diagram must contain parts and connections arrays.",
                "ERREUR : le diagramme doit contenir les tableaux parts et connections.",
                "خطأ: يجب أن يحتوي المخطط على parts وconnections."
            ));

            return;
        }

        const errors = [];
        const ids = new Set();

        diagram.parts.forEach((part, index) => {

            if (
                !part ||
                typeof part.id !== "string" ||
                !part.id ||
                typeof part.type !== "string" ||
                !part.type
            ) {
                errors.push(`Invalid component #${index + 1}`);
                return;
            }

            if (ids.has(part.id)) {
                errors.push(`Duplicate component ID: ${part.id}`);
            }

            ids.add(part.id);
        });

        diagram.connections.forEach((connection, index) => {

            if (
                !Array.isArray(connection) ||
                connection.length < 2
            ) {
                errors.push(`Invalid connection #${index + 1}`);
                return;
            }

            connection.slice(0, 2).forEach(endpoint => {

                if (
                    typeof endpoint !== "string" ||
                    !endpoint.includes(":")
                ) {
                    errors.push(
                        `Invalid endpoint in connection #${index + 1}`
                    );
                    return;
                }

                const componentId = endpoint.split(":")[0];

                // Wokwi internal endpoints begin with $.
                if (
                    !ids.has(componentId) &&
                    !componentId.startsWith("$")
                ) {
                    errors.push(
                        `Unknown component: ${componentId}`
                    );
                }
            });
        });

        const lines = [
            `Components: ${diagram.parts.length}`,
            `Connections: ${diagram.connections.length}`,
            ""
        ];

        if (errors.length) {
            lines.push("STRUCTURAL ISSUES:");

            errors.forEach(error => {
                lines.push("⚠ " + error);
            });

        } else {
            lines.push(tr(L(
                "✓ Basic diagram structure is valid.",
                "✓ La structure de base du diagramme est valide.",
                "✓ البنية الأساسية للمخطط صالحة."
            )));
        }

        lines.push("");
        lines.push(tr(L(
            "This check does not validate pin compatibility, voltage, current, electrical safety or firmware correctness.",
            "Cette vérification ne valide pas les broches, les tensions, les courants, la sécurité électrique ou le firmware.",
            "لا يتحقق هذا الفحص من توافق الأطراف أو الجهد أو التيار أو السلامة الكهربائية أو صحة البرنامج."
        )));

        output.textContent = lines.join("\n");
    }

    // ==========================================
    // TRANSFER TO INTELLIGENT LAB
    // ==========================================

    function writeField(id, value) {
        const element = el(id);

        if (!element) return;

        element.value = value;

        element.dispatchEvent(
            new Event("input", { bubbles: true })
        );
    }

    function transferProject() {
        const problem =
            state.problem.trim() ||
            state.objective.trim();

        if (!problem) {
            putStatus(T.missingProblem);
            return;
        }

        if (!el("fi-problem")) {
            putStatus("Intelligent Lab is not available.");
            return;
        }

        const destinationIds = [
            "fi-problem",
            "fi-expected",
            "fi-observed",
            "fi-components",
            "fi-wiring",
            "fi-code"
        ];

        const hasExistingData = destinationIds.some(id => {
            return el(id)?.value.trim();
        });

        if (
            hasExistingData &&
            !confirm(tr(T.confirmTransfer))
        ) {
            return;
        }

        writeField(
            "fi-problem",
            [
                state.name,
                problem,
                state.url
            ].filter(Boolean).join("\n")
        );

        writeField(
            "fi-expected",
            state.objective
        );

        writeField(
            "fi-observed",
            [
                state.problem,
                state.serial
            ].filter(Boolean).join("\n\n")
        );

        writeField(
            "fi-components",
            [
                state.board,
                state.components
            ].filter(Boolean).join("\n")
        );

        writeField(
            "fi-wiring",
            state.diagram
        );

        writeField(
            "fi-code",
            state.code
        );

        putStatus(T.transferred);

        const section = el("free-investigation");

        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }

    // ==========================================
    // LOCAL SAVE AND RESET
    // ==========================================

    function saveProject() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(state)
            );

            putStatus(T.saved);

        } catch {
            putStatus(T.saveError);
        }
    }

    function resetProject() {
        if (!confirm(tr(T.confirmReset))) {
            return;
        }

        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch {
            putStatus(T.saveError);
            return;
        }

        state = defaultState();

        render();
    }

    // ==========================================
    // MAIN INTERFACE
    // ==========================================

    function render() {
        const root = el("simulation");

        if (!root) return;

        root.innerHTML = `

            <p class="sim-eyebrow">
                ROOTCAUSE · BUILD BEFORE POWERING
            </p>

            <h2>${tr(T.title)}</h2>

            <p class="sim-description">
                ${tr(T.description)}
            </p>

            <div class="sim-board-grid">

                ${boards.map(board => `
                    <article class="sim-board">

                        ${boardSVG(board)}

                        <h3>${board.name}</h3>

                        <p>${tr(board.description)}</p>

                        <a class="sim-button"
                            href="${board.url}"
                            target="_blank"
                            rel="noopener noreferrer">

                            ${tr(T.open)} ↗

                        </a>

                    </article>
                `).join("")}

            </div>

            <a class="sim-button secondary"
                href="https://wokwi.com/projects/new"
                target="_blank"
                rel="noopener noreferrer">

                ${tr(T.allBoards)} ↗

            </a>

            <p class="sim-note">
                ${tr(T.external)}
            </p>

            <div class="sim-warning">
                ⚠ ${tr(T.safety)}
            </div>

            <div class="sim-layout">

                <div>

                    <div class="sim-panel">

                        <p class="sim-eyebrow">
                            STEP 01
                        </p>

                        <h3>${tr(T.workspace)}</h3>

                        <div class="sim-field">

                            <label for="sim-name">
                                ${tr(T.projectName)}
                            </label>

                            <input id="sim-name" type="text">

                        </div>

                        <div class="sim-field">

                            <label for="sim-board">
                                ${tr(T.board)}
                            </label>

                            <select id="sim-board">

                                ${[
                                    "ESP32",
                                    "Arduino Uno",
                                    "Arduino Mega",
                                    "STM32",
                                    "Raspberry Pi Pico",
                                    "Other"
                                ].map(board => `
                                    <option value="${board}">
                                        ${board}
                                    </option>
                                `).join("")}

                            </select>

                        </div>

                        <div class="sim-field">

                            <label for="sim-url">
                                ${tr(T.projectUrl)}
                            </label>

                            <input id="sim-url" type="url"
                                placeholder="https://wokwi.com/projects/...">

                        </div>

                        <button type="button"
                            class="sim-button secondary"
                            id="sim-open">

                            ${tr(T.openProject)} ↗

                        </button>

                        ${field("objective", T.objective)}

                        ${field("problem", T.problem)}

                        ${field("components", T.components)}

                    </div>

                    <div class="sim-panel">

                        <p class="sim-eyebrow">
                            STEP 02 · HARDWARE
                        </p>

                        <h3>${tr(T.diagram)}</h3>

                        <p class="sim-note">
                            ${tr(T.diagramHelp)}
                        </p>

                        ${field(
                            "diagram",
                            "diagram.json",
                            12,
                            'class="sim-editor" spellcheck="false"'
                        )}

                        <button type="button"
                            class="sim-button"
                            id="sim-validate">

                            ${tr(T.validate)}

                        </button>

                        <div class="sim-check-result"
                            id="sim-check-output"
                            aria-live="polite"
                            hidden></div>

                    </div>

                    <div class="sim-panel">

                        <p class="sim-eyebrow">
                            STEP 03 · SOFTWARE
                        </p>

                        <h3>${tr(T.code)}</h3>

                        <p class="sim-note">
                            ${tr(T.codeHelp)}
                        </p>

                        ${field(
                            "code",
                            T.code,
                            12,
                            'class="sim-editor" spellcheck="false"'
                        )}

                    </div>

                    <div class="sim-panel">

                        <p class="sim-eyebrow">
                            STEP 04 · RESULTS
                        </p>

                        <h3>${tr(T.serial)}</h3>

                        ${field(
                            "serial",
                            T.serial,
                            8,
                            'class="sim-serial" spellcheck="false"'
                        )}

                        <div class="sim-actions">

                            <button type="button"
                                class="sim-button"
                                id="sim-transfer">

                                ${tr(T.transfer)}

                            </button>

                            <button type="button"
                                class="sim-button secondary"
                                id="sim-save">

                                ${tr(T.save)}

                            </button>

                            <button type="button"
                                class="sim-button secondary"
                                id="sim-reset">

                                ${tr(T.reset)}

                            </button>

                        </div>

                        <p class="sim-status"
                            id="sim-status"
                            aria-live="polite"></p>

                        <p class="sim-note">
                            ${tr(T.privacy)}
                        </p>

                    </div>

                </div>

                <aside>

                    <div class="sim-panel">

                        <p class="sim-eyebrow">
                            ENGINEERING PROCESS
                        </p>

                        <h3>${tr(T.workflow)}</h3>

                        ${[
                            L(
                                "Select a microcontroller.",
                                "Sélectionner un microcontrôleur.",
                                "اختر المتحكم."
                            ),
                            L(
                                "Build the circuit in Wokwi.",
                                "Réaliser le circuit dans Wokwi.",
                                "ابن الدارة."
                            ),
                            L(
                                "Write and test the firmware.",
                                "Écrire et tester le firmware.",
                                "اكتب واختبر البرنامج."
                            ),
                            L(
                                "Record simulation observations.",
                                "Enregistrer les observations.",
                                "سجل الملاحظات."
                            ),
                            L(
                                "Import code and diagram into ROOTCAUSE.",
                                "Importer le code et le circuit dans ROOTCAUSE.",
                                "استورد الكود والمخطط."
                            ),
                            L(
                                "Check the diagram structure.",
                                "Vérifier la structure du diagramme.",
                                "تحقق من بنية المخطط."
                            ),
                            L(
                                "Transfer to the AI Engineering Mentor.",
                                "Transférer vers le mentor IA.",
                                "أرسل إلى المرشد الذكي."
                            ),
                            L(
                                "Verify recommendations before physical implementation.",
                                "Vérifier les recommandations avant la réalisation physique.",
                                "تحقق من التوصيات قبل التنفيذ الحقيقي."
                            )
                        ].map((step, index) => `
                            <div class="sim-step">
                                <strong>
                                    ${String(index + 1).padStart(2, "0")}
                                </strong>

                                ${tr(step)}
                            </div>
                        `).join("")}

                    </div>

                    <div class="sim-panel">

                        <h3>Wokwi Documentation</h3>

                        <a class="sim-button secondary"
                            href="https://docs.wokwi.com/"
                            target="_blank"
                            rel="noopener noreferrer">

                            Documentation ↗

                        </a>

                        <a class="sim-button secondary"
                            href="https://docs.wokwi.com/diagram-format"
                            target="_blank"
                            rel="noopener noreferrer">

                            Diagram JSON ↗

                        </a>

                    </div>

                </aside>

            </div>
        `;

        bindFields();

        el("sim-open").onclick = openProject;

        el("sim-validate").onclick = checkDiagram;

        el("sim-transfer").onclick = transferProject;

        el("sim-save").onclick = saveProject;

        el("sim-reset").onclick = resetProject;
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            render
        );
    } else {
        render();
    }

    document.addEventListener(
        "languageChanged",
        render
    );

})();
