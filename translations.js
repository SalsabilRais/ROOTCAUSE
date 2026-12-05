
// =============================================
// ROOTCAUSE - Translation System
// Developed by Salsabil Rais
// Supported languages: English, French, Arabic
// =============================================

const translations = {

    // =========================================
    // ENGLISH
    // =========================================

    en: {

        // Navigation
        navHome: "Home",
        navTraining: "Training Lab",
        navReal: "Real Project Lab",
        navAbout: "About",

        // Home
        heroLabel: "THE ENGINEERING REASONING LAB",

        heroTitle:
            "Stop guessing. Start thinking like an engineer.",

        heroDescription:
            "Artificial intelligence can give you answers. ROOTCAUSE helps you develop the skills to discover them yourself.",

        startChallenge: "Start your first challenge",
        investigateProject: "Investigate your project",

        // Methodology
        think: "Think",
        measure: "Measure",
        understand: "Understand",
        solve: "Solve",

        // Training Lab
        virtualLab: "VIRTUAL ENGINEERING LAB",
        trainingTitle: "Training Lab",

        trainingDescription:
            "Investigate realistic engineering failures, collect evidence and discover the root cause.",

        beginner: "Beginner",
        intermediate: "Intermediate",
        advanced: "Advanced",

        challenge1Title: "The Silent Sensor",

        challenge1Description:
            "An ESP32 cannot communicate with its motion sensor. Investigate the failure.",

        challenge2Title: "The Frozen Robot",

        challenge2Description:
            "A mobile robot receives commands, but its motors refuse to rotate.",

        challenge3Title: "The Lost Satellite",

        challenge3Description:
            "A nanosatellite reports an incorrect orientation. Discover what went wrong.",

        launchChallenge: "Launch challenge",

        // Investigation workspace
        activeInvestigation: "ACTIVE INVESTIGATION",
        systemOverview: "System overview",
        initialHypothesis: "Initial hypothesis",
        confidenceLevel: "Confidence level",
        confirmHypothesis: "Confirm hypothesis",
        diagnosticTools: "Diagnostic tools",
        collectedEvidence: "Collected evidence",
        updatedConfidence: "Updated confidence",
        serialMonitor: "Virtual serial monitor",
        finalDiagnosis: "Final diagnosis",
        justifyDiagnosis: "Justify your diagnosis",
        submitDiagnosis: "Submit diagnosis",
        returnTraining: "Return to Training Lab",

        // Real Project Lab
        yourInvestigation: "YOUR OWN INVESTIGATION",
        realProjectTitle: "Real Project Lab",

        realProjectDescription:
            "Don't ask for the answer immediately. Start by understanding your problem.",

        describeProblem: "Describe your technical problem",
        expectedBehavior: "What did you expect to happen?",
        observedBehavior: "What actually happened?",
        suspectedSubsystem: "Suspected subsystem",

        unknown: "Not sure yet",
        hardware: "Hardware",
        firmware: "Firmware",
        power: "Power supply",
        communication: "Communication",
        control: "Control algorithm",

        startInvestigation: "Start investigation",

        // Investigation questions
        evidenceQuestion:
            "What evidence supports your hypothesis?",

        testQuestion:
            "Which experiment could confirm or reject your hypothesis?",

        measurementQuestion:
            "What measurements did you obtain?",

        conclusionQuestion:
            "What is the most likely root cause?",

        solutionQuestion:
            "What solution did you implement or propose?",

        verificationQuestion:
            "How will you verify that your solution works?",

        reflectionQuestion:
            "What did you learn from this investigation?",

        // Feedback
        selectHypothesis:
            "Select an initial hypothesis first.",

        hypothesisConfirmed:
            "Hypothesis confirmed. You can now perform diagnostic tests.",

        noEvidence:
            "No evidence collected yet.",

        collectEvidenceFirst:
            "Perform diagnostic tests before submitting a diagnosis.",

        selectDiagnosis:
            "Please select a diagnosis.",

        provideReason:
            "Explain the evidence supporting your diagnosis.",

        correctDiagnosis:
            "Correct diagnosis! Your selected cause matches the simulated fault.",

        incorrectDiagnosis:
            "Incorrect diagnosis. Review the collected evidence and reconsider your hypothesis.",

        // Report
        reportTitle: "Investigation report",
        downloadReport: "Download report",
        generateReport: "Generate investigation report",
        initialConfidence: "Initial confidence",
        finalConfidence: "Final confidence in initial hypothesis",
        testsPerformed: "Tests performed",
        rootCause: "Root cause",
        proposedSolution: "Proposed solution",
        lessonsLearned: "Lessons learned",
        problemLabel: "Problem",
        verification: "Verification",

        // About
        ourMission: "OUR MISSION",
        aboutTitle: "Why ROOTCAUSE?",

        aboutDescription:
            "ROOTCAUSE promotes independent thinking, intellectual autonomy and evidence-based engineering in the age of artificial intelligence.",

        meetDeveloper: "MEET THE DEVELOPER",

        developerRole:
            "Creator & Developer of ROOTCAUSE",

        developerEducation:
            "Bachelor's student in Embedded Systems at FST Tangier, Morocco.",

        developerExperience:
            "ADCS & Navigation Subsystem Lead in a 2U CubeSat project.",

        developerBio:
            "Passionate about embedded systems, robotics, IoT and aerospace technology. I created ROOTCAUSE to help future engineers become independent thinkers and confident problem solvers.",

        // Footer
        footerTagline:
            "Think. Measure. Understand. Solve.",

        copyright:
            "© 2026 ROOTCAUSE — Developed by Salsabil Rais."

    },


    // =========================================
    // FRENCH
    // =========================================

    fr: {

        // Navigation
        navHome: "Accueil",
        navTraining: "Laboratoire virtuel",
        navReal: "Projet réel",
        navAbout: "À propos",

        // Home
        heroLabel: "LE LABORATOIRE DU RAISONNEMENT TECHNIQUE",

        heroTitle:
            "Arrêtez de deviner. Pensez comme un ingénieur.",

        heroDescription:
            "L'intelligence artificielle peut vous donner des réponses. ROOTCAUSE vous aide à développer les compétences nécessaires pour les découvrir vous-même.",

        startChallenge: "Commencer votre premier défi",
        investigateProject: "Analyser votre projet",

        // Methodology
        think: "Réfléchir",
        measure: "Mesurer",
        understand: "Comprendre",
        solve: "Résoudre",

        // Training Lab
        virtualLab: "LABORATOIRE VIRTUEL D'INGÉNIERIE",
        trainingTitle: "Laboratoire virtuel",

        trainingDescription:
            "Analysez des pannes réalistes, collectez des preuves et découvrez la cause racine.",

        beginner: "Débutant",
        intermediate: "Intermédiaire",
        advanced: "Avancé",

        challenge1Title: "Le capteur silencieux",

        challenge1Description:
            "Un ESP32 ne parvient pas à communiquer avec son capteur de mouvement. Analysez la panne.",

        challenge2Title: "Le robot immobilisé",

        challenge2Description:
            "Un robot mobile reçoit des commandes, mais ses moteurs ne tournent pas.",

        challenge3Title: "Le satellite désorienté",

        challenge3Description:
            "Un nanosatellite indique une orientation incorrecte. Découvrez l'origine du problème.",

        launchChallenge: "Lancer le défi",

        // Investigation workspace
        activeInvestigation: "INVESTIGATION EN COURS",
        systemOverview: "Vue d'ensemble du système",
        initialHypothesis: "Hypothèse initiale",
        confidenceLevel: "Niveau de confiance",
        confirmHypothesis: "Confirmer l'hypothèse",
        diagnosticTools: "Outils de diagnostic",
        collectedEvidence: "Preuves collectées",
        updatedConfidence: "Confiance actualisée",
        serialMonitor: "Moniteur série virtuel",
        finalDiagnosis: "Diagnostic final",
        justifyDiagnosis: "Justifiez votre diagnostic",
        submitDiagnosis: "Soumettre le diagnostic",
        returnTraining: "Retour au laboratoire",

        // Real Project Lab
        yourInvestigation: "VOTRE PROPRE INVESTIGATION",
        realProjectTitle: "Laboratoire de projet réel",

        realProjectDescription:
            "Ne cherchez pas immédiatement la réponse. Commencez par comprendre votre problème.",

        describeProblem: "Décrivez votre problème technique",
        expectedBehavior: "Quel comportement attendiez-vous ?",
        observedBehavior: "Que s'est-il réellement passé ?",
        suspectedSubsystem: "Sous-système suspecté",

        unknown: "Je ne sais pas encore",
        hardware: "Matériel (Hardware)",
        firmware: "Logiciel embarqué (Firmware)",
        power: "Alimentation",
        communication: "Communication",
        control: "Algorithme de commande",

        startInvestigation: "Commencer l'investigation",

        // Investigation questions
        evidenceQuestion:
            "Quelles preuves soutiennent votre hypothèse ?",

        testQuestion:
            "Quelle expérience permettrait de confirmer ou de rejeter votre hypothèse ?",

        measurementQuestion:
            "Quelles mesures avez-vous obtenues ?",

        conclusionQuestion:
            "Quelle est la cause racine la plus probable ?",

        solutionQuestion:
            "Quelle solution avez-vous appliquée ou proposée ?",

        verificationQuestion:
            "Comment vérifierez-vous que votre solution fonctionne ?",

        reflectionQuestion:
            "Qu'avez-vous appris de cette investigation ?",

        // Feedback
        selectHypothesis:
            "Sélectionnez d'abord une hypothèse initiale.",

        hypothesisConfirmed:
            "Hypothèse confirmée. Vous pouvez effectuer les tests de diagnostic.",

        noEvidence:
            "Aucune preuve collectée pour le moment.",

        collectEvidenceFirst:
            "Effectuez des tests avant de soumettre un diagnostic.",

        selectDiagnosis:
            "Veuillez sélectionner un diagnostic.",

        provideReason:
            "Expliquez les preuves qui soutiennent votre diagnostic.",

        correctDiagnosis:
            "Diagnostic correct ! La cause sélectionnée correspond à la panne simulée.",

        incorrectDiagnosis:
            "Diagnostic incorrect. Réexaminez les preuves et reconsidérez votre hypothèse.",

        // Report
        reportTitle: "Rapport d'investigation",
        downloadReport: "Télécharger le rapport",
        generateReport: "Générer le rapport",
        initialConfidence: "Confiance initiale",
        finalConfidence: "Confiance finale dans l'hypothèse initiale",
        testsPerformed: "Tests effectués",
        rootCause: "Cause racine",
        proposedSolution: "Solution proposée",
        lessonsLearned: "Leçons apprises",
        problemLabel: "Problème",
        verification: "Vérification",

        // About
        ourMission: "NOTRE MISSION",
        aboutTitle: "Pourquoi ROOTCAUSE ?",

        aboutDescription:
            "ROOTCAUSE encourage la pensée indépendante, l'autonomie intellectuelle et le raisonnement fondé sur les preuves à l'ère de l'intelligence artificielle.",

        meetDeveloper: "DÉCOUVRIR LA DÉVELOPPEUSE",

        developerRole:
            "Créatrice et développeuse de ROOTCAUSE",

        developerEducation:
            "Étudiante en licence Systèmes Embarqués à la FST de Tanger, Maroc.",

        developerExperience:
            "Responsable du sous-système ADCS et Navigation dans un projet CubeSat 2U.",

        developerBio:
            "Passionnée par les systèmes embarqués, la robotique, l'IoT et les technologies spatiales. J'ai créé ROOTCAUSE pour aider les futurs ingénieurs à développer leur autonomie intellectuelle et leurs compétences en résolution de problèmes.",

        // Footer
        footerTagline:
            "Réfléchir. Mesurer. Comprendre. Résoudre.",

        copyright:
            "© 2026 ROOTCAUSE — Développé par Salsabil Rais."

    },


    // =========================================
    // ARABIC
    // =========================================

    ar: {

        // Navigation
        navHome: "الرئيسية",
        navTraining: "المختبر الافتراضي",
        navReal: "المشروع الحقيقي",
        navAbout: "حول المنصة",

        // Home
        heroLabel: "مختبر التفكير الهندسي",

        heroTitle:
            "توقف عن التخمين. ابدأ التفكير كمهندس.",

        heroDescription:
            "يمكن للذكاء الاصطناعي أن يمنحك الإجابات، لكن ROOTCAUSE يساعدك على تطوير المهارات اللازمة لاكتشافها بنفسك.",

        startChallenge: "ابدأ تحديك الأول",
        investigateProject: "حلل مشروعك",

        // Methodology
        think: "فكّر",
        measure: "قِس",
        understand: "افهم",
        solve: "حلّ المشكلة",

        // Training Lab
        virtualLab: "المختبر الهندسي الافتراضي",
        trainingTitle: "المختبر التدريبي",

        trainingDescription:
            "حلل الأعطال الهندسية الواقعية، واجمع الأدلة، واكتشف السبب الجذري للمشكلة.",

        beginner: "مبتدئ",
        intermediate: "متوسط",
        advanced: "متقدم",

        challenge1Title: "المستشعر الصامت",

        challenge1Description:
            "لا يستطيع ESP32 التواصل مع مستشعر الحركة. قم بتحليل العطل.",

        challenge2Title: "الروبوت المتوقف",

        challenge2Description:
            "يستقبل الروبوت الأوامر، لكن محركاته لا تدور.",

        challenge3Title: "القمر الصناعي فاقد التوجيه",

        challenge3Description:
            "يعرض قمر صناعي صغير معلومات غير صحيحة عن اتجاهه. اكتشف سبب المشكلة.",

        launchChallenge: "ابدأ التحدي",

        // Investigation workspace
        activeInvestigation: "التحقيق الجاري",
        systemOverview: "نظرة عامة على النظام",
        initialHypothesis: "الفرضية الأولية",
        confidenceLevel: "مستوى الثقة",
        confirmHypothesis: "تأكيد الفرضية",
        diagnosticTools: "أدوات التشخيص",
        collectedEvidence: "الأدلة المجمعة",
        updatedConfidence: "مستوى الثقة المحدّث",
        serialMonitor: "المراقب التسلسلي الافتراضي",
        finalDiagnosis: "التشخيص النهائي",
        justifyDiagnosis: "برّر تشخيصك",
        submitDiagnosis: "إرسال التشخيص",
        returnTraining: "العودة إلى المختبر",

        // Real Project Lab
        yourInvestigation: "تحقيقك الخاص",
        realProjectTitle: "مختبر المشاريع الحقيقية",

        realProjectDescription:
            "لا تبحث عن الإجابة مباشرة. ابدأ بفهم مشكلتك.",

        describeProblem: "صف مشكلتك التقنية",
        expectedBehavior: "ما السلوك الذي كنت تتوقعه؟",
        observedBehavior: "ماذا حدث فعلياً؟",
        suspectedSubsystem: "النظام الفرعي المشتبه به",

        unknown: "لا أعرف بعد",
        hardware: "العتاد (Hardware)",
        firmware: "البرمجيات المضمنة (Firmware)",
        power: "التغذية الكهربائية",
        communication: "الاتصالات",
        control: "خوارزمية التحكم",

        startInvestigation: "ابدأ التحقيق",

        // Investigation questions
        evidenceQuestion:
            "ما الأدلة التي تدعم فرضيتك؟",

        testQuestion:
            "ما التجربة التي يمكنها تأكيد فرضيتك أو رفضها؟",

        measurementQuestion:
            "ما القياسات التي حصلت عليها؟",

        conclusionQuestion:
            "ما السبب الجذري الأكثر احتمالاً؟",

        solutionQuestion:
            "ما الحل الذي طبقته أو اقترحته؟",

        verificationQuestion:
            "كيف ستتحقق من أن الحل يعمل؟",

        reflectionQuestion:
            "ماذا تعلمت من هذا التحقيق؟",

        // Feedback
        selectHypothesis:
            "اختر فرضية أولية أولاً.",

        hypothesisConfirmed:
            "تم تأكيد اختيار الفرضية. يمكنك الآن إجراء الاختبارات التشخيصية.",

        noEvidence:
            "لم يتم جمع أي أدلة بعد.",

        collectEvidenceFirst:
            "قم بإجراء الاختبارات قبل تقديم التشخيص.",

        selectDiagnosis:
            "يرجى اختيار التشخيص.",

        provideReason:
            "اشرح الأدلة التي تدعم تشخيصك.",

        correctDiagnosis:
            "تشخيص صحيح! السبب الذي اخترته يطابق العطل في المحاكاة.",

        incorrectDiagnosis:
            "تشخيص غير صحيح. راجع الأدلة وأعد النظر في فرضيتك.",

        // Report
        reportTitle: "تقرير التحقيق",
        downloadReport: "تحميل التقرير",
        generateReport: "إنشاء تقرير التحقيق",
        initialConfidence: "الثقة الأولية",
        finalConfidence: "الثقة النهائية في الفرضية الأولية",
        testsPerformed: "الاختبارات المنجزة",
        rootCause: "السبب الجذري",
        proposedSolution: "الحل المقترح",
        lessonsLearned: "الدروس المستفادة",
        problemLabel: "المشكلة",
        verification: "التحقق",

        // About
        ourMission: "مهمتنا",
        aboutTitle: "لماذا ROOTCAUSE؟",

        aboutDescription:
            "تشجع ROOTCAUSE التفكير المستقل والاستقلالية الفكرية والاستدلال الهندسي المبني على الأدلة في عصر الذكاء الاصطناعي.",

        meetDeveloper: "تعرّف على المطوّرة",

        developerRole:
            "مؤسسة ومطوّرة منصة ROOTCAUSE",

        developerEducation:
            "طالبة في سلك الإجازة تخصص الأنظمة المضمنة بكلية العلوم والتقنيات بطنجة، المغرب.",

        developerExperience:
            "مسؤولة عن النظام الفرعي لتحديد الاتجاه والتحكم فيه والملاحة ADCS في مشروع CubeSat 2U.",

        developerBio:
            "شغوفة بالأنظمة المضمنة والروبوتات وإنترنت الأشياء وتكنولوجيا الفضاء. أنشأت ROOTCAUSE لمساعدة مهندسي المستقبل على تطوير التفكير المستقل ومهارات حل المشكلات بثقة.",

        // Footer
        footerTagline:
            "فكّر. قِس. افهم. حلّ المشكلة.",

        copyright:
            "© 2026 ROOTCAUSE — تطوير Salsabil Rais."

    }

};


// =============================================
// LANGUAGE MANAGEMENT
// =============================================

// Load the previously selected language

let currentLanguage = "en";

try {

    const savedLanguage =
        localStorage.getItem("rootcause-language");

    if (savedLanguage && translations[savedLanguage]) {
        currentLanguage = savedLanguage;
    }

} catch (error) {

    console.warn("Language preference could not be loaded.");

}


// Return a translated text

function t(key) {

    return translations[currentLanguage]?.[key]
        || translations.en[key]
        || key;

}


// Apply the selected language

function setLanguage(language) {

    if (!translations[language]) {
        language = "en";
    }

    currentLanguage = language;

    // Update HTML language
    document.documentElement.lang = language;

    // Arabic direction
    document.documentElement.dir =
        language === "ar" ? "rtl" : "ltr";

    // Translate all static elements
    document.querySelectorAll("[data-i18n]")
        .forEach(element => {

            const key = element.dataset.i18n;

            element.textContent = t(key);

        });

    // Update language selector
    const selector =
        document.getElementById("language-selector");

    if (selector) {
        selector.value = language;
    }

    // Translate the selector's accessible label
    if (selector) {

        const languageLabels = {
            en: "Language",
            fr: "Langue",
            ar: "اللغة"
        };

        selector.setAttribute(
            "aria-label",
            languageLabels[language]
        );

    }

    // Save language preference
    try {

        localStorage.setItem(
            "rootcause-language",
            language
        );

    } catch (error) {

        console.warn("Language preference could not be saved.");

    }

    // Notify the application
    document.dispatchEvent(
        new CustomEvent("languageChanged", {
            detail: { language: language }
        })
    );

}


// =============================================
// INITIALIZATION
// =============================================

document.addEventListener("DOMContentLoaded", () => {

    const selector =
        document.getElementById("language-selector");

    if (selector) {

        selector.addEventListener("change", event => {

            setLanguage(event.target.value);

        });

    }

    setLanguage(currentLanguage);

});
