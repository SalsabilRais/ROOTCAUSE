
(() => {
    "use strict";

    const el = id => document.getElementById(id);

    const L = (en, fr, ar) => ({ en, fr, ar });

    function tr(value) {
        if (typeof value === "string") return value;

        return value[document.documentElement.lang] ||
            value.en;
    }

    const T = {
        title: L(
            "Electrical Safety Checker",
            "Vérificateur de sécurité électrique",
            "مدقق السلامة الكهربائية"
        ),

        description: L(
            "Identify potential electrical hazards before powering your physical prototype.",
            "Identifie les risques électriques potentiels avant d'alimenter ton prototype physique.",
            "اكتشف المخاطر الكهربائية المحتملة قبل تشغيل النموذج الحقيقي."
        ),

        led: L(
            "LED current verification",
            "Vérification du courant LED",
            "التحقق من تيار الصمام الضوئي"
        ),

        gpio: L(
            "GPIO voltage verification",
            "Vérification de la tension GPIO",
            "التحقق من جهد GPIO"
        ),

        divider: L(
            "Voltage divider calculator",
            "Calculateur de diviseur de tension",
            "حاسبة مقسم الجهد"
        ),

        circuit: L(
            "Circuit wiring inspection",
            "Inspection du câblage",
            "فحص توصيلات الدارة"
        ),

        supply: L(
            "Supply voltage (V)",
            "Tension d'alimentation (V)",
            "جهد التغذية (V)"
        ),

        forward: L(
            "LED forward voltage (V)",
            "Tension directe LED (V)",
            "الجهد الأمامي للصمام (V)"
        ),

        resistance: L(
            "Series resistance (Ω)",
            "Résistance série (Ω)",
            "المقاومة التسلسلية (Ω)"
        ),

        current: L(
            "Maximum allowed current (mA)",
            "Courant maximal autorisé (mA)",
            "التيار الأقصى المسموح (mA)"
        ),

        voltage: L(
            "Applied voltage (V)",
            "Tension appliquée (V)",
            "الجهد المطبق (V)"
        ),

        maximum: L(
            "Maximum allowed input (V)",
            "Tension maximale autorisée (V)",
            "جهد الدخل الأقصى (V)"
        ),

        minimum: L(
            "Minimum allowed input (V)",
            "Tension minimale autorisée (V)",
            "جهد الدخل الأدنى (V)"
        ),

        analyze: L(
            "Analyze circuit",
            "Analyser le circuit",
            "تحليل الدارة"
        ),

        import: L(
            "Import from Simulation Lab",
            "Importer depuis Simulation Lab",
            "استيراد من مختبر المحاكاة"
        ),

        invalid: L(
            "Enter valid numerical values.",
            "Saisis des valeurs numériques valides.",
            "أدخل قيماً رقمية صالحة."
        ),

        warning: L(
            "These simplified checks cannot certify electrical safety. Always verify datasheets, power limits, polarity and wiring before powering a real circuit.",
            "Ces vérifications simplifiées ne certifient pas la sécurité électrique. Vérifie toujours les datasheets, les limites électriques, la polarité et le câblage avant d'alimenter un circuit réel.",
            "هذه الفحوصات المبسطة لا تضمن السلامة الكهربائية. تحقق دائماً من المواصفات والتوصيلات والقطبية قبل التشغيل."
        )
    };

    // ==========================================
    // INTERFACE HELPERS
    // ==========================================

    function numberField(id, label, value) {
        return `
            <div class="safe-field">
                <label for="${id}">${tr(label)}</label>

                <input
                    id="${id}"
                    type="number"
                    step="any"
                    value="${value}"
                >
            </div>
        `;
    }

    function read(id) {
        const element = el(id);

        if (!element || element.value.trim() === "") {
            return NaN;
        }

        return Number(element.value);
    }

    function result(id, message, type = "ok") {
        const output = el(id);

        if (!output) return;

        output.className = "safe-result " + type;
        output.textContent = tr(message);
    }

    function validNumbers(...values) {
        return values.every(Number.isFinite);
    }

    // ==========================================
    // 1. LED CURRENT CALCULATOR
    // ==========================================

    function checkLED() {

        const vs = read("safe-led-vs");
        const vf = read("safe-led-vf");
        const resistance = read("safe-led-r");
        const maxCurrent = read("safe-led-max");

        if (
            !validNumbers(vs, vf, resistance, maxCurrent) ||
            vs < 0 ||
            vf <= 0 ||
            resistance < 0 ||
            maxCurrent <= 0
        ) {
            result("safe-led-result", T.invalid, "warning");
            return;
        }

        if (resistance === 0) {
            result(
                "safe-led-result",
                L(
                    "WARNING: No series resistance specified. Excessive current may damage the LED or output pin.",
                    "ATTENTION : aucune résistance série spécifiée. Un courant excessif peut endommager la LED ou la broche de sortie.",
                    "تحذير: لا توجد مقاومة تسلسلية. قد يؤدي التيار الزائد إلى تلف الصمام أو طرف الخرج."
                ),
                "danger"
            );

            return;
        }

        const voltageDrop = Math.max(0, vs - vf);

        const current = voltageDrop / resistance;

        const currentMA = current * 1000;

        const minimumResistance =
            voltageDrop / (maxCurrent / 1000);

        const resistorPower =
            current * current * resistance;

        let message = [
            `I_LED = ${currentMA.toFixed(2)} mA`,
            `R_min = ${minimumResistance.toFixed(2)} Ω`,
            `P_R = ${(resistorPower * 1000).toFixed(2)} mW`,
            ""
        ];

        let type = "ok";

        if (vs <= vf) {

            type = "warning";

            message.push(tr(L(
                "The simplified model predicts no forward current.",
                "Le modèle simplifié prévoit un courant direct nul.",
                "يتوقع النموذج المبسط عدم مرور تيار أمامي."
            )));

        } else if (currentMA > maxCurrent) {

            type = "danger";

            message.push(tr(L(
                "WARNING: Estimated current exceeds the specified maximum.",
                "ATTENTION : le courant estimé dépasse la limite spécifiée.",
                "تحذير: التيار المقدر يتجاوز الحد المحدد."
            )));

        } else {

            message.push(tr(L(
                "Estimated current is within the entered limit.",
                "Le courant estimé respecte la limite renseignée.",
                "التيار المقدر ضمن الحد المدخل."
            )));
        }

        message.push("", tr(L(
            "Also verify GPIO current capability, LED ratings and resistor power rating.",
            "Vérifie aussi le courant admissible du GPIO, les limites de la LED et la puissance nominale de la résistance.",
            "تحقق أيضاً من تيار GPIO وقدرة المقاومة وحدود الصمام."
        )));

        result(
            "safe-led-result",
            message.join("\n"),
            type
        );
    }

    // ==========================================
    // 2. GPIO VOLTAGE CHECKER
    // ==========================================

    function checkGPIO() {

        const voltage = read("safe-gpio-vin");
        const maximum = read("safe-gpio-max");
        const minimum = read("safe-gpio-min");

        if (
            !validNumbers(voltage, maximum, minimum) ||
            minimum >= maximum
        ) {
            result("safe-gpio-result", T.invalid, "warning");
            return;
        }

        if (voltage > maximum || voltage < minimum) {

            result(
                "safe-gpio-result",
                tr(L(
                    "WARNING: Applied voltage is outside the specified input range.",
                    "ATTENTION : la tension appliquée est hors de la plage d'entrée spécifiée.",
                    "تحذير: الجهد المطبق خارج نطاق الدخل المحدد."
                )) +
                `\n\nVin = ${voltage} V` +
                `\nRange = ${minimum} to ${maximum} V`,
                "danger"
            );

        } else {

            result(
                "safe-gpio-result",
                tr(L(
                    "Voltage is within the entered range. Verify logic thresholds, transients and datasheet limits.",
                    "La tension respecte la plage renseignée. Vérifie les seuils logiques, les transitoires et les limites de la datasheet.",
                    "الجهد ضمن النطاق المدخل. تحقق من العتبات المنطقية والمواصفات."
                )),
                "ok"
            );
        }
    }

    // ==========================================
    // 3. VOLTAGE DIVIDER CALCULATOR
    // ==========================================

    function checkDivider() {

        const vin = read("safe-div-vin");
        const r1 = read("safe-div-r1");
        const r2 = read("safe-div-r2");
        const maxVoltage = read("safe-div-max");

       
if (
    !validNumbers(vin, r1, r2, maxVoltage) ||
    vin < 0 ||
    r1 <= 0 ||
    r2 <= 0 ||
    maxVoltage <= 0
) {
    el("safe-svg-vin").textContent = "—";
    el("safe-svg-r1").textContent = "—";
    el("safe-svg-r2").textContent = "—";
    el("safe-svg-vout").textContent = "— V";

    result("safe-div-result", T.invalid, "warning");
    return;
}

const vout = vin * r2 / (r1 + r2);

el("safe-svg-vin").textContent = `${vin} V`;

el("safe-svg-r1").textContent =
    r1 >= 1000 ? `${r1 / 1000} kΩ` : `${r1} Ω`;

el("safe-svg-r2").textContent =
    r2 >= 1000 ? `${r2 / 1000} kΩ` : `${r2} Ω`;

el("safe-svg-vout").textContent =
    `${vout.toFixed(3)} V`;

el("safe-svg-vout").style.color =
    vout > maxVoltage ? "#f87171" : "#36dfb4";


        const current = vin / (r1 + r2);

        const p1 = current * current * r1;
        const p2 = current * current * r2;

        let message = [
            `Vout = ${vout.toFixed(3)} V`,
            `I = ${(current * 1000).toFixed(3)} mA`,
            `P_R1 = ${(p1 * 1000).toFixed(3)} mW`,
            `P_R2 = ${(p2 * 1000).toFixed(3)} mW`,
            ""
        ];

        const excessive = vout > maxVoltage;

        message.push(tr(excessive ? L(
            "WARNING: Output exceeds the entered voltage limit.",
            "ATTENTION : la sortie dépasse la tension maximale renseignée.",
            "تحذير: جهد الخرج يتجاوز الحد المدخل."
        ) : L(
            "Calculated output is within the entered upper limit.",
            "La tension calculée respecte la limite supérieure renseignée.",
            "جهد الخرج المحسوب ضمن الحد المدخل."
        )));

        message.push("", tr(L(
            "Ideal unloaded divider calculation. Check load impedance, resistor tolerance and input signal characteristics. Do not use a divider as a general-purpose power supply.",
            "Calcul idéal à vide. Vérifie l'impédance de charge, la tolérance des résistances et les caractéristiques du signal. Un diviseur ne remplace pas une alimentation.",
            "حساب مثالي دون حمل. تحقق من ممانعة الحمل وتفاوت المقاومات. لا تستخدم مقسم الجهد كمصدر تغذية عام."
        )));

        result(
            "safe-div-result",
            message.join("\n"),
            excessive ? "danger" : "ok"
        );
    }

    // ==========================================
    // 4. WOKWI CIRCUIT INSPECTION
    // ==========================================

    function analyzeCircuit() {

        let diagram;

        try {
            diagram = JSON.parse(
                el("safe-diagram").value
            );

        } catch {

            result(
                "safe-circuit-result",
                "ERROR: Invalid diagram.json.",
                "danger"
            );

            return;
        }

        if (
            !diagram ||
            !Array.isArray(diagram.parts) ||
            !Array.isArray(diagram.connections)
        ) {

            result(
                "safe-circuit-result",
                "ERROR: Missing parts or connections.",
                "danger"
            );

            return;
        }

        const parts = new Map();

        const alerts = [];

        const parent = new Map();

        // Union-Find: group directly connected pins
        // into electrical nets.

        function find(pin) {

            if (!parent.has(pin)) {
                parent.set(pin, pin);
            }

            let root = pin;

            while (parent.get(root) !== root) {
                root = parent.get(root);
            }

            while (parent.get(pin) !== pin) {
                const next = parent.get(pin);
                parent.set(pin, root);
                pin = next;
            }

            return root;
        }

        function union(a, b) {
            const rootA = find(a);
            const rootB = find(b);

            if (rootA !== rootB) {
                parent.set(rootA, rootB);
            }
        }

        function partId(endpoint) {
            return endpoint.split(":")[0];
        }

        function pinName(endpoint) {
            return endpoint
                .split(":")
                .slice(1)
                .join(":")
                .toUpperCase();
        }

        function isMCU(part) {

            return part && /esp32|arduino|pi-pico|stm32|nucleo|attiny/i
                .test(part.type);
        }

        function isGround(endpoint) {

            return /^GND(?:\.\d+)?$/
                .test(pinName(endpoint));
        }

        function isPower(endpoint) {

            return /^(?:5V|3V3|3\.3V|VCC|VDD|VBUS)(?:\.\d+)?$/
                .test(pinName(endpoint));
        }

        function isGPIO(endpoint) {

            const part = parts.get(partId(endpoint));

            return isMCU(part) &&
                /^(?:GPIO|D|A|GP)?\d+(?:\.\d+)?$/
                    .test(pinName(endpoint));
        }

        for (const part of diagram.parts) {

            if (
                !part ||
                typeof part.id !== "string" ||
                typeof part.type !== "string" ||
                parts.has(part.id)
            ) {
                result(
                    "safe-circuit-result",
                    "ERROR: Invalid or duplicate component ID.",
                    "danger"
                );

                return;
            }

            parts.set(part.id, part);
        }

        // Connect pins joined by explicit wires.

        for (const connection of diagram.connections) {

            if (
                !Array.isArray(connection) ||
                connection.length < 2 ||
                typeof connection[0] !== "string" ||
                typeof connection[1] !== "string" ||
                !connection[0].includes(":") ||
                !connection[1].includes(":")
            ) {
                result(
                    "safe-circuit-result",
                    "ERROR: Invalid connection.",
                    "danger"
                );

                return;
            }

            const a = connection[0];
            const b = connection[1];

            const unknown = [a, b].some(pin =>
                !parts.has(partId(pin)) &&
                !partId(pin).startsWith("$")
            );

            if (unknown) {

                result(
                    "safe-circuit-result",
                    "ERROR: Connection references an unknown component.",
                    "danger"
                );

                return;
            }

            union(a, b);
        }

        // Group explicit connections into nets.

        const nets = new Map();

        for (const endpoint of parent.keys()) {

            const root = find(endpoint);

            if (!nets.has(root)) {
                nets.set(root, []);
            }

            nets.get(root).push(endpoint);
        }

        // RULE 1: Potential power-to-ground short.

        for (const endpoints of nets.values()) {

            const grounds = endpoints.filter(isGround);
            const powers = endpoints.filter(isPower);

            if (grounds.length && powers.length) {

                alerts.push(
                    "⚠ POTENTIAL SHORT CIRCUIT\n" +
                    `${powers.join(", ")} ↔ ` +
                    `${grounds.join(", ")}`
                );
            }
        }

        // RULE 2: LED directly connected between
        // a recognized GPIO/power pin and ground,
        // without an intervening series component.

        for (const part of parts.values()) {

            if (part.type !== "wokwi-led") {
                continue;
            }

            const anode = part.id + ":A";
            const cathode = part.id + ":C";

            const aNet = parent.has(anode)
                ? nets.get(find(anode)) || []
                : [];

            const cNet = parent.has(cathode)
                ? nets.get(find(cathode)) || []
                : [];

            const directSource = aNet.some(pin =>
                isPower(pin) || isGPIO(pin)
            );

            const directGround = cNet.some(isGround);

            if (directSource && directGround) {

                alerts.push(
                    "⚠ POSSIBLE MISSING SERIES RESISTOR\n" +
                    `LED: ${part.id}\n` +
                    "LED appears directly connected " +
                    "between a source and ground."
                );
            }

            // Active-low LED configuration.

            if (
                aNet.some(isPower) &&
                cNet.some(isGPIO)
            ) {

                alerts.push(
                    "⚠ POSSIBLE MISSING SERIES RESISTOR\n" +
                    `LED: ${part.id}\n` +
                    "LED appears directly connected " +
                    "between a power pin and GPIO."
                );
            }

            if (!aNet.length || !cNet.length) {

                alerts.push(
                    "⚠ POSSIBLE INCOMPLETE LED WIRING\n" +
                    `LED: ${part.id}`
                );
            }
        }

        // RULE 3: Recognized 5V rail connected
        // directly to an ESP32 or Pico GPIO.

        for (const endpoints of nets.values()) {

            const fiveVolt = endpoints.filter(pin =>
                /^(5V|VBUS)(?:\.\d+)?$/
                    .test(pinName(pin))
            );

            const lowVoltageGPIO = endpoints.filter(pin => {

                const part = parts.get(partId(pin));

                return part &&
                    /esp32|pi-pico/i.test(part.type) &&
                    isGPIO(pin);
            });

            if (fiveVolt.length && lowVoltageGPIO.length) {

                alerts.push(
                    "⚠ POTENTIAL GPIO OVERVOLTAGE\n" +
                    `${fiveVolt.join(", ")} ↔ ` +
                    `${lowVoltageGPIO.join(", ")}\n` +
                    "Verify the exact GPIO voltage rating."
                );
            }
        }

        const output = [
            `Components: ${diagram.parts.length}`,
            `Connections: ${diagram.connections.length}`,
            `Explicit wire networks: ${nets.size}`,
            ""
        ];

        if (alerts.length) {

            output.push(
                `${alerts.length} potential issue(s):`,
                "",
                ...alerts.map(alert => alert + "\n")
            );

        } else {

            output.push(tr(L(
                "No issue detected by the implemented rules. This does NOT mean that the circuit is electrically safe.",
                "Aucune anomalie détectée par les règles implémentées. Cela ne signifie PAS que le circuit est électriquement sûr.",
                "لم يتم اكتشاف مشكلة بالقواعد المطبقة. هذا لا يعني أن الدارة آمنة كهربائياً."
            )));
        }

        output.push("", tr(L(
            "LIMITATIONS: Breadboard internal connections, component internals, dynamic GPIO states, current consumption and all pin types are not modeled.",
            "LIMITES : les connexions internes des breadboards, les composants internes, les états dynamiques des GPIO, la consommation de courant et tous les types de broches ne sont pas modélisés.",
            "القيود: لا يتم نمذجة التوصيلات الداخلية للوحة التجارب أو الحالات الديناميكية أو استهلاك التيار."
        )));

        result(
            "safe-circuit-result",
            output.join("\n"),
            alerts.length ? "danger" : "warning"
        );
    }

    // ==========================================
    // IMPORT FROM SIMULATION LAB
    // ==========================================

    function importCircuit() {

        const source = el("sim-diagram");

        if (!source || !source.value.trim()) {

            result(
                "safe-circuit-result",
                L(
                    "No circuit found. Paste diagram.json into Simulation Lab first.",
                    "Aucun circuit trouvé. Colle d'abord diagram.json dans Simulation Lab.",
                    "لم يتم العثور على دارة. الصق المخطط في مختبر المحاكاة أولاً."
                ),
                "warning"
            );

            return;
        }

        el("safe-diagram").value = source.value;

        analyzeCircuit();
    }

    // ==========================================
    // MAIN INTERFACE
    // ==========================================

    const savedFields = {};

    function render() {

        const root = el("safety");

        if (!root) return;

        // Preserve data during language changes.

        root.querySelectorAll("input, textarea")
            .forEach(element => {
                savedFields[element.id] = element.value;
            });

        root.innerHTML = `

            <p class="safe-eyebrow">
                ROOTCAUSE · SAFETY FIRST
            </p>

            <h2>${tr(T.title)}</h2>

            <p class="safe-description">
                ${tr(T.description)}
            </p>

            <div class="safe-warning">
                ⚠ ${tr(T.warning)}
            </div>

            <div class="safe-grid">

                <article class="safe-panel">

                    <p class="safe-eyebrow">
                        CHECK 01 · CURRENT
                    </p>

                    <h3>${tr(T.led)}</h3>

                    <div class="safe-equation">
                        I = (Vs - Vf) / R
                    </div>

                    <div class="safe-fields">

                        ${numberField(
                            "safe-led-vs",
                            T.supply,
                            5
                        )}

                        ${numberField(
                            "safe-led-vf",
                            T.forward,
                            2
                        )}

                        ${numberField(
                            "safe-led-r",
                            T.resistance,
                            220
                        )}

                        ${numberField(
                            "safe-led-max",
                            T.current,
                            20
                        )}

                    </div>

                    <div id="safe-led-result"
                        class="safe-result"
                        aria-live="polite"></div>

                </article>

                <article class="safe-panel">

                    <p class="safe-eyebrow">
                        CHECK 02 · VOLTAGE
                    </p>

                    <h3>${tr(T.gpio)}</h3>

                    <div class="safe-equation">
                        Vmin ≤ Vin ≤ Vmax
                    </div>

                    <div class="safe-fields">

                        ${numberField(
                            "safe-gpio-vin",
                            T.voltage,
                            5
                        )}

                        ${numberField(
                            "safe-gpio-max",
                            T.maximum,
                            3.3
                        )}

                        ${numberField(
                            "safe-gpio-min",
                            T.minimum,
                            0
                        )}

                    </div>

                    <div id="safe-gpio-result"
                        class="safe-result"
                        aria-live="polite"></div>

                </article>

                <article class="safe-panel">

                    <p class="safe-eyebrow">
                        CHECK 03 · VOLTAGE DIVIDER
                    </p>

                    <h3>${tr(T.divider)}</h3>


<div class="safe-circuit-visual">

    <svg viewBox="0 0 260 240"
         xmlns="http://www.w3.org/2000/svg">

        <g stroke="#94a3b8"
           stroke-width="2.5"
           fill="none">

            <path d="M100 30 V55"/>

            <rect x="85" y="55"
                  width="30" height="50"
                  stroke="#36dfb4"/>

            <path d="M100 105 V135"/>
            <path d="M100 120 H185"/>

            <rect x="85" y="135"
                  width="30" height="50"
                  stroke="#36dfb4"/>

            <path d="M100 185 V210"/>

            <path d="M80 210 H120"/>
            <path d="M87 218 H113"/>
            <path d="M94 226 H106"/>

        </g>

        <circle cx="100" cy="120"
                r="5" fill="#36dfb4"/>

        <g fill="#e2e8f0" font-size="13">

            <text id="safe-svg-vin"
                  x="100" y="20"
                  text-anchor="middle">5 V</text>

            <text id="safe-svg-r1"
                  x="125" y="85">1 kΩ</text>

            <text id="safe-svg-r2"
                  x="125" y="165">1.8 kΩ</text>

            <text x="165" y="110">Vout</text>

        </g>

    </svg>

    <div id="safe-svg-vout">
        3.214 V
    </div>

</div>

<div class="safe-equation">
    Vout = Vin × R2 / (R1 + R2)
</div>


                    <div class="safe-fields">

                        ${numberField(
                            "safe-div-vin",
                            T.supply,
                            5
                        )}

                        ${numberField(
                            "safe-div-r1",
                            "R1 (Ω)",
                            1000
                        )}

                        ${numberField(
                            "safe-div-r2",
                            "R2 (Ω)",
                            1800
                        )}

                        ${numberField(
                            "safe-div-max",
                            T.maximum,
                            3.3
                        )}

                    </div>

                    <div id="safe-div-result"
                        class="safe-result"
                        aria-live="polite"></div>

                </article>

                <article class="safe-panel">

                    <p class="safe-eyebrow">
                        CHECK 04 · CIRCUIT
                    </p>

                    <h3>${tr(T.circuit)}</h3>

                    <div class="safe-field">

                        <label for="safe-diagram">
                            Wokwi diagram.json
                        </label>

                        <textarea
                            id="safe-diagram"
                            rows="10"
                            spellcheck="false"
                            placeholder="Paste diagram.json here..."
                        ></textarea>

                    </div>

                    <div class="safe-actions">

                        <button type="button"
                            class="safe-button secondary"
                            id="safe-import">

                            ${tr(T.import)}

                        </button>

                        <button type="button"
                            class="safe-button"
                            id="safe-analyze">

                            ${tr(T.analyze)}

                        </button>

                    </div>

                    <div id="safe-circuit-result"
                        class="safe-result"
                        aria-live="polite">

                        Ready for inspection.

                    </div>

                </article>

            </div>

            <p class="safe-note">
                ${tr(T.warning)}
            </p>
        `;

        Object.entries(savedFields)
            .forEach(([id, value]) => {

                if (el(id)) {
                    el(id).value = value;
                }
            });

        root.querySelectorAll("input")
            .forEach(input => {

                input.addEventListener("input", () => {

                    checkLED();
                    checkGPIO();
                    checkDivider();

                });

            });

        el("safe-analyze").onclick = analyzeCircuit;

        el("safe-import").onclick = importCircuit;

        el("safe-diagram").addEventListener("input", () => {
            result(
                "safe-circuit-result",
                "Diagram changed. Run the inspection again.",
                "warning"
            );
        });

        checkLED();
        checkGPIO();
        checkDivider();

        if (el("safe-diagram").value.trim()) {
            analyzeCircuit();
        }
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
