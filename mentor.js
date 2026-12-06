
(() => {
    "use strict";

    const API_URL =
        "https://rootcause-ai-mentor.salsabil-rais-es.workers.dev";

    let busy = false;

    const translations = {
        en: {
            title: "AI Engineering Mentor",
            description: "Get personalized technical feedback on your investigation.",
            analyze: "Analyze with AI",
            loading: "Analyzing your investigation...",
            required: "Describe your technical problem first.",
            error: "Unable to contact the AI mentor.",
            limit: "Request limit reached. Try again in one minute.",
            unavailable: "The AI service is temporarily unavailable.",
            success: "AI analysis completed",
            privacy: "Your investigation and source code will be sent to Gemini for analysis. Do not include passwords, API keys or confidential information.",
            consent: "I agree to send my investigation for AI analysis.",
            warning: "AI feedback may contain errors. Always verify technical recommendations before powering a real circuit."
        },

        fr: {
            title: "Mentor IA d'ingénierie",
            description: "Obtiens un retour technique personnalisé sur ton investigation.",
            analyze: "Analyser avec l'IA",
            loading: "Analyse de ton investigation...",
            required: "Décris d'abord ton problème technique.",
            error: "Impossible de contacter le mentor IA.",
            limit: "Limite de requêtes atteinte. Réessaie dans une minute.",
            unavailable: "Le service IA est temporairement indisponible.",
            success: "Analyse IA terminée",
            privacy: "Ton investigation et ton code source seront envoyés à Gemini. N'inclus aucun mot de passe, clé API ou information confidentielle.",
            consent: "J'accepte d'envoyer mon investigation pour analyse.",
            warning: "L'IA peut commettre des erreurs. Vérifie les recommandations techniques avant d'alimenter un circuit réel."
        },

        ar: {
            title: "المرشد الهندسي الذكي",
            description: "احصل على تقييم تقني مخصص لتحقيقك.",
            analyze: "التحليل بالذكاء الاصطناعي",
            loading: "جاري تحليل التحقيق...",
            required: "صف المشكلة التقنية أولاً.",
            error: "تعذر الاتصال بالمرشد الذكي.",
            limit: "تم بلوغ حد الطلبات. حاول مجدداً بعد دقيقة.",
            unavailable: "خدمة الذكاء الاصطناعي غير متاحة مؤقتاً.",
            success: "اكتمل التحليل",
            privacy: "سيتم إرسال التحقيق والكود إلى Gemini. لا ترسل كلمات المرور أو مفاتيح API أو المعلومات السرية.",
            consent: "أوافق على إرسال التحقيق للتحليل.",
            warning: "قد يخطئ الذكاء الاصطناعي. تحقق من التوصيات قبل تشغيل الدارة الحقيقية."
        }
    };

    function language() {
        return document.documentElement.lang || "en";
    }

    function t(key) {
        const lang = translations[language()] ||
            translations.en;

        return lang[key] || translations.en[key];
    }

    function read(id) {
        const element = document.getElementById(id);

        return element ? element.value.trim() : "";
    }

    function collectGroup(group) {
        const items = {};

        document.querySelectorAll(
            `#free-investigation [data-group="${group}"]`
        ).forEach(element => {

            const index = element.dataset.index;
            const key = element.dataset.key;

            if (!items[index]) {
                items[index] = {};
            }

            items[index][key] = element.value.trim();

        });

        return Object.values(items).filter(item =>
            Object.values(item).some(value => value)
        );
    }

    function collectInvestigation() {
        return {
            language: language(),

            problem: read("fi-problem"),
            expected: read("fi-expected"),
            observed: read("fi-observed"),

            components: read("fi-components"),
            wiring: read("fi-wiring"),
            code: read("fi-code"),

            hypotheses: collectGroup("hypotheses"),
            experiments: collectGroup("experiments"),

            diagnosis: read("fi-diagnosis"),
            fix: read("fi-fix"),
            verification: read("fi-verification")
        };
    }

    function showResult(message, type = "normal") {

        const output =
            document.getElementById("ai-mentor-output");

        if (!output) return;

        output.hidden = false;
        output.textContent = message;

        output.style.borderInlineStartColor =
            type === "error" ? "#f87171" : "#36dfb4";
    }

    
function renderFeedback(message) {

    const output =
        document.getElementById("ai-mentor-output");

    if (!output) return;

    output.hidden = false;
    output.replaceChildren();
    output.style.borderInlineStartColor = "#36dfb4";

    function appendFormattedText(element, text) {

        const segments = text.split(/(\*\*.*?\*\*)/g);

        segments.forEach(segment => {

            if (
                segment.startsWith("**") &&
                segment.endsWith("**")
            ) {

                const strong =
                    document.createElement("strong");

                strong.textContent = segment.slice(2, -2);
                strong.style.color = "#f1f5f9";

                element.appendChild(strong);

            } else {

                element.appendChild(
                    document.createTextNode(segment)
                );

            }

        });
    }

    message.split("\n").forEach(line => {

        const text = line.trim();

        if (!text) return;

        let element;

        if (/^#{1,6}\s/.test(text)) {

            element = document.createElement("h4");

            element.textContent =
                text.replace(/^#{1,6}\s+/, "");

            element.style.color = "#36dfb4";
            element.style.fontSize = "17px";
            element.style.fontWeight = "800";
            element.style.margin = "22px 0 12px";
            element.style.borderBottom =
                "1px solid #293648";
            element.style.paddingBottom = "10px";

        } else if (/^[-*]\s/.test(text)) {

            element = document.createElement("div");

            element.style.margin = "8px 0";
            element.style.paddingInlineStart = "12px";

            appendFormattedText(
                element,
                "• " + text.replace(/^[-*]\s+/, "")
            );

        } else {

            element = document.createElement("p");

            element.style.lineHeight = "1.8";
            element.style.margin = "10px 0";

            appendFormattedText(element, text);

        }

        output.appendChild(element);

    });

    const copyButton = document.createElement("button");

    const copyLabels = {
        en: "Copy AI feedback",
        fr: "Copier la réponse IA",
        ar: "نسخ رد الذكاء الاصطناعي"
    };

    const copiedLabels = {
        en: "Copied!",
        fr: "Copié !",
        ar: "تم النسخ!"
    };

    const lang = document.documentElement.lang;

    copyButton.type = "button";

    copyButton.textContent =
        copyLabels[lang] || copyLabels.en;

    copyButton.style.cssText = `
        width: 100%;
        margin-top: 20px;
        padding: 12px;
        border: 1px solid #36dfb4;
        border-radius: 8px;
        background: transparent;
        color: #36dfb4;
        font-weight: bold;
        cursor: pointer;
    `;

    copyButton.addEventListener("click", async () => {

        try {

            await navigator.clipboard.writeText(message);

            copyButton.textContent =
                copiedLabels[lang] || copiedLabels.en;

        } catch {

            copyButton.textContent =
                lang === "fr" ? "Échec de la copie" :
                lang === "ar" ? "تعذر النسخ" :
                "Copy failed";

        }

    });

    output.appendChild(copyButton);
}

async function analyze() {


        if (busy) return;

        const investigation = collectInvestigation();

        if (!investigation.problem) {
            showResult(t("required"), "error");
            return;
        }

        const consent =
            document.getElementById("ai-mentor-consent");

        if (!consent || !consent.checked) {
            showResult(t("privacy"), "error");
            return;
        }

        const button =
            document.getElementById("ai-mentor-analyze");

        busy = true;

        button.disabled = true;
        button.textContent = t("loading");

        showResult(t("loading"));

        try {

            const response = await fetch(API_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(investigation),

signal: AbortSignal.timeout(75000)

            });

            const data = await response.json();

            if (response.status === 429) {
                showResult(t("limit"), "error");
                return;
            }

            if (!response.ok || !data.success) {

                showResult(
                    t("unavailable") +
                    "\n\n" +
                    (data.error || `HTTP ${response.status}`),
                    "error"
                );

                return;
            }

            if (typeof data.feedback !== "string") {
                showResult(t("error"), "error");
                return;
            }

        renderFeedback(data.feedback);

        } catch (error) {

            showResult(t("error"), "error");

        } finally {

            busy = false;

            const currentButton =
                document.getElementById("ai-mentor-analyze");

            if (currentButton) {
                currentButton.disabled = false;
                currentButton.textContent = t("analyze");
            }
        }
    }

    function renderMentor() {

        const sidebar = document.querySelector(
            "#free-investigation .fi-mentor"
        );

        if (!sidebar) return;

        if (document.getElementById("ai-mentor-panel")) {
            return;
        }

        const panel = document.createElement("div");

        panel.id = "ai-mentor-panel";
        panel.className = "fi-panel";

        panel.innerHTML = `
            <p class="fi-label">
                ROOTCAUSE · GEMINI AI
            </p>

            <h3>${t("title")}</h3>

            <p class="fi-description">
                ${t("description")}
            </p>

            <p class="fi-note">
                ${t("privacy")}
            </p>

            <label style="
                display: flex;
                align-items: flex-start;
                gap: 10px;
                margin: 15px 0;
                font-size: 13px;
            ">
                <input
                    type="checkbox"
                    id="ai-mentor-consent"
                    style="width: auto;"
                >
                <span>${t("consent")}</span>
            </label>

            <button
                type="button"
                class="fi-button"
                id="ai-mentor-analyze"
                style="width: 100%;"
                ${busy ? "disabled" : ""}
            >
                ${busy ? t("loading") : t("analyze")}
            </button>

            <div
                class="fi-mentor-message"
                id="ai-mentor-output"
                aria-live="polite"
                style="
                    white-space: pre-wrap;
                    overflow-wrap: anywhere;
                "
                hidden
            ></div>

            <p class="fi-note">
                ⚠ ${t("warning")}
            </p>
        `;

        sidebar.prepend(panel);

        document.getElementById(
            "ai-mentor-analyze"
        ).addEventListener("click", analyze);
    }

    function init() {

        const root =
            document.getElementById("free-investigation");

        if (!root) return;

        renderMentor();

        const observer = new MutationObserver(() => {
            renderMentor();
        });

        observer.observe(root, {
            childList: true,
            subtree: true
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

})();
