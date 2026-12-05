
// =============================================
// ROOTCAUSE - Engineering Challenges
// Developed by Salsabil Rais
// =============================================


// Multilingual text helper

function localized(en, fr, ar) {
    return { en, fr, ar };
}

function localText(value) {
    return value[currentLanguage] || value.en;
}


// =============================================
// CHALLENGE DATABASE
// =============================================

const challenges = {

    // =========================================
    // CASE 01 - THE SILENT SENSOR
    // =========================================

    sensor: {

        id: "sensor",
        number: "01",
        difficulty: "beginner",

        title: localized(
            "The Silent Sensor",
            "Le capteur silencieux",
            "المستشعر الصامت"
        ),

        description: localized(
            "An ESP32 cannot communicate with its MPU6050 motion sensor. Investigate the system and identify the root cause.",
            "Un ESP32 ne parvient pas à communiquer avec son capteur MPU6050. Analysez le système et identifiez la cause racine.",
            "لا يستطيع ESP32 التواصل مع مستشعر الحركة MPU6050. حلل النظام وحدد السبب الجذري."
        ),

        components: [
            "ESP32",
            "MPU6050",
            "I2C Bus",
            "3.3 V Power Supply"
        ],

        serial: [
            "[BOOT] ESP32 initialized",
            "[OK] I2C bus started",
            "[INFO] SDA: GPIO21",
            "[INFO] SCL: GPIO22",
            "[ERROR] MPU6050 initialization failed"
        ],

        hypotheses: [

            {
                id: "power",

                text: localized(
                    "Insufficient supply voltage",
                    "Tension d'alimentation insuffisante",
                    "جهد التغذية غير كافٍ"
                )
            },

            {
                id: "wiring",

                text: localized(
                    "Incorrect I2C wiring",
                    "Câblage I2C incorrect",
                    "توصيلات I2C غير صحيحة"
                )
            },

            {
                id: "address",

                text: localized(
                    "Incorrect I2C address in firmware",
                    "Adresse I2C incorrecte dans le firmware",
                    "عنوان I2C غير صحيح في البرنامج"
                )
            },

            {
                id: "damaged",

                text: localized(
                    "Damaged MPU6050 sensor",
                    "Capteur MPU6050 endommagé",
                    "مستشعر MPU6050 تالف"
                )
            }

        ],

        tests: [

            {
                id: "voltage",
                icon: "multimeter",

                name: localized(
                    "Measure supply voltage",
                    "Mesurer la tension d'alimentation",
                    "قياس جهد التغذية"
                ),

                result: "VCC = 3.30 V",

                explanation: localized(
                    "The sensor receives its expected supply voltage.",
                    "Le capteur reçoit la tension d'alimentation attendue.",
                    "يتلقى المستشعر جهد التغذية المتوقع."
                )
            },

            {
                id: "continuity",
                icon: "multimeter",

                name: localized(
                    "Check wiring continuity",
                    "Vérifier la continuité des connexions",
                    "فحص استمرارية التوصيلات"
                ),

                result: "SDA: OK | SCL: OK | GND: OK",

                explanation: localized(
                    "All communication and ground connections are continuous and correctly routed.",
                    "Les connexions de communication et de masse sont continues et correctement câblées.",
                    "جميع توصيلات الاتصال والأرضي سليمة ومتصلة بشكل صحيح."
                )
            },

            {
                id: "scanner",
                icon: "scanner",

                name: localized(
                    "Run I2C scanner",
                    "Exécuter un scanner I2C",
                    "تشغيل ماسح I2C"
                ),

                result: "Device found at 0x68",

                explanation: localized(
                    "A device responds at address 0x68.",
                    "Un périphérique répond à l'adresse 0x68.",
                    "يستجيب جهاز على العنوان 0x68."
                )
            },

            {
                id: "firmware",
                icon: "code",

                name: localized(
                    "Inspect firmware",
                    "Inspecter le firmware",
                    "فحص البرنامج المضمن"
                ),

                result: "#define MPU_ADDRESS 0x69",

                explanation: localized(
                    "The firmware is configured to communicate with address 0x69.",
                    "Le firmware est configuré pour communiquer avec l'adresse 0x69.",
                    "تم ضبط البرنامج للتواصل مع العنوان 0x69."
                )
            }

        ],

        correctAnswer: "address",

        requiredTests: [
            "scanner",
            "firmware"
        ],

        explanation: localized(
            "The MPU6050 responds at address 0x68, but the firmware uses address 0x69. This address mismatch causes the communication failure.",
            "Le MPU6050 répond à l'adresse 0x68, mais le firmware utilise l'adresse 0x69. Cette différence provoque l'échec de communication.",
            "يستجيب MPU6050 على العنوان 0x68، بينما يستخدم البرنامج العنوان 0x69. يؤدي هذا الاختلاف إلى فشل الاتصال."
        ),

        solution: localized(
            "Change MPU_ADDRESS from 0x69 to 0x68.",
            "Modifier MPU_ADDRESS de 0x69 vers 0x68.",
            "غيّر MPU_ADDRESS من 0x69 إلى 0x68."
        ),

        verification: localized(
            "Initialize the sensor again and verify that valid acceleration and gyroscope data are received.",
            "Réinitialiser le capteur et vérifier la réception de données valides de l'accéléromètre et du gyroscope.",
            "أعد تهيئة المستشعر وتحقق من استقبال بيانات صحيحة من مقياس التسارع والجيروسكوب."
        ),

        fixedSerial: [
            "[OK] I2C address: 0x68",
            "[OK] MPU6050 initialized",
            "AX = 0.02 g",
            "AY = -0.01 g",
            "AZ = 1.00 g",
            "[SUCCESS] Communication restored"
        ],

        lesson: localized(
            "Always verify the actual device address before assuming that a sensor is damaged.",
            "Toujours vérifier l'adresse réelle du périphérique avant de supposer que le capteur est endommagé.",
            "تحقق دائماً من العنوان الفعلي للجهاز قبل افتراض أن المستشعر تالف."
        )

    },


    // =========================================
    // CASE 02 - THE FROZEN ROBOT
    // =========================================

    robot: {

        id: "robot",
        number: "02",
        difficulty: "intermediate",

        title: localized(
            "The Frozen Robot",
            "Le robot immobilisé",
            "الروبوت المتوقف"
        ),

        description: localized(
            "A Wi-Fi-controlled mobile robot receives movement commands, but neither motor rotates. Investigate the motor control system.",
            "Un robot mobile commandé par Wi-Fi reçoit les commandes de déplacement, mais aucun moteur ne tourne. Analysez le système de commande.",
            "يستقبل روبوت متنقل أوامر الحركة عبر Wi-Fi، لكن المحركين لا يدوران. حلل نظام التحكم في المحركات."
        ),

        components: [
            "ESP32",
            "L298N",
            "DC Motors",
            "PWM Control",
            "Battery"
        ],

        serial: [
            "[BOOT] ESP32 initialized",
            "[OK] Wi-Fi connected",
            "[RX] FORWARD command",
            "[INFO] Direction pins configured",
            "[ERROR] No motor movement observed"
        ],

        hypotheses: [

            {
                id: "battery",

                text: localized(
                    "Insufficient battery voltage",
                    "Tension de batterie insuffisante",
                    "جهد البطارية غير كافٍ"
                )
            },

            {
                id: "wifi",

                text: localized(
                    "Wi-Fi communication failure",
                    "Défaillance de la communication Wi-Fi",
                    "خلل في اتصال Wi-Fi"
                )
            },

            {
                id: "pwm",

                text: localized(
                    "Incorrect PWM duty cycle",
                    "Rapport cyclique PWM incorrect",
                    "نسبة تشغيل PWM غير صحيحة"
                )
            },

            {
                id: "motor",

                text: localized(
                    "Damaged DC motors",
                    "Moteurs à courant continu endommagés",
                    "محركات التيار المستمر تالفة"
                )
            }

        ],

        tests: [

            {
                id: "batteryTest",
                icon: "multimeter",

                name: localized(
                    "Measure motor supply voltage",
                    "Mesurer la tension d'alimentation des moteurs",
                    "قياس جهد تغذية المحركات"
                ),

                result: "VS = 7.80 V",

                explanation: localized(
                    "The motor supply is within the expected range for this simulated robot.",
                    "La tension d'alimentation correspond à la plage prévue pour ce robot simulé.",
                    "جهد تغذية المحركات ضمن النطاق المتوقع لهذا الروبوت الافتراضي."
                )
            },

            {
                id: "networkTest",
                icon: "network",

                name: localized(
                    "Inspect received commands",
                    "Inspecter les commandes reçues",
                    "فحص الأوامر المستقبلة"
                ),

                result: "RX: FORWARD | Status: OK",

                explanation: localized(
                    "The ESP32 receives the movement command successfully.",
                    "L'ESP32 reçoit correctement la commande de déplacement.",
                    "يستقبل ESP32 أمر الحركة بنجاح."
                )
            },

            {
                id: "pwmTest",
                icon: "oscilloscope",

                name: localized(
                    "Analyze PWM enable signals",
                    "Analyser les signaux PWM d'activation",
                    "تحليل إشارات تفعيل PWM"
                ),

                result: "ENA = 0% | ENB = 0%",

                explanation: localized(
                    "Both motor driver enable signals remain LOW, with a duty cycle of zero.",
                    "Les deux signaux d'activation restent à LOW, avec un rapport cyclique nul.",
                    "تبقى إشارتا تفعيل المحركات في الحالة LOW بنسبة تشغيل تساوي صفراً."
                )
            },

            {
                id: "motorTest",
                icon: "motor",

                name: localized(
                    "Run virtual motor bench test",
                    "Effectuer un test virtuel des moteurs",
                    "إجراء اختبار افتراضي للمحركات"
                ),

                result: "Motor A: PASS | Motor B: PASS",

                explanation: localized(
                    "Both motors rotate normally under appropriate simulated test conditions.",
                    "Les deux moteurs tournent normalement dans les conditions de test simulées appropriées.",
                    "يدور المحركان بشكل طبيعي في ظروف الاختبار الافتراضية المناسبة."
                )
            },

            {
                id: "firmwareTest",
                icon: "code",

                name: localized(
                    "Inspect motor control firmware",
                    "Inspecter le programme de commande",
                    "فحص برنامج التحكم في المحركات"
                ),

                result: "int motorSpeed = 0;",

                explanation: localized(
                    "The movement routine applies motorSpeed to both PWM channels without updating its initial value.",
                    "La fonction de déplacement applique motorSpeed aux deux canaux PWM sans modifier sa valeur initiale.",
                    "تستخدم دالة الحركة motorSpeed في قناتي PWM دون تحديث قيمته الأولية."
                )
            }

        ],

        correctAnswer: "pwm",

        requiredTests: [
            "pwmTest",
            "firmwareTest"
        ],

        explanation: localized(
            "The movement command is received correctly, but motorSpeed remains zero. The L298N enable inputs therefore receive a zero duty cycle, preventing motor operation.",
            "La commande est correctement reçue, mais motorSpeed reste nul. Les entrées d'activation du L298N reçoivent donc un rapport cyclique nul.",
            "يتم استقبال أمر الحركة بشكل صحيح، لكن motorSpeed يبقى صفراً، لذلك لا يتم تفعيل المحركات عبر L298N."
        ),

        solution: localized(
            "Set an appropriate non-zero motor speed when a movement command is received. For an 8-bit PWM configuration, the simulated test uses 180 out of 255.",
            "Définir une vitesse non nulle appropriée lors de la réception d'une commande. Pour un PWM sur 8 bits, le test simulé utilise 180 sur 255.",
            "اضبط سرعة مناسبة غير صفرية عند استقبال أمر الحركة. يستخدم الاختبار الافتراضي القيمة 180 من 255 لإشارة PWM بدقة 8 بت."
        ),

        verification: localized(
            "Confirm a non-zero PWM duty cycle and verify that the simulated motors respond to forward and stop commands.",
            "Confirmer un rapport cyclique non nul et vérifier la réponse des moteurs simulés aux commandes de déplacement et d'arrêt.",
            "تحقق من أن نسبة تشغيل PWM غير صفرية وأن المحركات الافتراضية تستجيب لأوامر الحركة والتوقف."
        ),

        fixedSerial: [
            "[RX] FORWARD",
            "[INFO] Motor speed: 180/255",
            "[PWM] Duty cycle: 70.6%",
            "[OK] Motor A rotating",
            "[OK] Motor B rotating",
            "[SUCCESS] Robot movement restored"
        ],

        lesson: localized(
            "A valid communication command does not guarantee correct actuator operation. Trace the signal through every subsystem.",
            "Une commande correctement reçue ne garantit pas le fonctionnement des actionneurs. Suivez le signal à travers chaque sous-système.",
            "لا يضمن استقبال أمر صحيح عمل المشغلات. تتبع الإشارة عبر كل نظام فرعي."
        )

    },


    // =========================================
    // CASE 03 - THE LOST SATELLITE
    // =========================================

    satellite: {

        id: "satellite",
        number: "03",
        difficulty: "advanced",

        title: localized(
            "The Lost Satellite",
            "Le satellite désorienté",
            "القمر الصناعي فاقد التوجيه"
        ),

        description: localized(
            "During a stationary laboratory test, a CubeSat attitude estimation algorithm reports increasing rotation despite no physical movement. Investigate the ADCS estimation system.",
            "Pendant un test statique en laboratoire, l'algorithme d'estimation d'attitude d'un CubeSat indique une rotation croissante malgré l'absence de mouvement. Analysez le système ADCS.",
            "خلال اختبار ثابت في المختبر، تشير خوارزمية تقدير اتجاه CubeSat إلى دوران متزايد رغم عدم وجود حركة فعلية. حلل نظام ADCS."
        ),

        components: [
            "CubeSat",
            "IMU",
            "Gyroscope",
            "Accelerometer",
            "ADCS Estimator"
        ],

        serial: [
            "[BOOT] ADCS initialized",
            "[OK] IMU communication active",
            "[INFO] Stationary laboratory test",
            "t = 0 s   | Estimated yaw = 0 deg",
            "t = 10 s  | Estimated yaw = 2.5 deg",
            "t = 30 s  | Estimated yaw = 7.5 deg",
            "t = 60 s  | Estimated yaw = 15 deg",
            "[WARNING] Unexpected attitude drift"
        ],

        hypotheses: [

            {
                id: "communication",

                text: localized(
                    "IMU communication failure",
                    "Défaillance de communication avec l'IMU",
                    "خلل في الاتصال بوحدة IMU"
                )
            },

            {
                id: "bias",

                text: localized(
                    "Uncompensated gyroscope bias",
                    "Biais du gyroscope non compensé",
                    "انحياز الجيروسكوب غير المعوض"
                )
            },

            {
                id: "rotation",

                text: localized(
                    "Actual satellite rotation",
                    "Rotation réelle du satellite",
                    "دوران فعلي للقمر الصناعي"
                )
            },

            {
                id: "timing",

                text: localized(
                    "Incorrect integration time step",
                    "Pas de temps d'intégration incorrect",
                    "خطوة زمنية غير صحيحة للتكامل"
                )
            }

        ],

        tests: [

            {
                id: "imuTest",
                icon: "scanner",

                name: localized(
                    "Check IMU communication",
                    "Vérifier la communication avec l'IMU",
                    "فحص الاتصال بوحدة IMU"
                ),

                result: "IMU status: OK | Valid samples: 100%",

                explanation: localized(
                    "The IMU communicates correctly during the observation period.",
                    "L'IMU communique correctement pendant la période d'observation.",
                    "تعمل اتصالات وحدة IMU بشكل صحيح خلال فترة المراقبة."
                )
            },

            {
                id: "stationaryTest",
                icon: "satellite",

                name: localized(
                    "Inspect the laboratory reference",
                    "Vérifier la référence du laboratoire",
                    "فحص المرجع المختبري"
                ),

                result: "Reference rotation = 0 deg/s",

                explanation: localized(
                    "The independent laboratory reference confirms that the satellite is stationary.",
                    "La référence indépendante du laboratoire confirme que le satellite est immobile.",
                    "يؤكد المرجع المختبري المستقل أن القمر الصناعي ثابت."
                )
            },

            {
                id: "gyroTest",
                icon: "oscilloscope",

                name: localized(
                    "Measure stationary gyroscope output",
                    "Mesurer la sortie du gyroscope à l'arrêt",
                    "قياس خرج الجيروسكوب أثناء الثبات"
                ),

                result: "GX = 0.00 | GY = 0.00 | GZ = 0.25 deg/s",

                explanation: localized(
                    "The Z-axis gyroscope reports a constant non-zero angular velocity even though the system is stationary.",
                    "Le gyroscope sur l'axe Z indique une vitesse angulaire constante non nulle malgré l'immobilité du système.",
                    "يشير الجيروسكوب على المحور Z إلى سرعة زاوية ثابتة غير صفرية رغم ثبات النظام."
                )
            },

            {
                id: "timingTest",
                icon: "clock",

                name: localized(
                    "Verify sampling and integration timing",
                    "Vérifier la période d'échantillonnage et d'intégration",
                    "التحقق من توقيت أخذ العينات والتكامل"
                ),

                result: "Sample rate = 100 Hz | dt = 0.01 s",

                explanation: localized(
                    "The integration time step matches the measured sampling period.",
                    "Le pas de temps d'intégration correspond à la période d'échantillonnage mesurée.",
                    "تتوافق خطوة زمن التكامل مع فترة أخذ العينات المقاسة."
                )
            },

            {
                id: "calibrationTest",
                icon: "code",

                name: localized(
                    "Inspect gyroscope calibration",
                    "Inspecter la calibration du gyroscope",
                    "فحص معايرة الجيروسكوب"
                ),

                result: "GZ bias compensation = 0.00 deg/s",

                explanation: localized(
                    "The algorithm does not compensate for the measured stationary gyroscope offset.",
                    "L'algorithme ne compense pas le décalage mesuré du gyroscope à l'arrêt.",
                    "لا تعوض الخوارزمية انحياز الجيروسكوب المقاس أثناء الثبات."
                )
            }

        ],

        correctAnswer: "bias",

        requiredTests: [
            "stationaryTest",
            "gyroTest",
            "calibrationTest"
        ],

        explanation: localized(
            "A gyroscope bias of 0.25 deg/s is integrated over time. After 60 seconds, the accumulated yaw error is 15 degrees, despite the satellite remaining stationary.",
            "Un biais gyroscopique de 0,25 deg/s est intégré dans le temps. Après 60 secondes, l'erreur de lacet atteint 15 degrés malgré l'immobilité du satellite.",
            "يتم تكامل انحياز الجيروسكوب البالغ 0.25 درجة في الثانية مع الزمن. بعد 60 ثانية يصل خطأ زاوية الانعراج إلى 15 درجة رغم ثبات القمر الصناعي."
        ),

        solution: localized(
            "Estimate the gyroscope bias during stationary calibration and subtract it from subsequent angular velocity measurements.",
            "Estimer le biais du gyroscope pendant une calibration statique et le soustraire des mesures ultérieures de vitesse angulaire.",
            "قدّر انحياز الجيروسكوب أثناء المعايرة الثابتة واطرحه من قياسات السرعة الزاوية اللاحقة."
        ),

        verification: localized(
            "Reset the attitude estimate and repeat the stationary test. Verify that the bias-induced yaw drift is removed in this simplified simulation.",
            "Réinitialiser l'estimation d'attitude et répéter le test statique. Vérifier la suppression de la dérive due au biais dans cette simulation simplifiée.",
            "أعد ضبط تقدير الاتجاه وكرر الاختبار الثابت. تحقق من إزالة الانحراف الناتج عن الانحياز في هذه المحاكاة المبسطة."
        ),

        fixedSerial: [
            "[CAL] GZ bias = 0.25 deg/s",
            "[OK] Bias compensation enabled",
            "[OK] Attitude estimate reset",
            "Corrected GZ = 0.00 deg/s",
            "t = 60 s | Estimated yaw = 0 deg",
            "[SUCCESS] Simulated bias drift removed"
        ],

        lesson: localized(
            "Small sensor biases can accumulate into significant estimation errors. Always validate sensor calibration and estimation assumptions.",
            "De faibles biais de capteurs peuvent s'accumuler et provoquer des erreurs d'estimation importantes. Toujours valider la calibration et les hypothèses d'estimation.",
            "يمكن أن تتراكم انحيازات المستشعرات الصغيرة وتسبب أخطاء تقدير كبيرة. تحقق دائماً من المعايرة وافتراضات التقدير."
        )

    }

};


// =============================================
// HELPER FUNCTIONS
// =============================================


// Retrieve a challenge by its identifier

function getChallenge(id) {
    return challenges[id] || null;
}


// Retrieve all challenges

function getAllChallenges() {
    return Object.values(challenges);
}


// Check the selected diagnosis

function isCorrectDiagnosis(challengeId, answerId) {

    const challenge = getChallenge(challengeId);

    if (!challenge) {
        return false;
    }

    return challenge.correctAnswer === answerId;
}


// Verify that essential evidence was collected

function hasRequiredEvidence(challengeId, completedTests) {

    const challenge = getChallenge(challengeId);

    if (!challenge) {
        return false;
    }

    return challenge.requiredTests.every(
        testId => completedTests.includes(testId)
    );

}
