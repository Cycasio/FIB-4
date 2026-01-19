// FIB-4 Calculator JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const calculateBtn = document.getElementById('calculateBtn');
    const resetBtn = document.getElementById('resetBtn');
    const resultSection = document.getElementById('resultSection');

    // Input fields
    const ageInput = document.getElementById('age');
    const astInput = document.getElementById('ast');
    const altInput = document.getElementById('alt');
    const plateletInput = document.getElementById('platelet');

    // Result displays
    const fib4Value = document.getElementById('fib4Value');
    const riskLevel = document.getElementById('riskLevel');
    const riskDescription = document.getElementById('riskDescription');
    const cutoffInfo = document.getElementById('cutoffInfo');
    const clinicalRec = document.getElementById('clinicalRec');

    // Tab functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    // Calculate FIB-4
    calculateBtn.addEventListener('click', calculateFIB4);

    // Reset form
    resetBtn.addEventListener('click', resetForm);

    // Tab switching
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            switchTab(tabName);
        });
    });

    function calculateFIB4() {
        // Get input values
        const age = parseFloat(ageInput.value);
        const ast = parseFloat(astInput.value);
        const alt = parseFloat(altInput.value);
        const platelet = parseFloat(plateletInput.value);

        // Validate inputs
        if (!age || !ast || !alt || !platelet) {
            alert('請填寫所有欄位 | Please fill in all fields');
            return;
        }

        if (age < 1 || age > 120) {
            alert('請輸入有效年齡 (1-120歲) | Please enter a valid age (1-120 years)');
            return;
        }

        if (ast < 1 || alt < 1 || platelet < 1) {
            alert('請輸入有效數值 | Please enter valid values');
            return;
        }

        // Calculate FIB-4
        // Formula: (Age × AST) / (Platelet × √ALT)
        const fib4 = (age * ast) / (platelet * Math.sqrt(alt));

        // Display result
        fib4Value.textContent = fib4.toFixed(2);
        resultSection.classList.remove('hidden');

        // Determine risk level and cutoff points based on age
        let cutoffs, risk, description, recommendation;

        if (age < 35) {
            cutoffs = {
                low: 1.3,
                high: 2.0
            };
            if (fib4 < 1.3) {
                risk = 'Low Risk | 低風險';
                riskLevel.className = 'risk-level low';
                description = 'Advanced fibrosis unlikely<br>不太可能有進展性纖維化';
                recommendation = `
                    <strong>Recommendation | 建議:</strong><br>
                    • Continue routine monitoring | 繼續常規監測<br>
                    • Lifestyle modifications as appropriate | 適當的生活方式調整<br>
                    • Repeat assessment in 2-3 years | 2-3年後重新評估
                `;
            } else if (fib4 >= 1.3 && fib4 <= 2.0) {
                risk = 'Intermediate Risk | 中度風險';
                riskLevel.className = 'risk-level intermediate';
                description = 'Cannot exclude advanced fibrosis<br>無法排除進展性纖維化';
                recommendation = `
                    <strong>Recommendation | 建議:</strong><br>
                    • Consider FibroScan (LSM) for further assessment | 考慮進行FibroScan (LSM)進一步評估<br>
                    • Target: LSM <8 kPa (low risk), >12 kPa (cirrhosis) | 目標值: LSM <8 kPa (低風險), >12 kPa (肝硬化)<br>
                    • Annual follow-up | 每年追蹤<br>
                    • ⚠️ Note: FIB-4 may underestimate fibrosis in age <35 | 注意: FIB-4在35歲以下可能低估纖維化程度
                `;
            } else {
                risk = 'High Risk | 高風險';
                riskLevel.className = 'risk-level high';
                description = 'Advanced fibrosis likely<br>很可能有進展性纖維化';
                recommendation = `
                    <strong>Recommendation | 建議:</strong><br>
                    • Refer to hepatologist | 轉介肝病專科醫師<br>
                    • Perform FibroScan (LSM) or MRI/MRE | 進行FibroScan (LSM)或MRI/MRE<br>
                    • Screen for varices if cirrhosis confirmed | 若確認肝硬化，需篩檢食道靜脈瘤<br>
                    • HCC surveillance if appropriate | 適當情況下進行肝癌監測<br>
                    • ⚠️ Note: FIB-4 may underestimate fibrosis in age <35 | 注意: FIB-4在35歲以下可能低估纖維化程度
                `;
            }
        } else if (age >= 35 && age <= 65) {
            cutoffs = {
                low: 1.45,
                high: 3.25
            };
            if (fib4 < 1.45) {
                risk = 'Low Risk | 低風險';
                riskLevel.className = 'risk-level low';
                description = 'Advanced fibrosis unlikely (NPV ~90%)<br>不太可能有進展性纖維化（陰性預測值~90%）';
                recommendation = `
                    <strong>Recommendation | 建議:</strong><br>
                    • Continue routine monitoring | 繼續常規監測<br>
                    • Address underlying liver disease | 處理潛在肝病病因<br>
                    • Repeat assessment in 2-3 years | 2-3年後重新評估
                `;
            } else if (fib4 >= 1.45 && fib4 <= 3.25) {
                risk = 'Intermediate Risk | 中度風險';
                riskLevel.className = 'risk-level intermediate';
                description = 'Indeterminate for advanced fibrosis<br>進展性纖維化狀態不確定';
                recommendation = `
                    <strong>Recommendation | 建議:</strong><br>
                    • Perform FibroScan (LSM) | 進行FibroScan (LSM)<br>
                    • LSM <8 kPa: low risk | LSM <8 kPa: 低風險<br>
                    • LSM 8-12 kPa: moderate fibrosis, annual monitoring | LSM 8-12 kPa: 中度纖維化，每年監測<br>
                    • LSM >12 kPa: likely cirrhosis, refer to specialist | LSM >12 kPa: 可能肝硬化，轉介專科<br>
                    • If LSM unavailable or indeterminate, consider MRI/MRE | 若無法做LSM或結果不確定，考慮MRI/MRE
                `;
            } else {
                risk = 'High Risk | 高風險';
                riskLevel.className = 'risk-level high';
                description = 'Advanced fibrosis/cirrhosis likely (PPV ~65%)<br>很可能有進展性纖維化/肝硬化（陽性預測值~65%）';
                recommendation = `
                    <strong>Recommendation | 建議:</strong><br>
                    • Refer to hepatologist urgently | 儘速轉介肝病專科醫師<br>
                    • Perform imaging (FibroScan/MRI/MRE) to confirm cirrhosis | 進行影像學檢查（FibroScan/MRI/MRE）確認肝硬化<br>
                    • Upper endoscopy for variceal screening | 上消化道內視鏡篩檢食道靜脈瘤<br>
                    • Start HCC surveillance (ultrasound ± AFP every 6 months) | 開始肝癌監測（超音波±AFP每6個月）<br>
                    • Evaluate for antiviral therapy if HBV/HCV | 若為B/C肝，評估抗病毒治療
                `;
            }
        } else { // age > 65
            cutoffs = {
                low: 2.0,
                high: 3.25
            };
            if (fib4 < 2.0) {
                risk = 'Low Risk | 低風險';
                riskLevel.className = 'risk-level low';
                description = 'Advanced fibrosis unlikely<br>不太可能有進展性纖維化';
                recommendation = `
                    <strong>Recommendation | 建議:</strong><br>
                    • Continue routine monitoring | 繼續常規監測<br>
                    • Manage comorbidities | 管理共病症<br>
                    • Repeat assessment in 2-3 years | 2-3年後重新評估<br>
                    • ⚠️ Note: FIB-4 may overestimate fibrosis in age >65 | 注意: FIB-4在65歲以上可能高估纖維化程度
                `;
            } else if (fib4 >= 2.0 && fib4 <= 3.25) {
                risk = 'Intermediate Risk | 中度風險';
                riskLevel.className = 'risk-level intermediate';
                description = 'Cannot exclude advanced fibrosis<br>無法排除進展性纖維化';
                recommendation = `
                    <strong>Recommendation | 建議:</strong><br>
                    • Perform FibroScan (LSM) for further evaluation | 進行FibroScan (LSM)進一步評估<br>
                    • Target: LSM <8 kPa (low risk), >12 kPa (cirrhosis) | 目標值: LSM <8 kPa (低風險), >12 kPa (肝硬化)<br>
                    • Annual follow-up recommended | 建議每年追蹤<br>
                    • ⚠️ Note: FIB-4 may overestimate fibrosis in age >65 | 注意: FIB-4在65歲以上可能高估纖維化程度
                `;
            } else {
                risk = 'High Risk | 高風險';
                riskLevel.className = 'risk-level high';
                description = 'Advanced fibrosis/cirrhosis likely<br>很可能有進展性纖維化/肝硬化';
                recommendation = `
                    <strong>Recommendation | 建議:</strong><br>
                    • Refer to hepatologist | 轉介肝病專科醫師<br>
                    • Confirm with FibroScan or MRI/MRE | 以FibroScan或MRI/MRE確認<br>
                    • Screen for varices and HCC | 篩檢食道靜脈瘤與肝癌<br>
                    • Comprehensive geriatric assessment | 全面性老年評估<br>
                    • ⚠️ Note: FIB-4 may overestimate fibrosis in age >65 | 注意: FIB-4在65歲以上可能高估纖維化程度
                `;
            }
        }

        // Display cutoff points
        cutoffInfo.innerHTML = `
            <div class="cutoff-display">
                <p><strong>Age Group | 年齡組別:</strong> ${getAgeGroup(age)}</p>
                <p><strong>Low Risk Threshold | 低風險切點:</strong> <span class="cutoff-value low">&lt; ${cutoffs.low}</span></p>
                <p><strong>High Risk Threshold | 高風險切點:</strong> <span class="cutoff-value high">&gt; ${cutoffs.high}</span></p>
                <p><strong>Intermediate Zone | 中間區域:</strong> <span class="cutoff-value intermediate">${cutoffs.low} - ${cutoffs.high}</span></p>
            </div>
        `;

        riskLevel.innerHTML = risk;
        riskDescription.innerHTML = description;
        clinicalRec.innerHTML = recommendation;

        // Scroll to results
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function getAgeGroup(age) {
        if (age < 35) {
            return '&lt;35 years | &lt;35歲';
        } else if (age >= 35 && age <= 65) {
            return '35-65 years | 35-65歲';
        } else {
            return '&gt;65 years | &gt;65歲';
        }
    }

    function resetForm() {
        ageInput.value = '';
        astInput.value = '';
        altInput.value = '';
        plateletInput.value = '';
        resultSection.classList.add('hidden');
    }

    function switchTab(tabName) {
        // Remove active class from all buttons and panels
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanels.forEach(panel => panel.classList.remove('active'));

        // Add active class to selected button and panel
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(tabName).classList.add('active');

        // Load flowchart if not already loaded
        loadFlowchart(tabName);
    }

    function loadFlowchart(chartType) {
        const container = document.getElementById(chartType + 'Flowchart');

        // Check if already loaded
        if (container.hasChildNodes()) {
            return;
        }

        // Load appropriate flowchart
        switch(chartType) {
            case 'screening':
                container.innerHTML = getScreeningFlowchart();
                break;
            case 'hbv':
                container.innerHTML = getHBVFlowchart();
                break;
            case 'hcv':
                container.innerHTML = getHCVFlowchart();
                break;
            case 'masld':
                container.innerHTML = getMASLDFlowchart();
                break;
            case 'ald':
                container.innerHTML = getALDFlowchart();
                break;
        }
    }

    // Initialize - load first flowchart
    loadFlowchart('screening');
});

// Flowchart SVG generators will be defined in separate functions
