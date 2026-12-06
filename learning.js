
(() => {
    "use strict";

    const L = (en, fr, ar) => ({ en, fr, ar });

    function tr(value) {
        if (typeof value === "string") return value;

        const lang = document.documentElement.lang || "en";

        return value[lang] || value.en;
    }

    const words = {
        title: L(
            "Interactive Learning Lab",
            "Laboratoire d'apprentissage interactif",
            "مختبر التعلم التفاعلي"
        ),
        description: L(
            "Explore embedded systems through interactive experiments. Change parameters, observe the results and understand the engineering behind them.",
            "Explore les systèmes embarqués à travers des expériences interactives. Modifie les paramètres, observe les résultats et comprends les phénomènes.",
            "استكشف الأنظمة المضمنة عبر تجارب تفاعلية. غيّر المعاملات ولاحظ النتائج وافهم الظواهر الهندسية."
        ),
        open: L("Start experiment", "Lancer l'expérience", "ابدأ التجربة"),
        close: L("Close", "Fermer", "إغلاق"),
        parameters: L("Parameters", "Paramètres", "المعاملات"),
        theory: L("Understand the concept", "Comprendre le concept", "فهم المفهوم"),
        quiz: L("Test your understanding", "Teste ta compréhension", "اختبر فهمك"),
        correct: L("Correct! ", "Correct ! ", "صحيح! "),
        incorrect: L(
            "Not quite. Think again and experiment with the parameters.",
            "Pas exactement. Réfléchis et expérimente avec les paramètres.",
            "ليس تماماً. فكّر مجدداً وجرّب تغيير المعاملات."
        ),
        next: L("Next step", "Étape suivante", "الخطوة التالية"),
        previous: L("Previous", "Précédent", "السابق"),
        reset: L("Reset", "Réinitialiser", "إعادة ضبط")
    };

    const modules = [
        {
            id: "pwm",
            icon: "〰",
            title: "PWM",
            description: L(
                "Duty cycle, frequency and LED brightness.",
                "Rapport cyclique, fréquence et luminosité.",
                "نسبة التشغيل والتردد وشدة الإضاءة."
            ),
            render: renderPWM,
            question: L(
                "What is the average voltage for a 3.3 V PWM signal at 50% duty cycle?",
                "Quelle est la tension moyenne pour un PWM de 3,3 V avec un rapport cyclique de 50 % ?",
                "ما متوسط الجهد لإشارة PWM بقيمة 3.3V ونسبة تشغيل 50%؟"
            ),
            answers: ["0 V", "1.65 V", "3.3 V"],
            correct: 1,
            explanation: "Vavg = 3.3 × 0.5 = 1.65 V."
        },
        {
            id: "i2c",
            icon: "⇄",
            title: "I²C Communication",
            description: L(
                "Visualize addresses, data bits and acknowledgements.",
                "Visualise les adresses, les bits et les acquittements.",
                "شاهد انتقال العناوين والبيانات وإشارات التأكيد."
            ),
            render: renderI2C,
            question: L(
                "Which I²C line carries the data?",
                "Quelle ligne I²C transporte les données ?",
                "أي خط ينقل البيانات؟"
            ),
            answers: ["SCL", "SDA", "GND"],
            correct: 1,
            explanation: L(
                "SDA carries data. SCL carries the clock.",
                "SDA transporte les données et SCL l'horloge.",
                "ينقل SDA البيانات وينقل SCL إشارة الساعة."
            )
        },
        {
            id: "gpio",
            icon: "▦",
            title: "GPIO & Registers",
            description: L(
                "Manipulate bits and understand registers.",
                "Manipule les bits et comprends les registres.",
                "غيّر البتات وافهم المسجلات."
            ),
            render: renderGPIO,
            question: L(
                "What is the decimal value of 00001000?",
                "Quelle est la valeur décimale de 00001000 ?",
                "ما القيمة العشرية للعدد 00001000؟"
            ),
            answers: ["3", "4", "8"],
            correct: 2,
            explanation: "1 × 2³ = 8."
        },
        {
            id: "adc",
            icon: "⌁",
            title: "ADC",
            description: L(
                "Explore analog-to-digital conversion.",
                "Explore la conversion analogique-numérique.",
                "استكشف التحويل من الإشارة التناظرية إلى الرقمية."
            ),
            render: renderADC,
            question: L(
                "How many possible codes does a 10-bit ADC have?",
                "Combien de codes possibles possède un ADC de 10 bits ?",
                "كم عدد القيم الممكنة لمحول ADC بدقة 10 بت؟"
            ),
            answers: ["256", "1024", "4096"],
            correct: 1,
            explanation: "2¹⁰ = 1024."
        },
        {
            id: "gyro",
            icon: "◎",
            title: "IMU & Gyroscope",
            description: L(
                "Understand rotation, bias and attitude drift.",
                "Comprends la rotation, le biais et la dérive.",
                "افهم الدوران والانحياز وانجراف الاتجاه."
            ),
            render: renderGyro,
            question: L(
                "A stationary gyroscope has a bias of 0.5°/s. What is the drift after 20 seconds?",
                "Un gyroscope immobile possède un biais de 0,5°/s. Quelle est la dérive après 20 secondes ?",
                "جيروسكوب ثابت بانحياز 0.5 درجة/ثانية. ما الانجراف بعد 20 ثانية؟"
            ),
            answers: ["0°", "10°", "40°"],
            correct: 1,
            explanation: "Δθ = 0.5 × 20 = 10°."
        },
        {
            id: "pid",
            icon: "∿",
            title: "PID Controller",
            description: L(
                "Explore feedback control and system response.",
                "Explore l'asservissement et la réponse dynamique.",
                "استكشف التحكم بالتغذية الراجعة واستجابة النظام."
            ),
            render: renderPID,
            question: L(
                "Which PID term accumulates the error over time?",
                "Quel terme du PID accumule l'erreur au cours du temps ?",
                "أي جزء من PID يجمع الخطأ عبر الزمن؟"
            ),
            answers: ["Kp", "Ki", "Kd"],
            correct: 1,
            explanation: L(
                "The integral term accumulates past errors.",
                "Le terme intégral accumule les erreurs passées.",
                "الجزء التكاملي يجمع الأخطاء السابقة."
            )
        }
    ];

    let activeModule = null;

    function metric(label, value, id) {
        return `
            <div class="learning-metric">
                <small>${tr(label)}</small>
                <strong id="${id}">${value}</strong>
            </div>
        `;
    }

    function range(id, label, min, max, step, value, unit = "") {
        return `
            <div class="learning-control">
                <label for="${id}">
                    ${tr(label)}
                    <span class="learning-value" id="${id}-value">
                        ${value}${unit}
                    </span>
                </label>
                <input type="range" id="${id}"
                    min="${min}" max="${max}"
                    step="${step}" value="${value}">
            </div>
        `;
    }

    function svg(content, width = 600, height = 280) {
        return `
            <svg viewBox="0 0 ${width} ${height}"
                xmlns="http://www.w3.org/2000/svg"
                role="img">
                ${content}
            </svg>
        `;
    }

    function graphGrid() {
        let lines = "";

        for (let x = 50; x <= 570; x += 52) {
            lines += `<line x1="${x}" y1="20"
                x2="${x}" y2="230"
                stroke="#243244" stroke-width="0.7"/>`;
        }

        for (let y = 20; y <= 230; y += 35) {
            lines += `<line x1="50" y1="${y}"
                x2="570" y2="${y}"
                stroke="#243244" stroke-width="0.7"/>`;
        }

        return lines + `
            <path d="M50 20 V230 H570"
                fill="none" stroke="#94a3b8"/>
        `;
    }

    const el = id => document.getElementById(id);

    function put(id, value) {
        const element = el(id);

        if (element) element.textContent = value;
    }

    function val(id) {
        return Number(el(id).value);
    }

    function watch(ids, callback) {
        ids.forEach(id => {
            el(id).addEventListener("input", callback);
        });

        callback();
    }

    function theory(text) {
        return `
            <div class="learning-theory">
                <h3>${tr(words.theory)}</h3>
                <p>${tr(text)}</p>
            </div>
        `;
    }

    // =============================================
    // MODULE 01 : PWM
    // =============================================

    function renderPWM(root) {
        root.innerHTML = `
            <div class="learning-layout">
                <div class="learning-screen" id="pwm-graph"></div>
                <div class="learning-controls">
                    <h3>${tr(words.parameters)}</h3>
                    ${range("pwm-duty", L("Duty cycle", "Rapport cyclique", "نسبة التشغيل"), 0, 100, 1, 50, "%")}
                    ${range("pwm-freq", L("Frequency", "Fréquence", "التردد"), 100, 2000, 100, 1000, " Hz")}
                    ${range("pwm-voltage", L("Voltage", "Tension", "الجهد"), 1, 5, 0.1, 3.3, " V")}
                </div>
            </div>

            <div class="learning-metrics">
                ${metric("Vavg", "1.65 V", "pwm-average")}
                ${metric("Period", "1 ms", "pwm-period")}
                ${metric("TON", "0.5 ms", "pwm-on")}
                ${metric("TOFF", "0.5 ms", "pwm-off")}
            </div>

            <div class="learning-formula">
                Vavg = Vhigh × D<br>
                T = 1 / f<br>
                TON = D × T
            </div>

            ${theory(L(
                "PWM switches a signal between HIGH and LOW. Increasing the duty cycle increases its average voltage. A higher frequency produces shorter periods. The LED is a simplified visual model of brightness.",
                "Le PWM commute un signal entre HIGH et LOW. Augmenter le rapport cyclique augmente sa tension moyenne. Une fréquence plus élevée réduit la période. La LED représente un modèle simplifié de luminosité.",
                "تتبدل إشارة PWM بين المستويين HIGH وLOW. زيادة نسبة التشغيل ترفع متوسط الجهد، وزيادة التردد تقلل مدة الدورة. تمثل الإضاءة نموذجاً مبسطاً."
            ))}
        `;

        function update() {
            const duty = val("pwm-duty");
            const freq = val("pwm-freq");
            const voltage = val("pwm-voltage");

            const D = duty / 100;
            const period = 1000 / freq;
            const average = voltage * D;

            put("pwm-duty-value", duty + "%");
            put("pwm-freq-value", freq + " Hz");
            put("pwm-voltage-value", voltage.toFixed(1) + " V");

            put("pwm-average", average.toFixed(2) + " V");
            put("pwm-period", period.toFixed(2) + " ms");
            put("pwm-on", (period * D).toFixed(2) + " ms");
            put("pwm-off", (period * (1 - D)).toFixed(2) + " ms");

            const windowMs = 4;
            const width = 520;
            const cycleWidth = width * period / windowMs;
            const high = 200 - voltage * 30;
            const low = 200;

            let path = "";

            for (let x = 50; x < 570; x += cycleWidth) {
                const end = Math.min(x + cycleWidth, 570);
                const onEnd = Math.min(x + cycleWidth * D, 570);

                if (duty === 0) {
                    path += `M${x} ${low} H${end} `;
                } else if (duty === 100) {
                    path += `M${x} ${high} H${end} `;
                } else {
                    path += `M${x} ${low} V${high}
                        H${onEnd} V${low} H${end} `;
                }
            }

            el("pwm-graph").innerHTML = svg(`
                ${graphGrid()}

                <path d="${path}" fill="none"
                    stroke="#36dfb4" stroke-width="3"/>

                <line x1="50" y1="${200 - average * 30}"
                    x2="570" y2="${200 - average * 30}"
                    stroke="#fbbf24"
                    stroke-dasharray="6 5"/>

                <text x="5" y="${high + 4}"
                    fill="#94a3b8" font-size="12">${voltage} V</text>

                <text x="12" y="204"
                    fill="#94a3b8" font-size="12">0 V</text>

                <text x="50" y="249"
                    fill="#94a3b8" font-size="12">0 ms</text>

                <text x="570" y="249"
                    text-anchor="end"
                    fill="#94a3b8" font-size="12">4 ms</text>

                <circle cx="520" cy="32" r="18"
                    fill="#36dfb4" opacity="${0.05 + D * 0.95}"/>

                <text x="490" y="36" text-anchor="end"
                    fill="#94a3b8" font-size="12">LED</text>
            `);
        }

        watch(["pwm-duty", "pwm-freq", "pwm-voltage"], update);
    }

    // =============================================
    // MODULE 02 : I2C
    // =============================================

    function renderI2C(root) {
        let stage = 0;

        const stages = [
            {
                name: "IDLE",
                text: L(
                    "SDA and SCL are HIGH.",
                    "SDA et SCL sont au niveau HIGH.",
                    "الخطّان SDA وSCL في المستوى المرتفع."
                )
            },
            {
                name: "START",
                text: L(
                    "SDA goes LOW while SCL stays HIGH.",
                    "SDA passe à LOW pendant que SCL reste HIGH.",
                    "ينخفض SDA بينما يبقى SCL مرتفعاً."
                )
            },
            {
                name: "ADDRESS + R/W",
                text: L(
                    "The controller transmits seven address bits and the read/write bit.",
                    "Le contrôleur transmet les sept bits d'adresse et le bit lecture/écriture.",
                    "يرسل المتحكم سبعة بتات للعنوان وبت القراءة أو الكتابة."
                )
            },
            {
                name: "ACK",
                text: L(
                    "The addressed device pulls SDA LOW on the ninth clock if it acknowledges.",
                    "Le périphérique adressé place SDA à LOW au neuvième cycle s'il acquitte.",
                    "يخفض الجهاز SDA في دورة الساعة التاسعة لتأكيد الاستقبال."
                )
            },
            {
                name: "DATA",
                text: L(
                    "Data bits are transferred on SDA and synchronized by SCL.",
                    "Les bits de données sont transmis sur SDA et synchronisés par SCL.",
                    "تُنقل البيانات على SDA بالتزامن مع SCL."
                )
            },
            {
                name: "STOP",
                text: L(
                    "SDA goes HIGH while SCL is HIGH.",
                    "SDA passe à HIGH pendant que SCL est HIGH.",
                    "يرتفع SDA بينما يكون SCL مرتفعاً."
                )
            }
        ];

        root.innerHTML = `
            <div class="learning-layout">
                <div>
                    <div class="learning-screen" id="i2c-graph"></div>
                    <div class="learning-stage" id="i2c-stage"></div>
                    <p id="i2c-description"></p>
                    <button class="learning-button secondary" id="i2c-prev">
                        ${tr(words.previous)}
                    </button>
                    <button class="learning-button" id="i2c-next">
                        ${tr(words.next)}
                    </button>
                    <button class="learning-button secondary" id="i2c-reset">
                        ${tr(words.reset)}
                    </button>
                </div>

                <div class="learning-controls">
                    ${range("i2c-address", L("Address", "Adresse", "العنوان"), 8, 119, 1, 104)}

                    <div class="learning-control">
                        <label for="i2c-rw">R/W</label>
                        <select id="i2c-rw">
                            <option value="0">Write — 0</option>
                            <option value="1">Read — 1</option>
                        </select>
                    </div>
                </div>
            </div>

            <div class="learning-metrics">
                ${metric("7-bit address", "", "i2c-seven")}
                ${metric("Address + R/W", "", "i2c-byte")}
                ${metric("Hexadecimal", "", "i2c-hex")}
            </div>

            ${theory(L(
                "I²C uses two lines: SDA for data and SCL for the clock. The bus uses pull-up resistors and open-drain signaling. This animation assumes an addressed device is present and acknowledges the transfer.",
                "I²C utilise deux lignes : SDA pour les données et SCL pour l'horloge. Le bus utilise des résistances de tirage et des sorties à drain ouvert. Cette animation suppose que le périphérique adressé est présent et acquitte la transmission.",
                "يستخدم I²C خط SDA للبيانات وخط SCL للساعة مع مقاومات رفع. يفترض هذا النموذج وجود الجهاز المستهدف واستجابته."
            ))}
        `;

        function update() {
            const address = val("i2c-address");
            const rw = val("i2c-rw");

            const binary = address.toString(2).padStart(7, "0");
            const byte = binary + rw;
            const hex = "0x" + address.toString(16).toUpperCase();

            put("i2c-address-value", hex);
            put("i2c-seven", binary);
            put("i2c-byte", byte);
            put("i2c-hex", hex);

            put("i2c-stage", `${stage + 1}/6 — ${stages[stage].name}`);
            put("i2c-description", tr(stages[stage].text));

            let payload = "";

            if (stage === 1) payload = "START";
            if (stage === 2) payload = byte;
            if (stage === 3) payload = "ACK = 0";
            if (stage === 4) payload = "10100101";
            if (stage === 5) payload = "STOP";

            let signals;

            if (stage === 0) {
                signals = `
                    <path d="M120 175 H480" stroke="#fbbf24"
                        fill="none" stroke-width="2"/>
                    <path d="M120 225 H480" stroke="#36dfb4"
                        fill="none" stroke-width="2"/>
                `;
            } else if (stage === 1 || stage === 5) {
                signals = `
                    <path d="M120 175 H480" stroke="#fbbf24"
                        fill="none" stroke-width="2"/>
                    <path d="${stage === 1
                        ? "M120 225 H300 V250 H480"
                        : "M120 250 H300 V225 H480"}"
                        stroke="#36dfb4" fill="none" stroke-width="2"/>
                `;
            } else {
                const data = stage === 2
                    ? byte
                    : stage === 3 ? "0" : "10100101";

                const w = 360 / data.length;

                let clock = "";
                let sda = "";

                [...data].forEach((bit, i) => {
                    const x = 120 + i * w;

                    clock += `M${x} 200 h${w * .25}
                        v-25 h${w * .5} v25 h${w * .25} `;

                    const y = bit === "1" ? 225 : 250;

                    sda += i === 0
                        ? `M${x} ${y} H${x + w} `
                        : `V${y} H${x + w} `;
                });

                signals = `
                    <path d="${clock}" stroke="#fbbf24"
                        fill="none" stroke-width="2"/>
                    <path d="${sda}" stroke="#36dfb4"
                        fill="none" stroke-width="2"/>
                `;
            }

            el("i2c-graph").innerHTML = svg(`
                <rect x="10" y="20" width="145" height="100"
                    rx="8" fill="#172233" stroke="#36dfb4"/>

                <rect x="445" y="20" width="145" height="100"
                    rx="8" fill="#172233" stroke="#60a5fa"/>

                <text x="82" y="65" text-anchor="middle"
                    fill="#fff" font-size="20">ESP32</text>

                <text x="82" y="88" text-anchor="middle"
                    fill="#94a3b8" font-size="12">Controller</text>

                <text x="517" y="65" text-anchor="middle"
                    fill="#fff" font-size="18">Device</text>

                <text x="517" y="88" text-anchor="middle"
                    fill="#60a5fa" font-size="14">${hex}</text>

                <path d="M155 40 H445"
                    stroke="#fbbf24" stroke-width="2"/>

                <path d="M155 110 H445"
                    stroke="#36dfb4" stroke-width="2"/>

                <text x="300" y="32" text-anchor="middle"
                    fill="#fbbf24" font-size="12">SCL</text>

                <text x="300" y="128" text-anchor="middle"
                    fill="#36dfb4" font-size="12">SDA</text>

                ${payload ? `
                    <rect x="200" y="56" width="200" height="35"
                        rx="5" fill="#36dfb4"/>

                    <text x="300" y="78" text-anchor="middle"
                        fill="#0c111b" font-size="16"
                        font-family="monospace">${payload}</text>
                ` : ""}

                <text x="30" y="190"
                    fill="#fbbf24" font-size="14">SCL</text>

                <text x="30" y="240"
                    fill="#36dfb4" font-size="14">SDA</text>

                ${signals}
            `);

            el("i2c-prev").disabled = stage === 0;
        }

        el("i2c-next").onclick = () => {
            stage = (stage + 1) % stages.length;
            update();
        };

        el("i2c-prev").onclick = () => {
            stage = Math.max(0, stage - 1);
            update();
        };

        el("i2c-reset").onclick = () => {
            stage = 0;
            update();
        };

        watch(["i2c-address", "i2c-rw"], update);
    }

    // =============================================
    // MODULE 03 : GPIO AND REGISTERS
    // =============================================

    function renderGPIO(root) {
        let register = 0;

        root.innerHTML = `
            <div class="learning-screen">
                <h3>8-bit Register</h3>
                <div class="learning-bits" id="gpio-bits"></div>
                <div id="gpio-graph"></div>
            </div>

            <div class="learning-metrics">
                ${metric("Binary", "00000000", "gpio-bin")}
                ${metric("Decimal", "0", "gpio-dec")}
                ${metric("Hexadecimal", "0x00", "gpio-hex")}
            </div>

            <button class="learning-button" id="gpio-set">SET ALL</button>
            <button class="learning-button secondary" id="gpio-clear">CLEAR ALL</button>
            <button class="learning-button secondary" id="gpio-toggle">TOGGLE ALL</button>

            <div class="learning-formula" id="gpio-formula"></div>

            ${theory(L(
                "Each bit of a register represents a binary state. In this simplified output register, a bit set to 1 represents a HIGH output and a bit set to 0 represents LOW. Click individual bits to change their states.",
                "Chaque bit représente un état binaire. Dans ce registre de sortie simplifié, un bit à 1 représente une sortie HIGH et un bit à 0 une sortie LOW. Clique sur les bits pour modifier leurs états.",
                "يمثل كل بت حالة ثنائية. في مسجل الخرج المبسط، يمثل 1 مستوى HIGH ويمثل 0 مستوى LOW. اضغط على البتات لتغيير حالتها."
            ))}
        `;

        function update() {
            let buttons = "";
            let leds = "";
            let formula = [];

            for (let i = 7; i >= 0; i--) {
                const bit = (register >> i) & 1;

                const x = 50 + (7 - i) * 71;

                buttons += `
                    <button class="learning-bit ${bit ? "active" : ""}"
                        data-bit="${i}" aria-label="Bit ${i}"
                        aria-pressed="${Boolean(bit)}">
                        <small>b${i}</small>${bit}
                    </button>
                `;

                leds += `
                    <circle cx="${x}" cy="35" r="14"
                        fill="${bit ? "#36dfb4" : "#1e293b"}"
                        stroke="#64748b"/>

                    <text x="${x}" y="66" text-anchor="middle"
                        font-size="11" fill="#94a3b8">GPIO${i}</text>
                `;

                if (bit) formula.push(`2^${i}`);
            }

            el("gpio-bits").innerHTML = buttons;

            el("gpio-graph").innerHTML = svg(leds, 600, 85);

            put("gpio-bin", register.toString(2).padStart(8, "0"));
            put("gpio-dec", register);
            put("gpio-hex", "0x" + register.toString(16).padStart(2, "0").toUpperCase());

            put("gpio-formula",
                `${formula.length ? formula.join(" + ") : "0"} = ${register}`
            );

            el("gpio-bits").querySelectorAll("[data-bit]")
                .forEach(button => {
                    button.onclick = () => {
                        register ^= 1 << Number(button.dataset.bit);
                        update();
                    };
                });
        }

        el("gpio-set").onclick = () => {
            register = 255;
            update();
        };

        el("gpio-clear").onclick = () => {
            register = 0;
            update();
        };

        el("gpio-toggle").onclick = () => {
            register ^= 255;
            update();
        };

        update();
    }

    // =============================================
    // MODULE 04 : ADC
    // =============================================

    function renderADC(root) {
        root.innerHTML = `
            <div class="learning-layout">
                <div class="learning-screen" id="adc-graph"></div>

                <div class="learning-controls">
                    ${range("adc-input", "Vin", 0, 3.3, 0.01, 1.65, " V")}
                    ${range("adc-bits", L("Resolution", "Résolution", "الدقة"), 2, 12, 1, 8, " bits")}
                </div>
            </div>

            <div class="learning-metrics">
                ${metric("Digital code", "", "adc-code")}
                ${metric("Levels", "", "adc-levels")}
                ${metric("LSB", "", "adc-step")}
                ${metric("Quantized voltage", "", "adc-voltage")}
            </div>

            <div class="learning-formula">
                L = 2^N<br>
                LSB = Vref / 2^N<br>
                Code = min(L − 1, floor(Vin / LSB))
            </div>

            ${theory(L(
                "An ideal ADC converts a continuous input voltage into a discrete digital code. Increasing the resolution creates more quantization levels. Here Vref is fixed at 3.3 V. Real ADC accuracy also depends on noise, calibration and hardware characteristics.",
                "Un ADC idéal convertit une tension continue en un code numérique discret. Augmenter la résolution augmente le nombre de niveaux de quantification. Vref est fixée ici à 3,3 V. La précision réelle dépend aussi du bruit et de la calibration.",
                "يحول ADC المثالي الجهد التناظري إلى قيمة رقمية. زيادة عدد البتات ترفع عدد مستويات التكميم. الجهد المرجعي هنا 3.3V، وتتأثر الدقة الفعلية بالضوضاء والمعايرة."
            ))}
        `;

        function update() {
            const voltage = val("adc-input");
            const bits = val("adc-bits");
            const levels = 2 ** bits;
            const step = 3.3 / levels;

            const code = Math.min(levels - 1, Math.floor(voltage / step));
            const quantized = code * step;

            put("adc-input-value", voltage.toFixed(2) + " V");
            put("adc-bits-value", bits + " bits");

            put("adc-code", code);
            put("adc-levels", levels);
            put("adc-step", (step * 1000).toFixed(3) + " mV");
            put("adc-voltage", quantized.toFixed(4) + " V");

            let path = "M50 230";

            const shown = Math.min(levels, 64);

            for (let i = 0; i < shown; i++) {
                const x = 50 + (i + 1) * 520 / shown;

                const y = 230 - i / shown * 200;

                path += `V${y} H${x} `;
            }

            const pointX = 50 + voltage / 3.3 * 520;
            const pointY = 230 - code / levels * 200;

            el("adc-graph").innerHTML = svg(`
                ${graphGrid()}

                <path d="M50 230 L570 30"
                    stroke="#94a3b8"
                    stroke-dasharray="5 5" fill="none"/>

                <path d="${path}" stroke="#36dfb4"
                    stroke-width="2" fill="none"/>

                <path d="M${pointX} 230 V${pointY} H50"
                    stroke="#fbbf24"
                    stroke-dasharray="5 4" fill="none"/>

                <circle cx="${pointX}" cy="${pointY}"
                    r="5" fill="#fbbf24"/>

                <text x="310" y="267" text-anchor="middle"
                    font-size="12" fill="#94a3b8">Input voltage (0–3.3 V)</text>

                <text x="60" y="15"
                    font-size="12" fill="#94a3b8">Digital code</text>

                <text x="310" y="15" font-size="11"
                    text-anchor="middle" fill="#94a3b8">
                    ${levels > 64 ? "Staircase visually simplified" : ""}
                </text>
            `);
        }

        watch(["adc-input", "adc-bits"], update);
    }

    // =============================================
    // MODULE 05 : GYROSCOPE
    // =============================================

    function renderGyro(root) {
        root.innerHTML = `
            <div class="learning-layout">
                <div class="learning-screen" id="gyro-graph"></div>

                <div class="learning-controls">
                    ${range("gyro-rate", L("True angular velocity", "Vitesse angulaire réelle", "السرعة الزاوية الحقيقية"), -10, 10, 0.5, 0, " °/s")}

                    ${range("gyro-bias", L("Gyroscope bias", "Biais du gyroscope", "انحياز الجيروسكوب"), -1, 1, 0.05, 0.25, " °/s")}

                    ${range("gyro-time", L("Elapsed time", "Temps écoulé", "الزمن المنقضي"), 0, 120, 1, 60, " s")}

                    <div class="learning-control">
                        <label for="gyro-cal">
                            ${tr(L("Ideal bias correction", "Correction idéale du biais", "تصحيح الانحياز المثالي"))}
                            <input id="gyro-cal" type="checkbox">
                        </label>
                    </div>
                </div>
            </div>

            <div class="learning-metrics">
                ${metric("True angle", "", "gyro-true")}
                ${metric("Estimated angle", "", "gyro-est")}
                ${metric("Angle error", "", "gyro-error")}
            </div>

            <div class="learning-formula">
                ωmeasured = ωtrue + bias<br>
                θ = ω × t<br>
                Δθ = bias × t
            </div>

            ${theory(L(
                "A gyroscope measures angular velocity, not absolute orientation. Integrating its measurements produces an angle estimate. A constant bias creates an error that grows over time. This model uses one axis, constant velocity and perfect bias compensation when enabled.",
                "Un gyroscope mesure la vitesse angulaire et non directement l'orientation absolue. L'intégration des mesures fournit une estimation de l'angle. Un biais constant provoque une erreur croissante. Ce modèle utilise un seul axe et suppose une correction parfaite du biais lorsqu'elle est activée.",
                "يقيس الجيروسكوب السرعة الزاوية وليس الاتجاه المطلق. يؤدي تكامل القياسات إلى تقدير الزاوية. يسبب الانحياز الثابت خطأ متزايداً مع الزمن. يستخدم النموذج محوراً واحداً وتصحيحاً مثالياً للانحياز."
            ))}
        `;

        function satellite(x, angle, color, label) {
            return `
                <circle cx="${x}" cy="120" r="88"
                    fill="none" stroke="#334155"
                    stroke-dasharray="5 4"/>

                <path d="M${x - 100} 120 H${x + 100}
                    M${x} 20 V220"
                    stroke="#243244" fill="none"/>

                <g transform="translate(${x} 120) rotate(${angle})">
                    <rect x="-30" y="-60" width="60" height="120"
                        rx="5" fill="#334155" stroke="#94a3b8"/>

                    ${[-50, -25, 0, 25].map(y => `
                        <rect x="-24" y="${y}" width="22" height="22"
                            fill="#164e80" stroke="#60a5fa"/>
                        <rect x="2" y="${y}" width="22" height="22"
                            fill="#164e80" stroke="#60a5fa"/>
                    `).join("")}

                    <path d="M0 -60 V-87 L-7 -77
                        M0 -87 L7 -77"
                        fill="none" stroke="${color}"
                        stroke-width="3"/>
                </g>

                <text x="${x}" y="242" text-anchor="middle"
                    fill="#94a3b8" font-size="14">${label}</text>

                <text x="${x}" y="264" text-anchor="middle"
                    fill="${color}" font-size="16">${angle.toFixed(1)}°</text>
            `;
        }

        function update() {
            const rate = val("gyro-rate");
            const bias = val("gyro-bias");
            const time = val("gyro-time");
            const calibrated = el("gyro-cal").checked;

            const trueAngle = rate * time;
            const estimated = (rate + (calibrated ? 0 : bias)) * time;
            const error = estimated - trueAngle;

            put("gyro-rate-value", rate.toFixed(1) + " °/s");
            put("gyro-bias-value", bias.toFixed(2) + " °/s");
            put("gyro-time-value", time + " s");

            put("gyro-true", trueAngle.toFixed(2) + "°");
            put("gyro-est", estimated.toFixed(2) + "°");
            put("gyro-error", error.toFixed(2) + "°");

            el("gyro-graph").innerHTML = svg(`
                ${satellite(150, trueAngle, "#36dfb4", "True attitude")}
                ${satellite(450, estimated, "#fbbf24", "Estimated attitude")}
            `, 600, 280);
        }

        watch(["gyro-rate", "gyro-bias", "gyro-time", "gyro-cal"], update);
    }

    // =============================================
    // MODULE 06 : PID CONTROLLER
    // =============================================

    function renderPID(root) {
        root.innerHTML = `
            <div class="learning-layout">
                <div class="learning-screen" id="pid-graph"></div>

                <div class="learning-controls">
                    ${range("pid-kp", "Kp", 0, 8, 0.1, 2)}
                    ${range("pid-ki", "Ki", 0, 4, 0.1, 1)}
                    ${range("pid-kd", "Kd", 0, 4, 0.1, 0.5)}
                </div>
            </div>

            <div class="learning-metrics">
                ${metric("Setpoint", "1.00", "pid-setpoint")}
                ${metric("Final output", "", "pid-final")}
                ${metric("Overshoot", "", "pid-overshoot")}
                ${metric("Final error", "", "pid-error")}
            </div>

            <div class="learning-formula">
                e(t) = r(t) − y(t)<br>
                u(t) = Kp·e + Ki·∫e dt + Kd·de/dt
            </div>

            ${theory(L(
                "Kp reacts to the present error. Ki accumulates past errors. Kd reacts to how quickly the error changes. This example uses a fixed second-order plant and a discrete numerical PID model without actuator saturation. Results are specific to this model.",
                "Kp agit sur l'erreur actuelle, Ki accumule les erreurs et Kd réagit à leur variation. Cet exemple utilise un système du deuxième ordre et un PID numérique sans saturation de l'actionneur. Les résultats dépendent de ce modèle.",
                "يتفاعل Kp مع الخطأ الحالي، ويجمع Ki الأخطاء السابقة، ويتفاعل Kd مع سرعة تغير الخطأ. يستخدم المثال نظاماً من الدرجة الثانية دون تشبع المشغل."
            ))}

            <p class="learning-note">
                Plant: G(s) = 1 / (s² + 1.2s + 1)
            </p>
        `;

        function update() {
            const kp = val("pid-kp");
            const ki = val("pid-ki");
            const kd = val("pid-kd");

            put("pid-kp-value", kp.toFixed(1));
            put("pid-ki-value", ki.toFixed(1));
            put("pid-kd-value", kd.toFixed(1));

            const dt = 0.005;
            const duration = 12;
            const samples = [];

            let y = 0;
            let velocity = 0;
            let integral = 0;
            let peak = 0;

            for (let i = 0; i <= duration / dt; i++) {
                const t = i * dt;
                const error = 1 - y;

                integral += error * dt;

                // Derivative on measurement avoids setpoint kick.
                const u = kp * error + ki * integral - kd * velocity;

                // Plant: y'' + 1.2y' + y = u
                const acceleration = u - 1.2 * velocity - y;

                velocity += acceleration * dt;
                y += velocity * dt;

                peak = Math.max(peak, y);

                if (i % 10 === 0) {
                    samples.push({ t, y });
                }
            }

            const minY = Math.min(0, ...samples.map(p => p.y));
            const maxY = Math.max(1.5, ...samples.map(p => p.y));

            const yPos = value =>
                230 - (value - minY) / (maxY - minY) * 200;

            const points = samples.map(p =>
                `${50 + p.t / duration * 520},${yPos(p.y)}`
            ).join(" ");

            put("pid-final", y.toFixed(3));
            put("pid-overshoot", (Math.max(0, peak - 1) * 100).toFixed(1) + "%");
            put("pid-error", (1 - y).toFixed(3));

            el("pid-graph").innerHTML = svg(`
                ${graphGrid()}

                <path d="M50 ${yPos(1)} H570"
                    stroke="#fbbf24"
                    stroke-dasharray="6 5" fill="none"/>

                <polyline points="${points}" fill="none"
                    stroke="#36dfb4" stroke-width="2.5"/>

                <text x="5" y="${yPos(1) + 4}"
                    fill="#fbbf24" font-size="12">1.0</text>

                <text x="8" y="${yPos(0) + 4}"
                    fill="#94a3b8" font-size="12">0</text>

                <text x="50" y="249"
                    fill="#94a3b8" font-size="12">0 s</text>

                <text x="570" y="249" text-anchor="end"
                    fill="#94a3b8" font-size="12">12 s</text>

                <text x="55" y="15"
                    fill="#36dfb4" font-size="12">System response</text>

                <text x="565" y="15" text-anchor="end"
                    fill="#fbbf24" font-size="12">Setpoint</text>
            `);
        }

        watch(["pid-kp", "pid-ki", "pid-kd"], update);
    }

    // =============================================
    // QUIZ ENGINE
    // =============================================

    function renderQuiz(module) {
        return `
            <div class="learning-quiz">
                <div class="learning-eyebrow">Knowledge Check</div>
                <h3>${tr(words.quiz)}</h3>
                <p>${tr(module.question)}</p>

                ${module.answers.map((answer, index) => `
                    <button class="learning-quiz-option"
                        data-quiz-answer="${index}">
                        ${tr(answer)}
                    </button>
                `).join("")}

                <div class="learning-feedback"
                    id="learning-feedback"
                    aria-live="polite"></div>
            </div>
        `;
    }

    function bindQuiz(module) {
        document.querySelectorAll("#learning [data-quiz-answer]")
            .forEach(button => {
                button.onclick = () => {
                    const answer = Number(button.dataset.quizAnswer);
                    const feedback = el("learning-feedback");
                    const correct = answer === module.correct;

                    feedback.className = "learning-feedback " +
                        (correct ? "correct" : "incorrect");

                    feedback.textContent = correct
                        ? tr(words.correct) + tr(module.explanation)
                        : tr(words.incorrect);
                };
            });
    }

    // =============================================
    // MAIN LEARNING INTERFACE
    // =============================================

    function openModule(id, scroll = true) {
        const module = modules.find(item => item.id === id);

        if (!module) return;

        activeModule = id;

        document.querySelectorAll("#learning .learning-card")
            .forEach(card => {
                card.classList.toggle("active", card.dataset.module === id);
            });

        const workspace = el("learning-workspace");

        workspace.hidden = false;

        workspace.innerHTML = `
            <div class="learning-eyebrow">ROOTCAUSE · Virtual Instrument</div>

            <h2>${module.icon} ${module.title}</h2>

            <p class="learning-description">${tr(module.description)}</p>

            <div id="learning-experiment"></div>

            ${renderQuiz(module)}

            <button class="learning-button secondary"
                id="learning-close">${tr(words.close)}</button>
        `;

        module.render(el("learning-experiment"));

        bindQuiz(module);

        el("learning-close").onclick = () => {
            activeModule = null;
            workspace.hidden = true;

            document.querySelectorAll("#learning .learning-card")
                .forEach(card => card.classList.remove("active"));

            el("learning").scrollIntoView({ behavior: "smooth" });
        };

        if (scroll) {
            workspace.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }

    function renderLearning() {
        const root = el("learning");

        if (!root) return;

        root.innerHTML = `
            <div class="learning-eyebrow">ROOTCAUSE · Learn by experimenting</div>

            <h2>${tr(words.title)}</h2>

            <p class="learning-description">${tr(words.description)}</p>

            <div class="learning-grid">
                ${modules.map((module, index) => `
                    <button class="learning-card"
                        data-module="${module.id}">
                        <span class="learning-card-icon">${module.icon}</span>
                        <span class="learning-eyebrow">
                            EXPERIMENT ${String(index + 1).padStart(2, "0")}
                        </span>
                        <h3>${module.title}</h3>
                        <p>${tr(module.description)}</p>
                        <span class="learning-open">
                            ${tr(words.open)} →
                        </span>
                    </button>
                `).join("")}
            </div>

            <div class="learning-workspace"
                id="learning-workspace" hidden></div>
        `;

        root.querySelectorAll("[data-module]").forEach(button => {
            button.onclick = () => openModule(button.dataset.module);
        });

        if (activeModule) {
            openModule(activeModule, false);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", renderLearning);
    } else {
        renderLearning();
    }

    document.addEventListener("languageChanged", renderLearning);

})();
