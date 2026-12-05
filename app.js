
// ======================================================
// ROOTCAUSE - Application Engine
// Developed by Salsabil Rais
// ======================================================


// ======================================================
// 1. APPLICATION STATE
// ======================================================

let activeChallenge = null;
let initialHypothesis = null;
let initialConfidence = 50;
let currentConfidence = 50;

let completedTests = [];
let hypothesisConfirmed = false;
let investigationSolved = false;
let repairApplied = false;

let selectedDiagnosis = null;
let diagnosisReason = "";

let currentReport = "";
let reportData = null;

let realProjectData = null;
let realProjectAnswers = {};


// ======================================================
// 2. ADDITIONAL TRANSLATIONS
// ======================================================

const appTexts = {

    en: {
        confirmFirst: "Confirm your initial hypothesis before performing tests.",
        missingEvidence: "Your diagnosis needs more supporting evidence. Continue investigating.",
        hypothesisLocked: "Initial hypothesis recorded",
        testCompleted: "Test completed",
        investigationComplete: "Investigation completed successfully!",
        applyRepair: "Apply simulated repair",
        repairSuccess: "Simulated repair applied successfully.",
        simulationNotice: "Educational simulation — no physical hardware is connected.",
        reasoningNotice: "Your written reasoning is recorded, but is not automatically evaluated by AI.",
        investigationPlan: "Your investigation plan",
        answerRequired: "Please complete all investigation fields.",
        evidenceReminder: "Separate your assumptions from your actual observations.",
        confidenceReminder: "How confident are you in your original hypothesis after this evidence?",
        evidenceCollected: "Evidence collected",
        noTests: "No diagnostic tests performed.",
        reportGenerated: "Your investigation report is ready.",
        restart: "Restart challenge",
        actualBehavior: "Observed behavior",
        expectedBehavior: "Expected behavior",
        yourReasoning: "Your reasoning",
        verificationResult: "Simulated verification result",
        personalInvestigation: "Personal project investigation",
        notVerified: "Proposed diagnosis — not independently verified.",
        resetProject: "Start a new project investigation",
        caseLabel: "CASE",
        sensorConnected: "I2C connection",
        motorControl: "Motor control",
        estimatedAttitude: "Estimated attitude",
        controller: "Controller",
        motionSensor: "Motion sensor",
        commands: "Commands",
        motorDriver: "Motor driver",
        attitudeEstimator: "Attitude estimator",
        engineeringReport: "ENGINEERING REPORT"
    },

    fr: {
        confirmFirst: "Confirmez votre hypothèse initiale avant d'effectuer les tests.",
        missingEvidence: "Votre diagnostic nécessite davantage de preuves. Poursuivez l'investigation.",
        hypothesisLocked: "Hypothèse initiale enregistrée",
        testCompleted: "Test effectué",
        investigationComplete: "Investigation terminée avec succès !",
        applyRepair: "Appliquer la réparation simulée",
        repairSuccess: "Réparation simulée appliquée avec succès.",
        simulationNotice: "Simulation pédagogique — aucun matériel physique n'est connecté.",
        reasoningNotice: "Votre raisonnement écrit est enregistré, mais n'est pas évalué automatiquement par une IA.",
        investigationPlan: "Votre plan d'investigation",
        answerRequired: "Veuillez compléter tous les champs.",
        evidenceReminder: "Distinguez vos suppositions de vos observations réelles.",
        confidenceReminder: "Quel est votre niveau de confiance dans votre hypothèse initiale après ces mesures ?",
        evidenceCollected: "Preuves collectées",
        noTests: "Aucun test de diagnostic effectué.",
        reportGenerated: "Votre rapport d'investigation est prêt.",
        restart: "Recommencer le défi",
        actualBehavior: "Comportement observé",
        expectedBehavior: "Comportement attendu",
        yourReasoning: "Votre raisonnement",
        verificationResult: "Résultat de la vérification simulée",
        personalInvestigation: "Investigation d'un projet personnel",
        notVerified: "Diagnostic proposé — non vérifié indépendamment.",
        resetProject: "Commencer une nouvelle investigation",
        caseLabel: "CAS",
        sensorConnected: "Connexion I2C",
        motorControl: "Commande des moteurs",
        estimatedAttitude: "Attitude estimée",
        controller: "Contrôleur",
        motionSensor: "Capteur de mouvement",
        commands: "Commandes",
        motorDriver: "Pilote moteur",
        attitudeEstimator: "Estimateur d'attitude",
        engineeringReport: "RAPPORT TECHNIQUE"
    },

    ar: {
        confirmFirst: "أكد فرضيتك الأولية قبل إجراء الاختبارات.",
        missingEvidence: "يحتاج تشخيصك إلى المزيد من الأدلة. واصل التحقيق.",
        hypothesisLocked: "تم تسجيل الفرضية الأولية",
        testCompleted: "تم إجراء الاختبار",
        investigationComplete: "اكتمل التحقيق بنجاح!",
        applyRepair: "تطبيق الإصلاح الافتراضي",
        repairSuccess: "تم تطبيق الإصلاح الافتراضي بنجاح.",
        simulationNotice: "محاكاة تعليمية — لا توجد أجهزة حقيقية متصلة.",
        reasoningNotice: "يتم تسجيل تحليلك المكتوب دون تقييم تلقائي بواسطة الذكاء الاصطناعي.",
        investigationPlan: "خطة التحقيق الخاصة بك",
        answerRequired: "يرجى إكمال جميع الحقول.",
        evidenceReminder: "ميّز بين افتراضاتك وملاحظاتك الفعلية.",
        confidenceReminder: "ما مستوى ثقتك في فرضيتك الأولية بعد جمع هذه الأدلة؟",
        evidenceCollected: "الأدلة المجمعة",
        noTests: "لم يتم إجراء أي اختبار تشخيصي.",
        reportGenerated: "تقرير التحقيق الخاص بك جاهز.",
        restart: "إعادة التحدي",
        actualBehavior: "السلوك الملاحظ",
        expectedBehavior: "السلوك المتوقع",
        yourReasoning: "تحليلك",
        verificationResult: "نتيجة التحقق الافتراضي",
        personalInvestigation: "التحقيق في مشروع شخصي",
        notVerified: "تشخيص مقترح — لم يتم التحقق منه بشكل مستقل.",
        resetProject: "بدء تحقيق جديد",
        caseLabel: "الحالة",
        sensorConnected: "اتصال I2C",
        motorControl: "التحكم في المحركات",
        estimatedAttitude: "الاتجاه المقدر",
        controller: "وحدة التحكم",
        motionSensor: "مستشعر الحركة",
        commands: "الأوامر",
        motorDriver: "مشغل المحركات",
        attitudeEstimator: "مقدر الاتجاه",
        engineeringReport: "التقرير الهندسي"
    }

};


Object.keys(appTexts).forEach(language => {

    Object.assign(
        translations[language],
        appTexts[language]
    );

});


// ======================================================
// 3. UTILITY FUNCTIONS
// ======================================================

function $(id) {
    return document.getElementById(id);
}


function scrollToSection(id) {

    const section = $(id);

    if (section) {
        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

}


function escapeHTML(value) {

    return String(value ?? "").replace(

        /[&<>"']/g,

        character => ({

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"

        })[character]

    );

}


function getHypothesisText(id) {

    if (!activeChallenge) {
        return "";
    }

    const hypothesis =
        activeChallenge.hypotheses.find(
            item => item.id === id
        );

    return hypothesis
        ? localText(hypothesis.text)
        : "";

}


// ======================================================
// 4. SYSTEM DIAGRAMS
// ======================================================

function diagramBlock(
    x,
    y,
    width,
    height,
    title,
    subtitle
) {

    return `

        <rect
            x="${x}"
            y="${y}"
            width="${width}"
            height="${height}"
            rx="8"
            fill="#172233"
            stroke="#36dfb4"
            stroke-width="1.5"
        />

        <text
            x="${x + width / 2}"
            y="${y + height / 2 - 5}"
            text-anchor="middle"
            fill="#f1f5f9"
            font-size="15"
            font-weight="bold"
        >
            ${escapeHTML(title)}
        </text>

        <text
            x="${x + width / 2}"
            y="${y + height / 2 + 15}"
            text-anchor="middle"
            fill="#94a3b8"
            font-size="11"
        >
            ${escapeHTML(subtitle)}
        </text>

    `;

}


function renderSystemDiagram() {

    if (!activeChallenge) {
        return;
    }

    let diagram = "";


    // SENSOR DIAGRAM

    if (activeChallenge.id === "sensor") {

        diagram = `

            <svg viewBox="0 0 420 260"
                 role="img"
                 aria-label="ESP32 MPU6050 system">

                ${diagramBlock(
                    15, 65, 135, 130,
                    "ESP32", t("controller")
                )}

                ${diagramBlock(
                    280, 65, 125, 130,
                    "MPU6050", t("motionSensor")
                )}

                <line x1="150" y1="90"
                      x2="280" y2="90"
                      stroke="#f87171"
                      stroke-width="3"/>

                <line x1="150" y1="115"
                      x2="280" y2="115"
                      stroke="#94a3b8"
                      stroke-width="3"/>

                <line x1="150" y1="150"
                      x2="280" y2="150"
                      stroke="#fbbf24"
                      stroke-width="3"/>

                <line x1="150" y1="175"
                      x2="280" y2="175"
                      stroke="#36dfb4"
                      stroke-width="3"/>

                <g fill="#f1f5f9"
                   font-size="12"
                   text-anchor="middle">

                    <text x="215" y="82">3.3 V</text>

                    <text x="215" y="108">GND</text>

                    <text x="215" y="143">
                        SCL / GPIO22
                    </text>

                    <text x="215" y="168">
                        SDA / GPIO21
                    </text>

                    <text x="210" y="230"
                          fill="#94a3b8">

                        ${escapeHTML(t("sensorConnected"))}

                    </text>

                </g>

            </svg>

        `;

    }


    // ROBOT DIAGRAM

    else if (activeChallenge.id === "robot") {

        diagram = `

            <svg viewBox="0 0 420 300"
                 role="img"
                 aria-label="Mobile robot control system">

                ${diagramBlock(
                    145, 10, 130, 60,
                    "Wi-Fi", t("commands")
                )}

                ${diagramBlock(
                    145, 100, 130, 60,
                    "ESP32", t("controller")
                )}

                ${diagramBlock(
                    145, 200, 130, 65,
                    "L298N", t("motorDriver")
                )}

                ${diagramBlock(
                    5, 200, 110, 65,
                    "Motor A", "DC"
                )}

                ${diagramBlock(
                    305, 200, 110, 65,
                    "Motor B", "DC"
                )}

                <g stroke="#36dfb4"
                   stroke-width="2.5"
                   fill="none">

                    <path d="M210 70 V100"/>

                    <path d="M210 160 V200"/>

                    <path d="M145 232 H115"/>

                    <path d="M275 232 H305"/>

                </g>

                <text x="225" y="183"
                      font-size="12"
                      fill="#fbbf24">

                    PWM

                </text>

                <text x="210" y="290"
                      text-anchor="middle"
                      font-size="12"
                      fill="#94a3b8">

                    ${escapeHTML(t("motorControl"))}

                </text>

            </svg>

        `;

    }


    // SATELLITE DIAGRAM

    else if (activeChallenge.id === "satellite") {

        diagram = `

            <svg viewBox="0 0 420 300"
                 role="img"
                 aria-label="CubeSat ADCS system">

                <g transform="translate(65 20)">

                    <rect x="30" y="5"
                          width="90" height="150"
                          rx="4"
                          fill="#172233"
                          stroke="#94a3b8"
                          stroke-width="3"/>

                    <rect x="0" y="25"
                          width="30" height="110"
                          fill="#164e80"
                          stroke="#60a5fa"/>

                    <rect x="120" y="25"
                          width="30" height="110"
                          fill="#164e80"
                          stroke="#60a5fa"/>

                    <rect x="42" y="20"
                          width="66" height="120"
                          fill="#164e80"
                          stroke="#60a5fa"/>

                    <g stroke="#60a5fa"
                       stroke-width="1">

                        <path d="M42 50 H108"/>
                        <path d="M42 80 H108"/>
                        <path d="M42 110 H108"/>
                        <path d="M75 20 V140"/>

                    </g>

                    <text x="75" y="175"
                          fill="#f1f5f9"
                          font-size="14"
                          text-anchor="middle">

                        2U CubeSat

                    </text>

                </g>

                ${diagramBlock(
                    260, 25, 145, 70,
                    "IMU", "Gyroscope / Accel."
                )}

                ${diagramBlock(
                    260, 145, 145, 70,
                    "ADCS", t("attitudeEstimator")
                )}

                <path d="M215 80 H260"
                      stroke="#36dfb4"
                      stroke-width="2.5"/>

                <path d="M332 95 V145"
                      stroke="#36dfb4"
                      stroke-width="2.5"/>

                <text x="210" y="265"
                      fill="#94a3b8"
                      text-anchor="middle"
                      font-size="13">

                    ${escapeHTML(t("estimatedAttitude"))}

                </text>

            </svg>

        `;

    }

    $("system-diagram").innerHTML = diagram;

}


// ======================================================
// 5. START A CHALLENGE
// ======================================================

function startChallenge(challengeId) {

    activeChallenge = getChallenge(challengeId);

    if (!activeChallenge) {
        return;
    }

    initialHypothesis = null;
    initialConfidence = 50;
    currentConfidence = 50;

    completedTests = [];

    hypothesisConfirmed = false;
    investigationSolved = false;
    repairApplied = false;

    selectedDiagnosis = null;
    diagnosisReason = "";

    currentReport = "";
    reportData = null;

    $("report").hidden = true;
    $("investigation").hidden = false;

    $("initial-confidence").value = 50;
    $("current-confidence").value = 50;

    $("diagnosis-reason").value = "";

    $("diagnosis-feedback").innerHTML = "";
    $("diagnosis-feedback").className = "";

    $("confirm-hypothesis").disabled = false;
    $("submit-diagnosis").disabled = false;
    $("initial-confidence").disabled = false;
    $("current-confidence").disabled = true;

    renderInvestigation();

    scrollToSection("investigation");

}


// ======================================================
// 6. RENDER INVESTIGATION
// ======================================================

function renderInvestigation() {

    if (!activeChallenge) {
        return;
    }

    $("investigation-title").textContent =
        localText(activeChallenge.title);

    $("investigation-description").textContent =
        localText(activeChallenge.description)
        + " "
        + t("simulationNotice");

    renderSystemDiagram();
    renderHypotheses();
    renderDiagnosticTools();
    renderEvidence();
    renderDiagnosisOptions();
    updateConfidenceDisplay();
    renderSerialMonitor();

    $("confirm-hypothesis").textContent =
        hypothesisConfirmed
            ? t("hypothesisLocked")
            : t("confirmHypothesis");

}


// ======================================================
// 7. INITIAL HYPOTHESIS
// ======================================================

function renderHypotheses() {

    const container = $("hypothesis-options");

    container.innerHTML = "";

    activeChallenge.hypotheses.forEach(hypothesis => {

        const label = document.createElement("label");

        label.className = "option-item";

        const radio = document.createElement("input");

        radio.type = "radio";
        radio.name = "initial-hypothesis";
        radio.value = hypothesis.id;

        radio.checked =
            initialHypothesis === hypothesis.id;

        radio.disabled = hypothesisConfirmed;

        radio.addEventListener("change", () => {

            initialHypothesis = hypothesis.id;

        });

        const text = document.createElement("span");

        text.textContent =
            localText(hypothesis.text);

        label.append(radio, text);

        container.appendChild(label);

    });

}


function confirmHypothesis() {

    if (!initialHypothesis) {

        alert(t("selectHypothesis"));

        return;

    }

    initialConfidence =
        Number($("initial-confidence").value);

    currentConfidence = initialConfidence;

    hypothesisConfirmed = true;

    $("initial-confidence").disabled = true;

    $("current-confidence").disabled = false;

    $("current-confidence").value =
        currentConfidence;

    $("confirm-hypothesis").disabled = true;

    renderHypotheses();

    renderDiagnosticTools();

    updateConfidenceDisplay();

    $("confirm-hypothesis").textContent =
        t("hypothesisLocked");

    renderSerialMonitor();

}


// ======================================================
// 8. CONFIDENCE TRACKING
// ======================================================

function updateConfidenceDisplay() {

    $("initial-confidence-value").textContent =
        `${initialConfidence}%`;

    $("current-confidence-value").textContent =
        `${currentConfidence}%`;

}


// ======================================================
// 9. VIRTUAL DIAGNOSTIC TOOLS
// ======================================================

const toolIcons = {

    multimeter: "⚡",
    scanner: "⌕",
    code: "</>",
    oscilloscope: "∿",
    network: "◎",
    motor: "⚙",
    satellite: "◇",
    clock: "◷"

};


function renderDiagnosticTools() {

    const container = $("diagnostic-tools");

    container.innerHTML = "";

    activeChallenge.tests.forEach(test => {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "tool-btn";

        const alreadyCompleted =
            completedTests.includes(test.id);

        button.textContent =

            (alreadyCompleted
                ? "✓"
                : toolIcons[test.icon] || "•")

            + " "

            + localText(test.name);

        button.disabled =
            !hypothesisConfirmed
            || alreadyCompleted
            || investigationSolved;

        button.addEventListener("click", () => {

            performTest(test.id);

        });

        container.appendChild(button);

    });

}


function performTest(testId) {

    if (!hypothesisConfirmed) {

        alert(t("confirmFirst"));

        return;

    }

    if (
        completedTests.includes(testId)
        || investigationSolved
    ) {
        return;
    }

    const test = activeChallenge.tests.find(
        item => item.id === testId
    );

    if (!test) {
        return;
    }

    completedTests.push(testId);

    renderDiagnosticTools();

    renderEvidence();

    renderSerialMonitor();

}


// ======================================================
// 10. COLLECTED EVIDENCE
// ======================================================

function renderEvidence() {

    const container = $("evidence-list");

    if (completedTests.length === 0) {

        container.innerHTML = `

            <p style="color:var(--text-muted)">
                ${escapeHTML(t("noEvidence"))}
            </p>

        `;

        return;

    }

    container.innerHTML = `

        <p style="margin-bottom:15px">

            ${escapeHTML(t("evidenceCollected"))}:

            ${completedTests.length}
            /
            ${activeChallenge.tests.length}

        </p>

    `;

    completedTests.forEach(testId => {

        const test = activeChallenge.tests.find(
            item => item.id === testId
        );

        const item = document.createElement("div");

        item.className = "evidence-item";

        item.innerHTML = `

            <strong>

                ${escapeHTML(localText(test.name))}

            </strong>

            <pre style="
                color:var(--accent);
                margin:10px 0;
                white-space:pre-wrap;
                direction:ltr;
                text-align:left;
            ">${escapeHTML(test.result)}</pre>

            <p>

                ${escapeHTML(localText(test.explanation))}

            </p>

        `;

        container.appendChild(item);

    });

    const reminder = document.createElement("p");

    reminder.style.color = "var(--text-muted)";
    reminder.style.fontSize = "13px";

    reminder.textContent =
        t("confidenceReminder");

    container.appendChild(reminder);

}


// ======================================================
// 11. COLORED VIRTUAL SERIAL MONITOR
// ======================================================

function renderSerialMonitor() {

    if (!activeChallenge) {
        return;
    }

    let lines = [...activeChallenge.serial];

    if (hypothesisConfirmed) {

        lines.push("");

        lines.push(
            "[LOG] " + t("hypothesisLocked")
        );

    }

    completedTests.forEach(testId => {

        const test = activeChallenge.tests.find(
            item => item.id === testId
        );

        lines.push("");

        lines.push(
            "[TEST] " + localText(test.name)
        );

        lines.push(
            "[RESULT] " + test.result
        );

    });

    if (investigationSolved) {

        lines.push("");

        lines.push(
            "[DIAGNOSIS] Root cause identified"
        );

    }

    if (repairApplied) {

        lines.push("");

        lines.push(
            "[SIMULATION] Applying repair..."
        );

        lines.push(
            ...activeChallenge.fixedSerial
        );

    }


    // Assign a different color to each log category

    $("serial-output").innerHTML = lines.map(line => {

        let logClass = "log-default";

        if (line.startsWith("[ERROR]")) {

            logClass = "log-error";

        }

        else if (line.startsWith("[WARNING]")) {

            logClass = "log-warning";

        }

        else if (line.startsWith("[SUCCESS]")) {

            logClass = "log-success";

        }

        else if (line.startsWith("[OK]")) {

            logClass = "log-ok";

        }

        else if (line.startsWith("[BOOT]")) {

            logClass = "log-boot";

        }

        else if (line.startsWith("[INFO]")) {

            logClass = "log-info";

        }

        else if (line.startsWith("[TEST]")) {

            logClass = "log-test";

        }

        else if (line.startsWith("[RESULT]")) {

            logClass = "log-result";

        }

        return `<span class="${logClass}">${escapeHTML(line)}</span>`;

    }).join("\n");


    // Scroll automatically to the latest log

    $("serial-output").scrollTop =
        $("serial-output").scrollHeight;

}


// ======================================================
// 12. FINAL DIAGNOSIS
// ======================================================

function renderDiagnosisOptions() {

    const container = $("diagnosis-options");

    container.innerHTML = "";

    activeChallenge.hypotheses.forEach(hypothesis => {

        const label = document.createElement("label");

        label.className = "option-item";

        const radio = document.createElement("input");

        radio.type = "radio";

        radio.name = "final-diagnosis";

        radio.value = hypothesis.id;

        radio.checked =
            selectedDiagnosis === hypothesis.id;

        radio.disabled = investigationSolved;

        radio.addEventListener("change", () => {

            selectedDiagnosis = hypothesis.id;

        });

        const text = document.createElement("span");

        text.textContent =
            localText(hypothesis.text);

        label.append(radio, text);

        container.appendChild(label);

    });

    $("diagnosis-reason").disabled =
        investigationSolved;

}


function showFeedback(message, type) {

    const feedback = $("diagnosis-feedback");

    feedback.className = `feedback-${type}`;

    feedback.textContent = message;

}


function submitDiagnosis() {

    if (!hypothesisConfirmed) {

        showFeedback(
            t("confirmFirst"),
            "warning"
        );

        return;

    }


    if (completedTests.length === 0) {

        showFeedback(
            t("collectEvidenceFirst"),
            "warning"
        );

        return;

    }


    if (!selectedDiagnosis) {

        showFeedback(
            t("selectDiagnosis"),
            "warning"
        );

        return;

    }


    diagnosisReason =
        $("diagnosis-reason").value.trim();


    if (!diagnosisReason) {

        showFeedback(
            t("provideReason"),
            "warning"
        );

        return;

    }


    // Verify supporting evidence

    if (!hasRequiredEvidence(
        activeChallenge.id,
        completedTests
    )) {

        showFeedback(
            t("missingEvidence"),
            "warning"
        );

        return;

    }


    // Verify the selected root cause

    if (!isCorrectDiagnosis(
        activeChallenge.id,
        selectedDiagnosis
    )) {

        showFeedback(
            t("incorrectDiagnosis"),
            "error"
        );

        return;

    }


    investigationSolved = true;

    $("submit-diagnosis").disabled = true;

    $("current-confidence").disabled = true;

    $("diagnosis-reason").disabled = true;

    renderDiagnosticTools();

    renderDiagnosisOptions();

    renderSerialMonitor();

    renderSuccessFeedback();

}


// ======================================================
// 13. SUCCESS AND SIMULATED REPAIR
// ======================================================

function renderSuccessFeedback() {

    const feedback = $("diagnosis-feedback");

    feedback.className = "feedback-success";

    feedback.innerHTML = `

        <h3>

            ✓ ${escapeHTML(t("correctDiagnosis"))}

        </h3>

        <p style="margin-top:12px">

            ${escapeHTML(
                localText(activeChallenge.explanation)
            )}

        </p>

        <h4 style="margin-top:18px">

            ${escapeHTML(t("proposedSolution"))}

        </h4>

        <p>

            ${escapeHTML(
                localText(activeChallenge.solution)
            )}

        </p>

        <h4 style="margin-top:18px">

            ${escapeHTML(t("verification"))}

        </h4>

        <p>

            ${escapeHTML(
                localText(activeChallenge.verification)
            )}

        </p>

        <p style="
            margin-top:15px;
            font-size:12px;
            color:var(--text-muted)
        ">

            ${escapeHTML(t("reasoningNotice"))}

        </p>

    `;


    const repairButton =
        document.createElement("button");

    repairButton.type = "button";

    repairButton.className = "btn btn-primary";

    repairButton.textContent = repairApplied
        ? t("repairSuccess")
        : t("applyRepair");

    repairButton.disabled = repairApplied;

    repairButton.addEventListener(
        "click",
        applyRepair
    );

    feedback.appendChild(repairButton);


    const restartButton =
        document.createElement("button");

    restartButton.type = "button";

    restartButton.className =
        "btn btn-secondary";

    restartButton.style.marginInlineStart = "10px";

    restartButton.textContent = t("restart");

    restartButton.addEventListener("click", () => {

        startChallenge(activeChallenge.id);

    });

    feedback.appendChild(restartButton);

}


function applyRepair() {

    if (!investigationSolved || repairApplied) {

        return;

    }

    repairApplied = true;

    renderSerialMonitor();

    renderSuccessFeedback();

    generateChallengeReport();

}


// ======================================================
// 14. TRAINING LAB REPORT
// ======================================================

function generateChallengeReport(
    shouldScroll = true
) {

    if (!activeChallenge || !repairApplied) {

        return;

    }

    const evidence = completedTests.map(testId => {

        const test = activeChallenge.tests.find(
            item => item.id === testId
        );

        return (

            localText(test.name)
            + ": "
            + test.result
            + "\n"
            + localText(test.explanation)

        );

    });


    const sections = [

        {
            title: t("problemLabel"),
            content: localText(
                activeChallenge.description
            )
        },

        {
            title: t("initialHypothesis"),
            content: getHypothesisText(
                initialHypothesis
            )
        },

        {
            title: t("initialConfidence"),
            content: `${initialConfidence}%`
        },

        {
            title: t("finalConfidence"),
            content: `${currentConfidence}%`
        },

        {
            title: t("testsPerformed"),
            content: evidence.join("\n\n")
        },

        {
            title: t("rootCause"),
            content: getHypothesisText(
                selectedDiagnosis
            )
        },

        {
            title: t("yourReasoning"),
            content: diagnosisReason
        },

        {
            title: t("proposedSolution"),
            content: localText(
                activeChallenge.solution
            )
        },

        {
            title: t("verificationResult"),
            content: activeChallenge.fixedSerial.join("\n")
        },

        {
            title: t("lessonsLearned"),
            content: localText(
                activeChallenge.lesson
            )
        },

        {
            title: "ROOTCAUSE",
            content:
                t("simulationNotice")
                + "\n"
                + t("reasoningNotice")
        }

    ];

    reportData = {

        type: "training"

    };

    displayReport(

        localText(activeChallenge.title),

        sections,

        shouldScroll

    );

}


// ======================================================
// 15. REAL PROJECT LAB
// ======================================================

const realProjectQuestions = [

    "evidenceQuestion",
    "testQuestion",
    "measurementQuestion",
    "conclusionQuestion",
    "solutionQuestion",
    "verificationQuestion",
    "reflectionQuestion"

];


function startRealProject(event) {

    event.preventDefault();

    realProjectData = {

        problem: $("problem").value.trim(),

        expected: $("expected").value.trim(),

        observed: $("observed").value.trim(),

        subsystem: $("subsystem").value,

        hypothesis: $("project-hypothesis").value.trim()

    };


    if (

        !realProjectData.problem
        || !realProjectData.expected
        || !realProjectData.observed
        || !realProjectData.hypothesis

    ) {

        alert(t("answerRequired"));

        return;

    }

    realProjectAnswers = {};

    reportData = null;

    currentReport = "";

    $("report").hidden = true;

    renderRealProject();

    scrollToSection("project-investigation");

}


function renderRealProject() {

    if (!realProjectData) {

        return;

    }

    const container = $("project-investigation");

    container.hidden = false;

    container.innerHTML = `

        <div class="panel">

            <p class="section-label">

                ${escapeHTML(t("yourInvestigation"))}

            </p>

            <h2>

                ${escapeHTML(t("investigationPlan"))}

            </h2>

            <p style="margin:15px 0;color:var(--accent)">

                ${escapeHTML(t("evidenceReminder"))}

            </p>

            <div class="evidence-item">

                <strong>

                    ${escapeHTML(t("problemLabel"))}

                </strong>

                <p>

                    ${escapeHTML(realProjectData.problem)}

                </p>

            </div>

            <div class="evidence-item">

                <strong>

                    ${escapeHTML(t("initialHypothesis"))}

                </strong>

                <p>

                    ${escapeHTML(realProjectData.hypothesis)}

                </p>

            </div>

            <div class="evidence-item">

                <strong>

                    ${escapeHTML(t("suspectedSubsystem"))}

                </strong>

                <p>

                    ${escapeHTML(
                        t(realProjectData.subsystem)
                    )}

                </p>

            </div>

            <form id="real-investigation-form"></form>

        </div>

    `;


    const form = $("real-investigation-form");


    realProjectQuestions.forEach((key, index) => {

        const group =
            document.createElement("div");

        group.className = "form-group";


        const label =
            document.createElement("label");

        label.htmlFor = `real-answer-${index}`;

        label.textContent =
            `${index + 1}. ${t(key)}`;


        const textarea =
            document.createElement("textarea");

        textarea.id = `real-answer-${index}`;

        textarea.rows = 3;

        textarea.required = true;

        textarea.value =
            realProjectAnswers[key] || "";

        textarea.addEventListener("input", () => {

            realProjectAnswers[key] =
                textarea.value;

        });

        group.append(label, textarea);

        form.appendChild(group);

    });


    const submitButton =
        document.createElement("button");

    submitButton.type = "submit";

    submitButton.className = "btn btn-primary";

    submitButton.textContent =
        t("generateReport");

    form.appendChild(submitButton);


    form.addEventListener("submit", event => {

        event.preventDefault();

        const complete = realProjectQuestions.every(

            key => realProjectAnswers[key]?.trim()

        );

        if (!complete) {

            alert(t("answerRequired"));

            return;

        }

        generateRealProjectReport();

    });


    const resetButton =
        document.createElement("button");

    resetButton.type = "button";

    resetButton.className = "btn btn-secondary";

    resetButton.textContent =
        t("resetProject");


    resetButton.addEventListener("click", () => {

        realProjectData = null;

        realProjectAnswers = {};

        reportData = null;

        currentReport = "";

        $("project-form").reset();

        $("project-investigation").hidden = true;

        $("report").hidden = true;

        scrollToSection("real-project");

    });

    container.firstElementChild.appendChild(
        resetButton
    );

}


// ======================================================
// 16. REAL PROJECT REPORT
// ======================================================

function generateRealProjectReport(
    shouldScroll = true
) {

    if (!realProjectData) {

        return;

    }

    const sections = [

        {
            title: t("problemLabel"),
            content: realProjectData.problem
        },

        {
            title: t("expectedBehavior"),
            content: realProjectData.expected
        },

        {
            title: t("actualBehavior"),
            content: realProjectData.observed
        },

        {
            title: t("suspectedSubsystem"),
            content: t(realProjectData.subsystem)
        },

        {
            title: t("initialHypothesis"),
            content: realProjectData.hypothesis
        }

    ];


    realProjectQuestions.forEach(key => {

        sections.push({

            title: t(key),

            content: realProjectAnswers[key] || ""

        });

    });


    sections.push({

        title: "ROOTCAUSE",

        content:
            t("notVerified")
            + "\n"
            + t("reasoningNotice")

    });


    reportData = {

        type: "real"

    };


    displayReport(

        t("personalInvestigation"),

        sections,

        shouldScroll

    );

}


// ======================================================
// 17. DISPLAY AND DOWNLOAD REPORT
// ======================================================

function displayReport(
    title,
    sections,
    shouldScroll = true
) {

    $("report").hidden = false;


    const date =
        new Date().toLocaleDateString(currentLanguage);


    $("report-content").innerHTML = `

        <p class="section-label">

            ROOTCAUSE — ${escapeHTML(t("engineeringReport"))}

        </p>

        <h2>

            ${escapeHTML(title)}

        </h2>

        <p style="color:var(--text-muted)">

            ${escapeHTML(date)}

        </p>

    `;


    currentReport =

        "ROOTCAUSE - "

        + t("engineeringReport")

        + "\n"

        + title

        + "\n"

        + date

        + "\n\n";


    sections.forEach(section => {

        $("report-content").innerHTML += `

            <h3>

                ${escapeHTML(section.title)}

            </h3>

            <p style="white-space:pre-wrap">

                ${escapeHTML(section.content)}

            </p>

        `;


        currentReport +=

            section.title

            + "\n"

            + section.content

            + "\n\n";

    });


    currentReport +=

        "ROOTCAUSE\n"

        + t("footerTagline")

        + "\n"

        + "Developed by Salsabil Rais\n";


    if (shouldScroll) {

        scrollToSection("report");

    }

}


function downloadReport() {

    if (!currentReport) {

        return;

    }


    const blob = new Blob(

        ["\uFEFF", currentReport],

        {
            type: "text/plain;charset=utf-8"
        }

    );


    const url = URL.createObjectURL(blob);


    const link = document.createElement("a");


    link.href = url;

    link.download =

        "ROOTCAUSE-investigation-"

        + new Date().toISOString().slice(0, 10)

        + ".txt";


    document.body.appendChild(link);

    link.click();

    link.remove();


    setTimeout(() => {

        URL.revokeObjectURL(url);

    }, 1000);

}


// ======================================================
// 18. EXIT INVESTIGATION
// ======================================================

function exitInvestigation() {

    $("investigation").hidden = true;

    activeChallenge = null;

    if (reportData?.type === "training") {

        $("report").hidden = true;

        currentReport = "";

        reportData = null;

    }

    scrollToSection("training");

}


// ======================================================
// 19. LANGUAGE CHANGE HANDLING
// ======================================================

document.addEventListener(

    "languageChanged",

    () => {

        document.querySelectorAll(".case-number")
            .forEach((element, index) => {

                element.textContent =

                    t("caseLabel")

                    + " "

                    + String(index + 1).padStart(2, "0");

            });


        if (activeChallenge) {

            renderInvestigation();

            if (investigationSolved) {

                renderSuccessFeedback();

            } else {

                $("diagnosis-feedback").innerHTML = "";

                $("diagnosis-feedback").className = "";

            }

        }


        if (realProjectData) {

            renderRealProject();

        }


        if (reportData && !$("report").hidden) {

            if (reportData.type === "training") {

                generateChallengeReport(false);

            }

            else if (reportData.type === "real") {

                generateRealProjectReport(false);

            }

        }

    }

);


// ======================================================
// 20. APPLICATION INITIALIZATION
// ======================================================

document.addEventListener(

    "DOMContentLoaded",

    () => {

        // Challenge buttons

        document.querySelectorAll("[data-challenge]")
            .forEach(button => {

                button.addEventListener("click", () => {

                    startChallenge(
                        button.dataset.challenge
                    );

                });

            });


        // Initial hypothesis

        $("confirm-hypothesis")
            .addEventListener(

                "click",

                confirmHypothesis

            );


        // Initial confidence

        $("initial-confidence")
            .addEventListener("input", event => {

                initialConfidence =
                    Number(event.target.value);

                updateConfidenceDisplay();

            });


        // Updated confidence

        $("current-confidence")
            .addEventListener("input", event => {

                currentConfidence =
                    Number(event.target.value);

                updateConfidenceDisplay();

            });


        // Final diagnosis

        $("submit-diagnosis")
            .addEventListener(

                "click",

                submitDiagnosis

            );


        // Personal project form

        $("project-form")
            .addEventListener(

                "submit",

                startRealProject

            );


        // Download report

        $("download-report")
            .addEventListener(

                "click",

                downloadReport

            );


        // Return to training lab

        $("exit-investigation")
            .addEventListener(

                "click",

                exitInvestigation

            );


        console.log(

            "ROOTCAUSE application initialized successfully."

        );

        console.log(

            "Available challenges:",

            getAllChallenges().length

        );

        console.log(

            "Developer: Salsabil Rais"

        );

    }

);


// ======================================================
// END OF ROOTCAUSE APPLICATION ENGINE
// ======================================================
