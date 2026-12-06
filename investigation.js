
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
            "Intelligent Investigation Lab",
            "Laboratoire d'investigation intelligente",
            "مختبر التحقيق الذكي"
        ),

        description: L(
            "Investigate any engineering problem. Build hypotheses, design experiments, collect evidence and justify your solution.",
            "Analyse librement un problème technique. Formule des hypothèses, réalise des expériences, collecte des preuves et justifie ta solution.",
            "حلل أي مشكلة هندسية بحرية. اقترح فرضيات وصمم تجارب واجمع الأدلة وبرر الحل."
        ),

        problem: L(
            "Define the problem",
            "Définir le problème",
            "تحديد المشكلة"
        ),

        expected: L(
            "Expected behavior",
            "Comportement attendu",
            "السلوك المتوقع"
        ),

        observed: L(
            "Observed behavior",
            "Comportement observé",
            "السلوك الملاحظ"
        ),

        system: L(
            "System information",
            "Informations sur le système",
            "معلومات النظام"
        ),

        components: L(
            "Components and hardware",
            "Composants et matériel",
            "المكونات والأجهزة"
        ),

        wiring: L(
            "Describe your wiring",
            "Décris ton câblage",
            "صف التوصيلات"
        ),

        code: L(
            "Source code (optional)",
            "Code source (facultatif)",
            "الكود المصدري (اختياري)"
        ),

        hypotheses: L(
            "Your hypotheses",
            "Tes hypothèses",
            "فرضياتك"
        ),

        hypothesis: L(
            "Hypothesis",
            "Hypothèse",
            "فرضية"
        ),

        cause: L(
            "What could explain the failure?",
            "Quelle pourrait être la cause de la panne ?",
            "ما السبب المحتمل للعطل؟"
        ),

        reason: L(
            "Why do you suspect this cause?",
            "Pourquoi suspectes-tu cette cause ?",
            "لماذا تشك في هذا السبب؟"
        ),

        addHyp: L(
            "+ Add hypothesis",
            "+ Ajouter une hypothèse",
            "+ إضافة فرضية"
        ),

        experiments: L(
            "Design your experiments",
            "Concevoir tes expériences",
            "تصميم التجارب"
        ),

        experiment: L(
            "Experiment",
            "Expérience",
            "تجربة"
        ),

        test: L(
            "What will you test?",
            "Quel test vas-tu effectuer ?",
            "ماذا ستختبر؟"
        ),

        prediction: L(
            "Predicted result",
            "Résultat prédit",
            "النتيجة المتوقعة"
        ),

        result: L(
            "Actual result / measurement",
            "Résultat réel / mesure",
            "النتيجة الفعلية / القياس"
        ),

        interpretation: L(
            "What does this evidence tell you?",
            "Que démontre cette preuve ?",
            "ماذا يخبرك هذا الدليل؟"
        ),

        addTest: L(
            "+ Add experiment",
            "+ Ajouter une expérience",
            "+ إضافة تجربة"
        ),

        solution: L(
            "Solution and verification",
            "Solution et vérification",
            "الحل والتحقق"
        ),

        diagnosis: L(
            "Suspected or confirmed root cause",
            "Cause racine suspectée ou confirmée",
            "السبب الجذري المحتمل أو المؤكد"
        ),

        fix: L(
            "Proposed solution",
            "Solution proposée",
            "الحل المقترح"
        ),

        verification: L(
            "How did you verify your solution?",
            "Comment as-tu vérifié ta solution ?",
            "كيف تحققت من الحل؟"
        ),

        remove: L(
            "Remove",
            "Supprimer",
            "حذف"
        ),

        mentor: L(
            "Engineering Mentor",
            "Mentor d'ingénierie",
            "المرشد الهندسي"
        ),

        offline: L(
            "Rule-based guidance",
            "Guidage basé sur des règles",
            "إرشاد قائم على القواعد"
        ),

        mentorNote: L(
            "This local mentor checks the completeness of your investigation. It does not yet evaluate technical correctness using AI.",
            "Ce mentor local vérifie si ton investigation est complète. Il n'évalue pas encore la validité technique avec une IA.",
            "يتحقق هذا المرشد المحلي من اكتمال التحقيق، ولا يقيّم بعد الصحة التقنية باستخدام الذكاء الاصطناعي."
        ),

        analyze: L(
            "Review my investigation",
            "Examiner mon investigation",
            "مراجعة التحقيق"
        ),

        progress: L(
            "Investigation completeness",
            "Complétude de l'investigation",
            "اكتمال التحقيق"
        ),

        report: L(
            "Generate report",
            "Générer le rapport",
            "إنشاء التقرير"
        ),

        download: L(
            "Download report",
            "Télécharger le rapport",
            "تنزيل التقرير"
        ),

        reset: L(
            "New investigation",
            "Nouvelle investigation",
            "تحقيق جديد"
        ),

        resetConfirm: L(
            "Start a new investigation? Current entries will be cleared.",
            "Commencer une nouvelle investigation ? Les données actuelles seront effacées.",
            "بدء تحقيق جديد؟ سيتم مسح البيانات الحالية."
        ),

        safety: L(
            "Safety reminder: verify voltage limits, polarity and current requirements before powering a real circuit.",
            "Sécurité : vérifie les tensions admissibles, la polarité et les courants avant d'alimenter un circuit réel.",
            "تذكير بالسلامة: تحقق من الجهد والقطبية والتيار قبل تشغيل الدارة الحقيقية."
        ),

        missing: L(
            "Not provided",
            "Non renseigné",
            "غير متوفر"
        )
    };

    const el = id => document.getElementById(id);

    function newHypothesis() {
        return {
            cause: "",
            reason: ""
        };
    }

    function newExperiment() {
        return {
            test: "",
            prediction: "",
            result: "",
            interpretation: ""
        };
    }

    function newState() {
        return {
            problem: "",
            expected: "",
            observed: "",
            components: "",
            wiring: "",
            code: "",
            hypotheses: [newHypothesis()],
            experiments: [newExperiment()],
            diagnosis: "",
            fix: "",
            verification: ""
        };
    }

    let state = newState();
    let currentReport = "";

    const fields = [
        "problem",
        "expected",
        "observed",
        "components",
        "wiring",
        "code",
        "diagnosis",
        "fix",
        "verification"
    ];

    function field(key, label, rows = 3) {
        return `
            <div class="fi-field">
                <label for="fi-${key}">
                    ${tr(label)}
                </label>

                <textarea
                    id="fi-${key}"
                    rows="${rows}"
                    spellcheck="${key !== "code"}"
                ></textarea>
            </div>
        `;
    }

    function dynamicField(
        group,
        index,
        key,
        label,
        rows = 2
    ) {
        return `
            <div class="fi-field">
                <label for="fi-${group}-${index}-${key}">
                    ${tr(label)}
                </label>

                <textarea
                    id="fi-${group}-${index}-${key}"
                    data-group="${group}"
                    data-index="${index}"
                    data-key="${key}"
                    rows="${rows}"
                ></textarea>
            </div>
        `;
    }

    function invalidateReport() {
        currentReport = "";

        const report = el("fi-report");
        const download = el("fi-download");

        if (report) report.hidden = true;
        if (download) download.disabled = true;
    }

    function bindFields() {
        fields.forEach(key => {
            const element = el("fi-" + key);

            element.value = state[key];

            element.addEventListener("input", () => {
                state[key] = element.value;

                invalidateReport();
                updateProgress();
            });
        });
    }

    function bindDynamicFields(container) {
        container
            .querySelectorAll("[data-group]")
            .forEach(element => {
                const group = element.dataset.group;
                const index = Number(element.dataset.index);
                const key = element.dataset.key;

                element.value = state[group][index][key];

                element.addEventListener("input", () => {
                    state[group][index][key] = element.value;

                    invalidateReport();
                    updateProgress();
                });
            });
    }

    // =====================================
    // FREE HYPOTHESES
    // =====================================

    function renderHypotheses() {
        const container = el("fi-hypotheses");

        container.innerHTML = state.hypotheses
            .map((item, index) => `
                <div class="fi-item">

                    <div class="fi-item-header">

                        <span class="fi-number">
                            ${tr(T.hypothesis)} ${index + 1}
                        </span>

                        <button type="button"
                            class="fi-button danger"
                            data-remove-hyp="${index}">

                            ${tr(T.remove)}
                        </button>

                    </div>

                    ${dynamicField(
                        "hypotheses",
                        index,
                        "cause",
                        T.cause
                    )}

                    ${dynamicField(
                        "hypotheses",
                        index,
                        "reason",
                        T.reason
                    )}

                </div>
            `).join("");

        bindDynamicFields(container);

        container
            .querySelectorAll("[data-remove-hyp]")
            .forEach(button => {
                button.onclick = () => {
                    const index = Number(
                        button.dataset.removeHyp
                    );

                    state.hypotheses.splice(index, 1);

                    invalidateReport();
                    renderHypotheses();
                    updateProgress();
                };
            });
    }

    // =====================================
    // FREE EXPERIMENTS
    // =====================================

    function renderExperiments() {
        const container = el("fi-experiments");

        container.innerHTML = state.experiments
            .map((item, index) => `
                <div class="fi-item">

                    <div class="fi-item-header">

                        <span class="fi-number">
                            ${tr(T.experiment)} ${index + 1}
                        </span>

                        <button type="button"
                            class="fi-button danger"
                            data-remove-test="${index}">

                            ${tr(T.remove)}
                        </button>

                    </div>

                    ${dynamicField(
                        "experiments",
                        index,
                        "test",
                        T.test
                    )}

                    ${dynamicField(
                        "experiments",
                        index,
                        "prediction",
                        T.prediction
                    )}

                    ${dynamicField(
                        "experiments",
                        index,
                        "result",
                        T.result
                    )}

                    ${dynamicField(
                        "experiments",
                        index,
                        "interpretation",
                        T.interpretation
                    )}

                </div>
            `).join("");

        bindDynamicFields(container);

        container
            .querySelectorAll("[data-remove-test]")
            .forEach(button => {
                button.onclick = () => {
                    const index = Number(
                        button.dataset.removeTest
                    );

                    state.experiments.splice(index, 1);

                    invalidateReport();
                    renderExperiments();
                    updateProgress();
                };
            });
    }

    // =====================================
    // INVESTIGATION PROGRESS
    // =====================================

    function filled(value) {
        return Boolean(value && value.trim());
    }

    function getChecks() {
        return [
            {
                complete:
                    filled(state.problem) &&
                    filled(state.expected) &&
                    filled(state.observed),

                label: T.problem
            },

            {
                complete:
                    filled(state.components) &&
                    filled(state.wiring),

                label: T.system
            },

            {
                complete: state.hypotheses.some(h =>
                    filled(h.cause) && filled(h.reason)
                ),

                label: T.hypotheses
            },

            {
                complete: state.experiments.some(e =>
                    filled(e.test) && filled(e.prediction)
                ),

                label: T.experiments
            },

            {
                complete: state.experiments.some(e =>
                    filled(e.test) &&
                    filled(e.prediction) &&
                    filled(e.result) &&
                    filled(e.interpretation)
                ),

                label: L(
                    "Evidence and interpretation",
                    "Preuves et interprétation",
                    "الأدلة والتفسير"
                )
            },

            {
                complete:
                    filled(state.diagnosis) &&
                    filled(state.fix) &&
                    filled(state.verification),

                label: T.solution
            }
        ];
    }

    function updateProgress() {
        const checks = getChecks();

        const completed = checks.filter(
            item => item.complete
        ).length;

        const percent = Math.round(
            completed / checks.length * 100
        );

        el("fi-progress").style.width = percent + "%";

        el("fi-progress-value").textContent =
            `${percent}%`;

        el("fi-checklist").innerHTML = checks.map(item => `
            <div class="fi-check
                ${item.complete ? "complete" : ""}">

                ${item.complete ? "✓" : "○"}
                ${tr(item.label)}

            </div>
        `).join("");
    }

    // =====================================
    // LOCAL ENGINEERING MENTOR
    // =====================================

    function reviewInvestigation() {
        let message;

        if (
            !filled(state.problem) ||
            !filled(state.expected) ||
            !filled(state.observed)
        ) {
            message = L(
                "Start by defining the failure precisely. What should happen, and what actually happens?",
                "Commence par définir précisément la panne. Que devrait-il se passer et que se passe-t-il réellement ?",
                "ابدأ بتحديد العطل بدقة. ماذا يجب أن يحدث وماذا يحدث فعلاً؟"
            );

        } else if (
            !filled(state.components) ||
            !filled(state.wiring)
        ) {
            message = L(
                "Describe the hardware and connections. Which components, pins and power supplies are involved?",
                "Décris le matériel et les connexions. Quels composants, broches et alimentations sont impliqués ?",
                "صف الأجهزة والتوصيلات. ما المكونات والأطراف ومصادر التغذية المستخدمة؟"
            );

        } else if (
            !state.hypotheses.some(h =>
                filled(h.cause) && filled(h.reason)
            )
        ) {
            message = L(
                "Propose a possible cause and explain why it could produce the observed failure.",
                "Propose une cause possible et explique pourquoi elle pourrait produire la panne observée.",
                "اقترح سبباً محتملاً واشرح لماذا يمكن أن يؤدي إلى العطل الملاحظ."
            );

        } else if (
            state.hypotheses.filter(h =>
                filled(h.cause) && filled(h.reason)
            ).length < 2
        ) {
            message = L(
                "Consider at least one alternative hypothesis. What other explanation could produce similar symptoms?",
                "Envisage au moins une autre hypothèse. Quelle autre cause pourrait produire les mêmes symptômes ?",
                "فكر في فرضية بديلة واحدة على الأقل. ما السبب الآخر الذي قد يؤدي إلى الأعراض نفسها؟"
            );

        } else if (
            !state.experiments.some(e =>
                filled(e.test) && filled(e.prediction)
            )
        ) {
            message = L(
                "Design a measurable test. Predict its result before performing it. How could this test distinguish your hypotheses?",
                "Conçois un test mesurable. Prédis son résultat avant de le réaliser. Comment ce test permettra-t-il de distinguer tes hypothèses ?",
                "صمم اختباراً قابلاً للقياس وتوقع نتيجته قبل تنفيذه. كيف يميز هذا الاختبار بين فرضياتك؟"
            );

        } else if (
            !state.experiments.some(e =>
                filled(e.test) &&
                filled(e.prediction) &&
                filled(e.result) &&
                filled(e.interpretation)
            )
        ) {
            message = L(
                "Record the actual measurement and compare it with your prediction. Does the evidence support or contradict your hypothesis?",
                "Enregistre la mesure réelle et compare-la avec ta prédiction. La preuve confirme-t-elle ou contredit-elle ton hypothèse ?",
                "سجل القياس الفعلي وقارنه بتوقعك. هل يدعم الدليل فرضيتك أم يناقضها؟"
            );

        } else if (!filled(state.diagnosis)) {
            message = L(
                "Use the collected evidence to propose a root cause. Distinguish what you have confirmed from what remains uncertain.",
                "Utilise les preuves collectées pour proposer une cause racine. Distingue ce qui est confirmé de ce qui reste incertain.",
                "استخدم الأدلة لتحديد السبب الجذري. ميز بين ما تم تأكيده وما لا يزال غير مؤكد."
            );

        } else if (!filled(state.fix)) {
            message = L(
                "Propose a solution that addresses the suspected root cause rather than only hiding the symptom.",
                "Propose une solution qui traite la cause racine suspectée plutôt que de masquer uniquement le symptôme.",
                "اقترح حلاً يعالج السبب الجذري المحتمل بدلاً من إخفاء الأعراض فقط."
            );

        } else if (!filled(state.verification)) {
            message = L(
                "How will you verify that the repair actually works? Repeat the original test and compare the new observations.",
                "Comment vérifier que ta réparation fonctionne réellement ? Répète le test initial et compare les nouvelles observations.",
                "كيف ستتحقق من نجاح الإصلاح؟ أعد الاختبار الأصلي وقارن النتائج الجديدة."
            );

        } else {
            message = L(
                "Your investigation contains all the main methodological steps. Review the quality of your evidence and the logical connection between the diagnosis and the proposed solution. Technical correctness still requires verification.",
                "Ton investigation contient les principales étapes méthodologiques. Vérifie la qualité des preuves et le lien logique entre le diagnostic et la solution proposée. La validité technique reste à vérifier.",
                "يتضمن تحقيقك الخطوات المنهجية الأساسية. راجع جودة الأدلة والعلاقة المنطقية بين التشخيص والحل. لا تزال الصحة التقنية بحاجة إلى التحقق."
            );
        }

        el("fi-mentor-message").textContent = tr(message);

        updateProgress();
    }

    // =====================================
    // INVESTIGATION REPORT
    // =====================================

    function show(value) {
        return filled(value)
            ? value.trim()
            : tr(T.missing);
    }

    function generateReport() {
        const lines = [
            "ROOTCAUSE — ENGINEERING INVESTIGATION",
            new Date().toLocaleString(),
            "======================================",
            "",

            "01 — " + tr(T.problem),
            show(state.problem),
            "",

            tr(T.expected) + ":",
            show(state.expected),
            "",

            tr(T.observed) + ":",
            show(state.observed),
            "",

            "02 — " + tr(T.system),
            tr(T.components) + ":",
            show(state.components),
            "",

            tr(T.wiring) + ":",
            show(state.wiring),
            "",

            tr(T.code) + ":",
            show(state.code),
            "",

            "03 — " + tr(T.hypotheses)
        ];

        state.hypotheses.forEach((h, index) => {
            lines.push(
                `${tr(T.hypothesis)} ${index + 1}:`,
                show(h.cause),
                tr(T.reason) + ":",
                show(h.reason),
                ""
            );
        });

        lines.push("04 — " + tr(T.experiments));

        state.experiments.forEach((e, index) => {
            lines.push(
                `${tr(T.experiment)} ${index + 1}:`,
                tr(T.test) + ":",
                show(e.test),
                tr(T.prediction) + ":",
                show(e.prediction),
                tr(T.result) + ":",
                show(e.result),
                tr(T.interpretation) + ":",
                show(e.interpretation),
                ""
            );
        });

        lines.push(
            "05 — " + tr(T.solution),
            tr(T.diagnosis) + ":",
            show(state.diagnosis),
            "",
            tr(T.fix) + ":",
            show(state.fix),
            "",
            tr(T.verification) + ":",
            show(state.verification),
            "",
            "--------------------------------------",
            tr(T.mentorNote),
            tr(T.safety),
            "ROOTCAUSE — Think. Measure. Understand. Solve."
        );

        currentReport = lines.join("\n");

        const output = el("fi-report");

        output.textContent = currentReport;
        output.hidden = false;

        el("fi-download").disabled = false;
    }

    function downloadReport() {
        if (!currentReport) return;

        const blob = new Blob(
            ["\uFEFF" + currentReport],
            { type: "text/plain;charset=utf-8" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "ROOTCAUSE-Investigation.txt";

        document.body.appendChild(link);

        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    // =====================================
    // MAIN INTERFACE
    // =====================================

    function render() {
        const root = el("free-investigation");

        if (!root) return;

        root.innerHTML = `
            <p class="fi-label">
                ROOTCAUSE · FREE INVESTIGATION
            </p>

            <h2>${tr(T.title)}</h2>

            <p class="fi-description">
                ${tr(T.description)}
            </p>

            <div class="fi-grid">

                <div>

                    <div class="fi-panel">

                        <p class="fi-label">STEP 01</p>

                        <h3>${tr(T.problem)}</h3>

                        ${field("problem", T.problem, 4)}

                        ${field("expected", T.expected)}

                        ${field("observed", T.observed)}

                    </div>

                    <div class="fi-panel">

                        <p class="fi-label">STEP 02</p>

                        <h3>${tr(T.system)}</h3>

                        ${field("components", T.components)}

                        ${field("wiring", T.wiring, 4)}

                        ${field("code", T.code, 12)}

                    </div>

                    <div class="fi-panel">

                        <p class="fi-label">STEP 03</p>

                        <h3>${tr(T.hypotheses)}</h3>

                        <div id="fi-hypotheses"></div>

                        <button type="button"
                            class="fi-button secondary"
                            id="fi-add-hyp">

                            ${tr(T.addHyp)}
                        </button>

                    </div>

                    <div class="fi-panel">

                        <p class="fi-label">STEP 04</p>

                        <h3>${tr(T.experiments)}</h3>

                        <div id="fi-experiments"></div>

                        <button type="button"
                            class="fi-button secondary"
                            id="fi-add-test">

                            ${tr(T.addTest)}
                        </button>

                    </div>

                    <div class="fi-panel">

                        <p class="fi-label">STEP 05</p>

                        <h3>${tr(T.solution)}</h3>

                        ${field("diagnosis", T.diagnosis, 4)}

                        ${field("fix", T.fix, 4)}

                        ${field("verification", T.verification, 4)}

                    </div>

                    <div class="fi-panel">

                        <h3>${tr(T.report)}</h3>

                        <div class="fi-actions">

                            <button type="button"
                                class="fi-button"
                                id="fi-generate">

                                ${tr(T.report)}
                            </button>

                            <button type="button"
                                class="fi-button secondary"
                                id="fi-download" disabled>

                                ${tr(T.download)}
                            </button>

                            <button type="button"
                                class="fi-button danger"
                                id="fi-reset">

                                ${tr(T.reset)}
                            </button>

                        </div>

                        <pre class="fi-report"
                            id="fi-report" hidden></pre>

                    </div>

                </div>

                <aside class="fi-mentor">

                    <div class="fi-panel">

                        <p class="fi-label">
                            ROOTCAUSE MENTOR
                        </p>

                        <h3>${tr(T.mentor)}</h3>

                        <span class="fi-status">
                            ${tr(T.offline)}
                        </span>

                        <div class="fi-mentor-message"
                            id="fi-mentor-message"
                            aria-live="polite"></div>

                        <button type="button"
                            class="fi-button"
                            id="fi-review">

                            ${tr(T.analyze)}
                        </button>

                        <p class="fi-note">
                            ${tr(T.mentorNote)}
                        </p>

                    </div>

                    <div class="fi-panel">

                        <h3>${tr(T.progress)}</h3>

                        <strong id="fi-progress-value">
                            0%
                        </strong>

                        <div class="fi-progress-track">

                            <div class="fi-progress-fill"
                                id="fi-progress"></div>

                        </div>

                        <div id="fi-checklist"></div>

                    </div>

                    <div class="fi-panel">

                        <p class="fi-note">
                            ⚠ ${tr(T.safety)}
                        </p>

                    </div>

                </aside>

            </div>
        `;

        bindFields();

        renderHypotheses();
        renderExperiments();

        el("fi-add-hyp").onclick = () => {
            state.hypotheses.push(newHypothesis());

            invalidateReport();
            renderHypotheses();
            updateProgress();
        };

        el("fi-add-test").onclick = () => {
            state.experiments.push(newExperiment());

            invalidateReport();
            renderExperiments();
            updateProgress();
        };

        el("fi-review").onclick = reviewInvestigation;
        el("fi-generate").onclick = generateReport;
        el("fi-download").onclick = downloadReport;

        el("fi-reset").onclick = () => {
            if (!confirm(tr(T.resetConfirm))) return;

            state = newState();
            currentReport = "";

            render();
        };

        if (currentReport) {
            generateReport();
        }

        reviewInvestigation();
        updateProgress();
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
