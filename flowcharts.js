// SVG Flowchart Generators

function getScreeningFlowchart() {
    return `
        <svg viewBox="0 0 900 1400" xmlns="http://www.w3.org/2000/svg">
            <!-- Arrow marker definition -->
            <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#004080" />
                </marker>
            </defs>

            <!-- Start: Screening Eligibility -->
            <rect x="250" y="20" width="400" height="80" rx="10" class="flowchart-box start"/>
            <text x="450" y="50" class="flowchart-text start">台灣成人預防保健BC肝篩檢</text>
            <text x="450" y="75" class="flowchart-text start">Taiwan Adult Preventive Care HBV/HCV Screening</text>

            <!-- Arrow -->
            <line x1="450" y1="100" x2="450" y2="130" class="flowchart-arrow"/>

            <!-- Eligibility Criteria -->
            <rect x="200" y="130" width="500" height="100" rx="10" class="flowchart-box action"/>
            <text x="450" y="155" class="flowchart-text" font-weight="600">篩檢對象 Screening Criteria:</text>
            <text x="450" y="180" class="flowchart-text small">• 45-79歲民眾（終身一次）Age 45-79 (once in lifetime)</text>
            <text x="450" y="200" class="flowchart-text small">• 40-79歲原住民 Indigenous 40-79</text>
            <text x="450" y="220" class="flowchart-text small">• HBsAg + Anti-HCV 檢測</text>

            <!-- Arrow -->
            <line x1="450" y1="230" x2="450" y2="260" class="flowchart-arrow"/>

            <!-- Decision: Screening Results -->
            <rect x="300" y="260" width="300" height="60" rx="10" class="flowchart-box decision"/>
            <text x="450" y="285" class="flowchart-text" font-weight="600">篩檢結果</text>
            <text x="450" y="305" class="flowchart-text">Screening Results</text>

            <!-- Branch: HBsAg Positive -->
            <line x1="300" y1="290" x2="150" y2="290" class="flowchart-arrow"/>
            <line x1="150" y1="290" x2="150" y2="360" class="flowchart-arrow"/>
            <text x="180" y="285" class="flowchart-label">HBsAg+</text>

            <rect x="50" y="360" width="200" height="80" rx="10" class="flowchart-box end-high"/>
            <text x="150" y="385" class="flowchart-text" font-weight="600">B型肝炎陽性</text>
            <text x="150" y="405" class="flowchart-text small">HBV Positive</text>
            <text x="150" y="425" class="flowchart-text small">→ 轉B肝追蹤流程</text>

            <!-- Branch: Anti-HCV Positive -->
            <line x1="600" y1="290" x2="750" y2="290" class="flowchart-arrow"/>
            <line x1="750" y1="290" x2="750" y2="360" class="flowchart-arrow"/>
            <text x="670" y="285" class="flowchart-label">Anti-HCV+</text>

            <rect x="650" y="360" width="200" height="80" rx="10" class="flowchart-box end-high"/>
            <text x="750" y="385" class="flowchart-text" font-weight="600">C型肝炎抗體陽性</text>
            <text x="750" y="405" class="flowchart-text small">Anti-HCV Positive</text>
            <text x="750" y="425" class="flowchart-text small">→ 轉C肝追蹤流程</text>

            <!-- Both Negative -->
            <line x1="450" y1="320" x2="450" y2="480" class="flowchart-arrow"/>
            <text x="480" y="350" class="flowchart-label">Both Negative</text>

            <rect x="300" y="480" width="300" height="80" rx="10" class="flowchart-box end-low"/>
            <text x="450" y="505" class="flowchart-text" font-weight="600">雙陰性 Both Negative</text>
            <text x="450" y="525" class="flowchart-text small">定期健康檢查</text>
            <text x="450" y="545" class="flowchart-text small">Regular health check-ups</text>

            <!-- HBV Follow-up Details -->
            <rect x="50" y="480" width="200" height="180" rx="10" class="flowchart-box action"/>
            <text x="150" y="500" class="flowchart-text" font-weight="600">B肝確診檢查</text>
            <text x="150" y="520" class="flowchart-text small">HBV Confirmation</text>
            <text x="150" y="545" class="flowchart-text small">1. 確認HBsAg持續陽性</text>
            <text x="150" y="565" class="flowchart-text small">2. HBV DNA病毒量</text>
            <text x="150" y="585" class="flowchart-text small">3. 肝功能 ALT/AST</text>
            <text x="150" y="605" class="flowchart-text small">4. AFP, 腹部超音波</text>
            <text x="150" y="625" class="flowchart-text small">5. FIB-4評估纖維化</text>
            <text x="150" y="645" class="flowchart-text small">6. 考慮FibroScan</text>

            <line x1="150" y1="440" x2="150" y2="480" class="flowchart-arrow"/>

            <!-- HCV Follow-up Details -->
            <rect x="650" y="480" width="200" height="180" rx="10" class="flowchart-box action"/>
            <text x="750" y="500" class="flowchart-text" font-weight="600">C肝確診檢查</text>
            <text x="750" y="520" class="flowchart-text small">HCV Confirmation</text>
            <text x="750" y="545" class="flowchart-text small">1. HCV RNA檢測</text>
            <text x="750" y="565" class="flowchart-text small">   (確認病毒感染)</text>
            <text x="750" y="585" class="flowchart-text small">2. HCV基因型</text>
            <text x="750" y="605" class="flowchart-text small">3. 肝功能檢查</text>
            <text x="750" y="625" class="flowchart-text small">4. FIB-4評估纖維化</text>
            <text x="750" y="645" class="flowchart-text small">5. 評估DAA治療</text>

            <line x1="750" y1="440" x2="750" y2="480" class="flowchart-arrow"/>

            <!-- Treatment outcomes -->
            <rect x="50" y="700" width="200" height="100" rx="10" class="flowchart-box end-intermediate"/>
            <text x="150" y="725" class="flowchart-text" font-weight="600">B肝治療目標</text>
            <text x="150" y="745" class="flowchart-text small">預防肝硬化/肝癌</text>
            <text x="150" y="765" class="flowchart-text small">抗病毒藥物治療</text>
            <text x="150" y="785" class="flowchart-text small">定期監測追蹤</text>

            <line x1="150" y1="660" x2="150" y2="700" class="flowchart-arrow"/>

            <rect x="650" y="700" width="200" height="100" rx="10" class="flowchart-box end-low"/>
            <text x="750" y="725" class="flowchart-text" font-weight="600">C肝治療目標</text>
            <text x="750" y="745" class="flowchart-text small">治癒率99%</text>
            <text x="750" y="765" class="flowchart-text small">口服DAA 8-12週</text>
            <text x="750" y="785" class="flowchart-text small">健保全額給付</text>

            <line x1="750" y1="660" x2="750" y2="700" class="flowchart-arrow"/>

            <!-- Key Notes -->
            <rect x="50" y="850" width="800" height="120" rx="10" fill="#f8f9fa" stroke="#0066cc" stroke-width="2"/>
            <text x="450" y="875" class="flowchart-text" font-weight="600">重要提醒 Important Notes</text>
            <text x="450" y="900" class="flowchart-text small">• B肝帶原率約12%，C肝抗體陽性率約3.4% (台灣成人)</text>
            <text x="450" y="920" class="flowchart-text small">• B肝：需長期追蹤，評估治療時機 | HBV: Long-term monitoring, assess treatment timing</text>
            <text x="450" y="940" class="flowchart-text small">• C肝：現有口服藥物可治癒，應積極治療 | HCV: Curable with DAA, active treatment recommended</text>
            <text x="450" y="960" class="flowchart-text small">• 兩者皆需定期肝癌篩檢 | Both require regular HCC surveillance</text>

            <!-- Reference -->
            <text x="450" y="1000" class="flowchart-text small" fill="#666">資料來源：國民健康署成人預防保健服務 | Source: Taiwan HPA Adult Preventive Care</text>
        </svg>
    `;
}

function getHBVFlowchart() {
    return `
        <svg viewBox="0 0 1000 1600" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#004080" />
                </marker>
            </defs>

            <!-- Title -->
            <rect x="200" y="20" width="600" height="80" rx="10" class="flowchart-box start"/>
            <text x="500" y="50" class="flowchart-text start">慢性B型肝炎追蹤與治療流程</text>
            <text x="500" y="75" class="flowchart-text start">Chronic Hepatitis B Follow-up & Treatment</text>

            <!-- Initial Assessment -->
            <line x1="500" y1="100" x2="500" y2="130" class="flowchart-arrow"/>

            <rect x="300" y="130" width="400" height="120" rx="10" class="flowchart-box action"/>
            <text x="500" y="155" class="flowchart-text" font-weight="600">初步評估 Initial Assessment</text>
            <text x="500" y="180" class="flowchart-text small">1. HBsAg確認 (持續陽性 >6個月 = 慢性B肝)</text>
            <text x="500" y="200" class="flowchart-text small">2. HBeAg/Anti-HBe狀態</text>
            <text x="500" y="220" class="flowchart-text small">3. HBV DNA病毒量</text>
            <text x="500" y="240" class="flowchart-text small">4. ALT/AST肝功能</text>

            <!-- Fibrosis Assessment -->
            <line x1="500" y1="250" x2="500" y2="280" class="flowchart-arrow"/>

            <rect x="300" y="280" width="400" height="100" rx="10" class="flowchart-box decision"/>
            <text x="500" y="305" class="flowchart-text" font-weight="600">纖維化評估 Fibrosis Assessment</text>
            <text x="500" y="330" class="flowchart-text small">• 計算FIB-4分數</text>
            <text x="500" y="350" class="flowchart-text small">• ⚠️ WHO 2024建議優先使用APRI</text>
            <text x="500" y="370" class="flowchart-text small">• FIB-4僅作參考，易受年齡影響</text>

            <!-- FIB-4 Decision -->
            <line x1="300" y1="330" x2="150" y2="330" class="flowchart-arrow"/>
            <line x1="150" y1="330" x2="150" y2="420" class="flowchart-arrow"/>
            <text x="180" y="325" class="flowchart-label">FIB-4 <1.45</text>

            <line x1="500" y1="380" x2="500" y2="420" class="flowchart-arrow"/>
            <text x="530" y="405" class="flowchart-label">FIB-4 1.45-3.25</text>

            <line x1="700" y1="330" x2="850" y2="330" class="flowchart-arrow"/>
            <line x1="850" y1="330" x2="850" y2="420" class="flowchart-arrow"/>
            <text x="770" y="325" class="flowchart-label">FIB-4 >3.25</text>

            <!-- Low Risk Path -->
            <rect x="50" y="420" width="200" height="120" rx="10" class="flowchart-box end-low"/>
            <text x="150" y="445" class="flowchart-text" font-weight="600">低纖維化風險</text>
            <text x="150" y="465" class="flowchart-text small">Low Fibrosis Risk</text>
            <text x="150" y="490" class="flowchart-text small">→ 評估病毒量與ALT</text>
            <text x="150" y="510" class="flowchart-text small">→ 決定治療時機</text>
            <text x="150" y="530" class="flowchart-text small">→ 每6-12月追蹤</text>

            <!-- Intermediate Risk Path -->
            <rect x="400" y="420" width="200" height="120" rx="10" class="flowchart-box end-intermediate"/>
            <text x="500" y="445" class="flowchart-text" font-weight="600">中度纖維化風險</text>
            <text x="500" y="465" class="flowchart-text small">Intermediate Risk</text>
            <text x="500" y="490" class="flowchart-text small">→ 建議FibroScan</text>
            <text x="500" y="510" class="flowchart-text small">→ LSM <9 kPa: 低風險</text>
            <text x="500" y="530" class="flowchart-text small">→ LSM >12 kPa: 肝硬化</text>

            <!-- High Risk Path -->
            <rect x="750" y="420" width="200" height="120" rx="10" class="flowchart-box end-high"/>
            <text x="850" y="445" class="flowchart-text" font-weight="600">高纖維化風險</text>
            <text x="850" y="465" class="flowchart-text small">High Fibrosis Risk</text>
            <text x="850" y="490" class="flowchart-text small">→ 轉介肝病專科</text>
            <text x="850" y="510" class="flowchart-text small">→ 確認肝硬化</text>
            <text x="850" y="530" class="flowchart-text small">→ 評估抗病毒治療</text>

            <!-- Treatment Criteria -->
            <line x1="150" y1="540" x2="150" y2="620" class="flowchart-arrow"/>
            <line x1="500" y1="540" x2="500" y2="620" class="flowchart-arrow"/>
            <line x1="850" y1="540" x2="850" y2="620" class="flowchart-arrow"/>

            <line x1="150" y1="620" x2="500" y2="620" class="flowchart-arrow"/>
            <line x1="850" y1="620" x2="500" y2="620" class="flowchart-arrow"/>

            <rect x="200" y="650" width="600" height="180" rx="10" class="flowchart-box action"/>
            <text x="500" y="675" class="flowchart-text" font-weight="600">抗病毒治療適應症 Treatment Indications</text>
            <text x="500" y="700" class="flowchart-text small" font-weight="600">健保給付條件 (符合以下任一):</text>
            <text x="500" y="725" class="flowchart-text small">1. HBeAg(+): HBV DNA >20,000 IU/mL + ALT >2倍正常值</text>
            <text x="500" y="745" class="flowchart-text small">2. HBeAg(-): HBV DNA >2,000 IU/mL + ALT >2倍正常值</text>
            <text x="500" y="765" class="flowchart-text small">3. 肝硬化患者: HBV DNA可測到 + ALT異常</text>
            <text x="500" y="785" class="flowchart-text small">4. 肝纖維化F3以上 (FibroScan >9-12 kPa)</text>
            <text x="500" y="805" class="flowchart-text small">5. 肝癌病史或家族史，需更積極治療</text>
            <text x="500" y="825" class="flowchart-text small">註：使用tenofovir或entecavir，需長期服用</text>

            <!-- Monitoring -->
            <line x1="500" y1="830" x2="500" y2="870" class="flowchart-arrow"/>

            <rect x="200" y="870" width="600" height="160" rx="10" class="flowchart-box action"/>
            <text x="500" y="895" class="flowchart-text" font-weight="600">追蹤監測 Monitoring Protocol</text>
            <text x="500" y="920" class="flowchart-text small" font-weight="600">未治療者 (Not on Treatment):</text>
            <text x="500" y="940" class="flowchart-text small">• 每6-12個月: ALT/AST, HBV DNA, AFP, 腹部超音波</text>
            <text x="500" y="960" class="flowchart-text small">• 每2-3年: 重新評估FIB-4或FibroScan</text>
            <text x="500" y="985" class="flowchart-text small" font-weight="600">治療中 (On Treatment):</text>
            <text x="500" y="1005" class="flowchart-text small">• 每3-6個月: ALT/AST, HBV DNA</text>
            <text x="500" y="1025" class="flowchart-text small">• 肝硬化或高風險: 每6個月超音波+AFP (肝癌篩檢)</text>

            <!-- HCC Surveillance -->
            <line x1="500" y1="1030" x2="500" y2="1070" class="flowchart-arrow"/>

            <rect x="200" y="1070" width="600" height="120" rx="10" class="flowchart-box end-high"/>
            <text x="500" y="1095" class="flowchart-text" font-weight="600">肝癌監測適應症 HCC Surveillance</text>
            <text x="500" y="1120" class="flowchart-text small">以下患者需每6個月腹部超音波 ± AFP:</text>
            <text x="500" y="1140" class="flowchart-text small">• 肝硬化患者 (不論有無治療)</text>
            <text x="500" y="1160" class="flowchart-text small">• FIB-4 >3.25 或 FibroScan >12 kPa</text>
            <text x="500" y="1180" class="flowchart-text small">• 肝癌家族史 (一等親)</text>

            <!-- Key Notes -->
            <rect x="100" y="1230" width="800" height="160" rx="10" fill="#fff3cd" stroke="#ffc107" stroke-width="2"/>
            <text x="500" y="1255" class="flowchart-text" font-weight="600">⚠️ 重要提醒 Important Notes</text>
            <text x="500" y="1280" class="flowchart-text small">• WHO 2024指引：推薦使用APRI取代FIB-4評估B肝纖維化</text>
            <text x="500" y="1300" class="flowchart-text small">• FIB-4在<35歲易偽陰性，>65歲易偽陽性</text>
            <text x="500" y="1320" class="flowchart-text small">• B肝無法根治，但抗病毒治療可有效控制病毒，降低肝硬化/肝癌風險</text>
            <text x="500" y="1340" class="flowchart-text small">• 定期追蹤極為重要，切勿自行停藥</text>
            <text x="500" y="1360" class="flowchart-text small">• 家人應進行B肝篩檢與疫苗接種</text>

            <!-- Reference -->
            <text x="500" y="1420" class="flowchart-text small" fill="#666">參考：WHO Guidelines for HBV 2024, Taiwan NHI Treatment Guidelines</text>
        </svg>
    `;
}

function getHCVFlowchart() {
    return `
        <svg viewBox="0 0 900 1400" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#004080" />
                </marker>
            </defs>

            <!-- Title -->
            <rect x="200" y="20" width="500" height="80" rx="10" class="flowchart-box start"/>
            <text x="450" y="50" class="flowchart-text start">慢性C型肝炎追蹤與治療流程</text>
            <text x="450" y="75" class="flowchart-text start">Chronic Hepatitis C Follow-up & Treatment</text>

            <!-- Screening Positive -->
            <line x1="450" y1="100" x2="450" y2="130" class="flowchart-arrow"/>

            <rect x="250" y="130" width="400" height="80" rx="10" class="flowchart-box action"/>
            <text x="450" y="160" class="flowchart-text" font-weight="600">Anti-HCV 陽性</text>
            <text x="450" y="185" class="flowchart-text small">Anti-HCV Antibody Positive from Screening</text>

            <!-- HCV RNA Test -->
            <line x1="450" y1="210" x2="450" y2="240" class="flowchart-arrow"/>

            <rect x="250" y="240" width="400" height="80" rx="10" class="flowchart-box decision"/>
            <text x="450" y="265" class="flowchart-text" font-weight="600">HCV RNA 檢測</text>
            <text x="450" y="285" class="flowchart-text small">Confirm Active Infection</text>
            <text x="450" y="305" class="flowchart-text small">(確認是否有活動性病毒感染)</text>

            <!-- RNA Negative Branch -->
            <line x1="250" y1="280" x2="150" y2="280" class="flowchart-arrow"/>
            <line x1="150" y1="280" x2="150" y2="360" class="flowchart-arrow"/>
            <text x="180" y="275" class="flowchart-label">RNA (-)</text>

            <rect x="50" y="360" width="200" height="100" rx="10" class="flowchart-box end-low"/>
            <text x="150" y="390" class="flowchart-text" font-weight="600">已自然清除或</text>
            <text x="150" y="410" class="flowchart-text" font-weight="600">曾經治癒</text>
            <text x="150" y="435" class="flowchart-text small">Natural Clearance or</text>
            <text x="150" y="450" class="flowchart-text small">Previously Cured</text>

            <!-- RNA Positive Branch -->
            <line x1="450" y1="320" x2="450" y2="360" class="flowchart-arrow"/>
            <text x="480" y="345" class="flowchart-label">RNA (+)</text>

            <rect x="250" y="360" width="400" height="100" rx="10" class="flowchart-box end-high"/>
            <text x="450" y="390" class="flowchart-text" font-weight="600">確診慢性C型肝炎</text>
            <text x="450" y="410" class="flowchart-text">Chronic HCV Confirmed</text>
            <text x="450" y="435" class="flowchart-text small">→ 進行治療前評估</text>
            <text x="450" y="455" class="flowchart-text small">→ Pre-treatment Assessment</text>

            <!-- Pre-treatment Assessment -->
            <line x1="450" y1="460" x2="450" y2="500" class="flowchart-arrow"/>

            <rect x="200" y="500" width="500" height="140" rx="10" class="flowchart-box action"/>
            <text x="450" y="525" class="flowchart-text" font-weight="600">治療前評估 Pre-treatment Workup</text>
            <text x="450" y="550" class="flowchart-text small">1. HCV 基因型檢測 (Genotyping) - 選擇藥物</text>
            <text x="450" y="570" class="flowchart-text small">2. 肝功能: ALT/AST, Bilirubin, Albumin, PT</text>
            <text x="450" y="590" class="flowchart-text small">3. FIB-4 纖維化評估 (決定療程長度)</text>
            <text x="450" y="610" class="flowchart-text small">4. 腎功能, CBC</text>
            <text x="450" y="630" class="flowchart-text small">5. 排除B肝共同感染 (HBsAg), HIV</text>

            <!-- Fibrosis Assessment -->
            <line x1="450" y1="640" x2="450" y2="680" class="flowchart-arrow"/>

            <rect x="250" y="680" width="400" height="80" rx="10" class="flowchart-box decision"/>
            <text x="450" y="705" class="flowchart-text" font-weight="600">纖維化程度評估</text>
            <text x="450" y="725" class="flowchart-text small">Fibrosis Assessment (FIB-4)</text>
            <text x="450" y="745" class="flowchart-text small">決定療程長度與追蹤策略</text>

            <!-- FIB-4 Branches -->
            <line x1="250" y1="720" x2="150" y2="720" class="flowchart-arrow"/>
            <line x1="150" y1="720" x2="150" y2="800" class="flowchart-arrow"/>
            <text x="180" y="715" class="flowchart-label">FIB-4 <3.25</text>

            <rect x="50" y="800" width="200" height="100" rx="10" class="flowchart-box end-low"/>
            <text x="150" y="825" class="flowchart-text" font-weight="600">無肝硬化</text>
            <text x="150" y="845" class="flowchart-text small">No Cirrhosis</text>
            <text x="150" y="870" class="flowchart-text small">→ 標準療程</text>
            <text x="150" y="890" class="flowchart-text small">→ 8-12週DAA治療</text>

            <line x1="650" y1="720" x2="750" y2="720" class="flowchart-arrow"/>
            <line x1="750" y1="720" x2="750" y2="800" class="flowchart-arrow"/>
            <text x="690" y="715" class="flowchart-label">FIB-4 >3.25</text>

            <rect x="650" y="800" width="200" height="100" rx="10" class="flowchart-box end-high"/>
            <text x="750" y="825" class="flowchart-text" font-weight="600">疑似肝硬化</text>
            <text x="750" y="845" class="flowchart-text small">Likely Cirrhosis</text>
            <text x="750" y="870" class="flowchart-text small">→ 考慮延長療程</text>
            <text x="750" y="890" class="flowchart-text small">→ 需肝癌監測</text>

            <!-- DAA Treatment -->
            <line x1="150" y1="900" x2="150" y2="950" class="flowchart-arrow"/>
            <line x1="750" y1="900" x2="750" y2="950" class="flowchart-arrow"/>
            <line x1="150" y1="950" x2="450" y2="950" class="flowchart-arrow"/>
            <line x1="750" y1="950" x2="450" y2="950" class="flowchart-arrow"/>

            <rect x="150" y="980" width="600" height="140" rx="10" class="flowchart-box action"/>
            <text x="450" y="1005" class="flowchart-text" font-weight="600">DAA 直接抗病毒藥物治療</text>
            <text x="450" y="1025" class="flowchart-text">Direct-Acting Antivirals (DAA)</text>
            <text x="450" y="1050" class="flowchart-text small">• 健保全額給付 | NHI Full Coverage</text>
            <text x="450" y="1070" class="flowchart-text small">• 療程: 8-12週 (依基因型與纖維化程度)</text>
            <text x="450" y="1090" class="flowchart-text small">• 治癒率 SVR12: >95-99%</text>
            <text x="450" y="1110" class="flowchart-text small">• 常用藥物: Sofosbuvir/Velpatasvir, Glecaprevir/Pibrentasvir</text>

            <!-- Treatment Response -->
            <line x1="450" y1="1120" x2="450" y2="1160" class="flowchart-arrow"/>

            <rect x="200" y="1160" width="500" height="100" rx="10" class="flowchart-box end-low"/>
            <text x="450" y="1185" class="flowchart-text" font-weight="600">治療後追蹤 Post-treatment Follow-up</text>
            <text x="450" y="1210" class="flowchart-text small">• 治療結束後12週檢測 HCV RNA (SVR12)</text>
            <text x="450" y="1230" class="flowchart-text small">• SVR12 陰性 = 治癒成功 (Cure)</text>
            <text x="450" y="1250" class="flowchart-text small">• 若有肝硬化: 仍需持續肝癌監測</text>

            <!-- Key Notes -->
            <rect x="50" y="1300" width="800" height="140" rx="10" fill="#d4edda" stroke="#28a745" stroke-width="2"/>
            <text x="450" y="1325" class="flowchart-text" font-weight="600">✓ 重要提醒 Key Points</text>
            <text x="450" y="1350" class="flowchart-text small">• C型肝炎可以治癒！治癒率高達99% | HCV is CURABLE! SVR >99%</text>
            <text x="450" y="1370" class="flowchart-text small">• 健保全額給付，無須負擔藥費 | Fully covered by Taiwan NHI</text>
            <text x="450" y="1390" class="flowchart-text small">• 治癒後若有肝硬化仍需每6個月追蹤肝癌 | Post-SVR cirrhosis needs HCC surveillance</text>
            <text x="450" y="1410" class="flowchart-text small">• 治癒後可再次感染，注意避免接觸感染源 | Reinfection possible, avoid exposure</text>

            <!-- Reference -->
            <text x="450" y="1460" class="flowchart-text small" fill="#666">參考：Taiwan NHI HCV Treatment Guidelines 2024</text>
        </svg>
    `;
}

function getMASLDFlowchart() {
    return `
        <svg viewBox="0 0 900 1500" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#004080" />
                </marker>
            </defs>

            <!-- Title -->
            <rect x="150" y="20" width="600" height="80" rx="10" class="flowchart-box start"/>
            <text x="450" y="50" class="flowchart-text start">MASLD/NAFLD 評估與處置流程</text>
            <text x="450" y="75" class="flowchart-text start">MASLD Assessment & Management</text>

            <!-- Risk Factors -->
            <line x1="450" y1="100" x2="450" y2="130" class="flowchart-arrow"/>

            <rect x="200" y="130" width="500" height="120" rx="10" class="flowchart-box action"/>
            <text x="450" y="155" class="flowchart-text" font-weight="600">MASLD 高風險族群</text>
            <text x="450" y="175" class="flowchart-text small">High-Risk Population for MASLD</text>
            <text x="450" y="200" class="flowchart-text small">• 代謝症候群 (肥胖、糖尿病、高血脂、高血壓)</text>
            <text x="450" y="220" class="flowchart-text small">• ALT/AST升高 + 腹部超音波脂肪肝</text>
            <text x="450" y="240" class="flowchart-text small">• 排除病毒性肝炎、酒精、藥物性肝病</text>

            <!-- FIB-4 Calculation -->
            <line x1="450" y1="250" x2="450" y2="280" class="flowchart-arrow"/>

            <rect x="250" y="280" width="400" height="80" rx="10" class="flowchart-box decision"/>
            <text x="450" y="305" class="flowchart-text" font-weight="600">計算 FIB-4 分數</text>
            <text x="450" y="325" class="flowchart-text small">Calculate FIB-4 Score</text>
            <text x="450" y="345" class="flowchart-text small">(Age × AST) / (Platelet × √ALT)</text>

            <!-- FIB-4 < 1.3 -->
            <line x1="250" y1="320" x2="120" y2="320" class="flowchart-arrow"/>
            <line x1="120" y1="320" x2="120" y2="400" class="flowchart-arrow"/>
            <text x="150" y="315" class="flowchart-label">FIB-4 <1.3</text>

            <rect x="20" y="400" width="200" height="120" rx="10" class="flowchart-box end-low"/>
            <text x="120" y="425" class="flowchart-text" font-weight="600">低纖維化風險</text>
            <text x="120" y="445" class="flowchart-text small">Low Risk</text>
            <text x="120" y="465" class="flowchart-text small">NPV >90%</text>
            <text x="120" y="490" class="flowchart-text small">→ 生活型態調整</text>
            <text x="120" y="510" class="flowchart-text small">→ 2-3年重新評估</text>

            <!-- FIB-4 1.3-2.67 -->
            <line x1="450" y1="360" x2="450" y2="400" class="flowchart-arrow"/>
            <text x="480" y="385" class="flowchart-label">FIB-4 1.3-2.67</text>

            <rect x="350" y="400" width="200" height="120" rx="10" class="flowchart-box end-intermediate"/>
            <text x="450" y="425" class="flowchart-text" font-weight="600">中度風險</text>
            <text x="450" y="445" class="flowchart-text small">Indeterminate</text>
            <text x="450" y="470" class="flowchart-text small">→ 需進一步評估</text>
            <text x="450" y="490" class="flowchart-text small">→ 建議FibroScan或</text>
            <text x="450" y="510" class="flowchart-text small">   ELF血清標記</text>

            <!-- FIB-4 > 2.67 -->
            <line x1="650" y1="320" x2="780" y2="320" class="flowchart-arrow"/>
            <line x1="780" y1="320" x2="780" y2="400" class="flowchart-arrow"/>
            <text x="710" y="315" class="flowchart-label">FIB-4 >2.67</text>

            <rect x="680" y="400" width="200" height="120" rx="10" class="flowchart-box end-high"/>
            <text x="780" y="425" class="flowchart-text" font-weight="600">高纖維化風險</text>
            <text x="780" y="445" class="flowchart-text small">High Risk</text>
            <text x="780" y="470" class="flowchart-text small">→ 轉介肝病專科</text>
            <text x="780" y="490" class="flowchart-text small">→ 確認肝硬化</text>
            <text x="780" y="510" class="flowchart-text small">→ MRI/MRE評估</text>

            <!-- FibroScan Details -->
            <line x1="450" y1="520" x2="450" y2="560" class="flowchart-arrow"/>

            <rect x="250" y="560" width="400" height="120" rx="10" class="flowchart-box decision"/>
            <text x="450" y="585" class="flowchart-text" font-weight="600">FibroScan (LSM) 評估</text>
            <text x="450" y="605" class="flowchart-text small">Liver Stiffness Measurement</text>
            <text x="450" y="630" class="flowchart-text small">切點 Cutoffs (MASLD-specific):</text>
            <text x="450" y="650" class="flowchart-text small">• <8 kPa: 排除進展性纖維化 (NPV >90%)</text>
            <text x="450" y="670" class="flowchart-text small">• >12 kPa: 肝硬化可能性高</text>

            <!-- LSM < 8 kPa -->
            <line x1="250" y1="620" x2="120" y2="620" class="flowchart-arrow"/>
            <line x1="120" y1="620" x2="120" y2="720" class="flowchart-arrow"/>
            <text x="150" y="615" class="flowchart-label">LSM <8</text>

            <rect x="20" y="720" width="200" height="100" rx="10" class="flowchart-box end-low"/>
            <text x="120" y="750" class="flowchart-text" font-weight="600">低風險確認</text>
            <text x="120" y="775" class="flowchart-text small">→ 生活型態介入</text>
            <text x="120" y="795" class="flowchart-text small">→ 每年追蹤</text>
            <text x="120" y="815" class="flowchart-text small">→ 2-3年重複LSM</text>

            <!-- LSM 8-12 kPa -->
            <line x1="450" y1="680" x2="450" y2="720" class="flowchart-arrow"/>
            <text x="480" y="705" class="flowchart-label">LSM 8-12</text>

            <rect x="350" y="720" width="200" height="100" rx="10" class="flowchart-box end-intermediate"/>
            <text x="450" y="750" class="flowchart-text" font-weight="600">中度纖維化</text>
            <text x="450" y="775" class="flowchart-text small">→ 積極生活調整</text>
            <text x="450" y="795" class="flowchart-text small">→ 每6-12月追蹤</text>
            <text x="450" y="815" class="flowchart-text small">→ 考慮MRE確認</text>

            <!-- LSM > 12 kPa -->
            <line x1="650" y1="620" x2="780" y2="620" class="flowchart-arrow"/>
            <line x1="780" y1="620" x2="780" y2="720" class="flowchart-arrow"/>
            <text x="710" y="615" class="flowchart-label">LSM >12</text>

            <rect x="680" y="720" width="200" height="100" rx="10" class="flowchart-box end-high"/>
            <text x="780" y="750" class="flowchart-text" font-weight="600">疑似肝硬化</text>
            <text x="780" y="775" class="flowchart-text small">→ 轉介專科</text>
            <text x="780" y="795" class="flowchart-text small">→ MRI/MRE確認</text>
            <text x="780" y="815" class="flowchart-text small">→ 內視鏡篩檢靜脈瘤</text>

            <!-- MRI/MRE -->
            <line x1="780" y1="820" x2="780" y2="880" class="flowchart-arrow"/>
            <line x1="450" y1="820" x2="450" y2="880" class="flowchart-arrow"/>
            <line x1="450" y1="880" x2="615" y2="880" class="flowchart-arrow"/>

            <rect x="615" y="900" width="330" height="100" rx="10" class="flowchart-box action"/>
            <text x="780" y="925" class="flowchart-text" font-weight="600">MRI/MRE 磁振造影彈性檢查</text>
            <text x="780" y="945" class="flowchart-text small">Magnetic Resonance Elastography</text>
            <text x="780" y="970" class="flowchart-text small">• MASLD最準確的纖維化評估工具</text>
            <text x="780" y="990" class="flowchart-text small">• 當FIB-4與LSM結果不一致時使用</text>

            <!-- Management -->
            <line x1="120" y1="820" x2="120" y2="1050" class="flowchart-arrow"/>
            <line x1="780" y1="1000" x2="780" y2="1050" class="flowchart-arrow"/>
            <line x1="120" y1="1050" x2="450" y2="1050" class="flowchart-arrow"/>
            <line x1="780" y1="1050" x2="450" y2="1050" class="flowchart-arrow"/>

            <rect x="150" y="1080" width="600" height="180" rx="10" class="flowchart-box action"/>
            <text x="450" y="1105" class="flowchart-text" font-weight="600">MASLD 治療與處置</text>
            <text x="450" y="1125" class="flowchart-text small">Management Strategy</text>
            <text x="450" y="1150" class="flowchart-text small" font-weight="600">生活型態調整 (所有患者):</text>
            <text x="450" y="1170" class="flowchart-text small">• 減重7-10% (最重要！)</text>
            <text x="450" y="1190" class="flowchart-text small">• 地中海飲食，避免果糖、含糖飲料</text>
            <text x="450" y="1210" class="flowchart-text small">• 規律運動 (每週150分鐘中強度運動)</text>
            <text x="450" y="1230" class="flowchart-text small">• 控制代謝共病: 糖尿病、血脂、血壓</text>
            <text x="450" y="1250" class="flowchart-text small">• 避免酒精</text>

            <!-- Key Notes -->
            <rect x="50" y="1300" width="800" height="140" rx="10" fill="#fff3cd" stroke="#ffc107" stroke-width="2"/>
            <text x="450" y="1325" class="flowchart-text" font-weight="600">⚠️ 重要提醒 Important Notes</text>
            <text x="450" y="1350" class="flowchart-text small">• FIB-4是MASLD篩檢的第一線工具 (AASLD 2024)</text>
            <text x="450" y="1370" class="flowchart-text small">• LSM <8 kPa可有效排除進展性纖維化，避免不必要的檢查</text>
            <text x="450" y="1390" class="flowchart-text small">• 減重是唯一證實有效的治療方式</text>
            <text x="450" y="1410" class="flowchart-text small">• 有肝硬化需每6個月肝癌監測 (超音波 ± AFP)</text>

            <!-- Reference -->
            <text x="450" y="1470" class="flowchart-text small" fill="#666">參考：EASL-EASD-EASO MASLD Guidelines 2024, AASLD Practice Guidance 2024</text>
        </svg>
    `;
}

function getALDFlowchart() {
    return `
        <svg viewBox="0 0 900 1400" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#004080" />
                </marker>
            </defs>

            <!-- Title -->
            <rect x="200" y="20" width="500" height="80" rx="10" class="flowchart-box start"/>
            <text x="450" y="50" class="flowchart-text start">酒精性肝病評估流程</text>
            <text x="450" y="75" class="flowchart-text start">Alcoholic Liver Disease (ALD) Assessment</text>

            <!-- Risk Assessment -->
            <line x1="450" y1="100" x2="450" y2="130" class="flowchart-arrow"/>

            <rect x="200" y="130" width="500" height="120" rx="10" class="flowchart-box action"/>
            <text x="450" y="155" class="flowchart-text" font-weight="600">酒精性肝病風險評估</text>
            <text x="450" y="175" class="flowchart-text small">ALD Risk Assessment</text>
            <text x="450" y="200" class="flowchart-text small">高風險飲酒定義:</text>
            <text x="450" y="220" class="flowchart-text small">• 男性: >30g/天 (約3罐啤酒) ≥5年</text>
            <text x="450" y="240" class="flowchart-text small">• 女性: >20g/天 (約2罐啤酒) ≥5年</text>

            <!-- Clinical Presentation -->
            <line x1="450" y1="250" x2="450" y2="280" class="flowchart-arrow"/>

            <rect x="200" y="280" width="500" height="120" rx="10" class="flowchart-box action"/>
            <text x="450" y="305" class="flowchart-text" font-weight="600">臨床表現與檢驗</text>
            <text x="450" y="325" class="flowchart-text small">Clinical & Laboratory Findings</text>
            <text x="450" y="350" class="flowchart-text small">• ALT/AST升高 (AST/ALT ratio >2:1 典型)</text>
            <text x="450" y="370" class="flowchart-text small">• GGT升高</text>
            <text x="450" y="390" class="flowchart-text small">• 排除病毒性肝炎 (HBsAg, Anti-HCV陰性)</text>

            <!-- FIB-4 Assessment -->
            <line x1="450" y1="400" x2="450" y2="430" class="flowchart-arrow"/>

            <rect x="250" y="430" width="400" height="80" rx="10" class="flowchart-box decision"/>
            <text x="450" y="455" class="flowchart-text" font-weight="600">纖維化評估 - FIB-4</text>
            <text x="450" y="475" class="flowchart-text small">Fibrosis Assessment</text>
            <text x="450" y="495" class="flowchart-text small">計算FIB-4分數 Calculate FIB-4 Score</text>

            <!-- FIB-4 < 1.45 -->
            <line x1="250" y1="470" x2="120" y2="470" class="flowchart-arrow"/>
            <line x1="120" y1="470" x2="120" y2="550" class="flowchart-arrow"/>
            <text x="150" y="465" class="flowchart-label">FIB-4 <1.45</text>

            <rect x="20" y="550" width="200" height="120" rx="10" class="flowchart-box end-low"/>
            <text x="120" y="575" class="flowchart-text" font-weight="600">輕度纖維化</text>
            <text x="120" y="595" class="flowchart-text small">Minimal Fibrosis</text>
            <text x="120" y="620" class="flowchart-text small">→ 戒酒counseling</text>
            <text x="120" y="640" class="flowchart-text small">→ 每年追蹤</text>
            <text x="120" y="660" class="flowchart-text small">→ 重複FIB-4評估</text>

            <!-- FIB-4 1.45-3.25 -->
            <line x1="450" y1="510" x2="450" y2="550" class="flowchart-arrow"/>
            <text x="480" y="535" class="flowchart-label">FIB-4 1.45-3.25</text>

            <rect x="350" y="550" width="200" height="120" rx="10" class="flowchart-box end-intermediate"/>
            <text x="450" y="575" class="flowchart-text" font-weight="600">中度纖維化</text>
            <text x="450" y="595" class="flowchart-text small">Moderate Fibrosis</text>
            <text x="450" y="620" class="flowchart-text small">→ 強烈建議戒酒</text>
            <text x="450" y="640" class="flowchart-text small">→ 考慮FibroScan</text>
            <text x="450" y="660" class="flowchart-text small">→ 每6-12月追蹤</text>

            <!-- FIB-4 > 3.25 -->
            <line x1="650" y1="470" x2="780" y2="470" class="flowchart-arrow"/>
            <line x1="780" y1="470" x2="780" y2="550" class="flowchart-arrow"/>
            <text x="710" y="465" class="flowchart-label">FIB-4 >3.25</text>

            <rect x="680" y="550" width="200" height="120" rx="10" class="flowchart-box end-high"/>
            <text x="780" y="575" class="flowchart-text" font-weight="600">進展性肝病</text>
            <text x="780" y="595" class="flowchart-text small">Advanced Fibrosis</text>
            <text x="780" y="620" class="flowchart-text small">→ 轉介肝病專科</text>
            <text x="780" y="640" class="flowchart-text small">→ 確認肝硬化</text>
            <text x="780" y="660" class="flowchart-text small">→ 戒酒+專科治療</text>

            <!-- FibroScan Details -->
            <line x1="450" y1="670" x2="450" y2="710" class="flowchart-arrow"/>

            <rect x="250" y="710" width="400" height="100" rx="10" class="flowchart-box decision"/>
            <text x="450" y="735" class="flowchart-text" font-weight="600">FibroScan (LSM) 評估</text>
            <text x="450" y="755" class="flowchart-text small">Liver Stiffness Measurement (ALD-specific)</text>
            <text x="450" y="780" class="flowchart-text small">• <8 kPa: 排除進展性纖維化</text>
            <text x="450" y="800" class="flowchart-text small">• >12-15 kPa: 進展性纖維化或肝硬化</text>

            <!-- LSM Results -->
            <line x1="250" y1="760" x2="120" y2="760" class="flowchart-arrow"/>
            <line x1="120" y1="760" x2="120" y2="840" class="flowchart-arrow"/>
            <text x="150" y="755" class="flowchart-label">LSM <8</text>

            <rect x="20" y="840" width="200" height="80" rx="10" class="flowchart-box end-low"/>
            <text x="120" y="870" class="flowchart-text" font-weight="600">低風險確認</text>
            <text x="120" y="895" class="flowchart-text small">→ 戒酒+每年追蹤</text>

            <line x1="650" y1="760" x2="780" y2="760" class="flowchart-arrow"/>
            <line x1="780" y1="760" x2="780" y2="840" class="flowchart-arrow"/>
            <text x="710" y="755" class="flowchart-label">LSM >12</text>

            <rect x="680" y="840" width="200" height="80" rx="10" class="flowchart-box end-high"/>
            <text x="780" y="870" class="flowchart-text" font-weight="600">肝硬化可能</text>
            <text x="780" y="895" class="flowchart-text small">→ 專科評估</text>

            <!-- Abstinence & Management -->
            <line x1="120" y1="920" x2="120" y2="980" class="flowchart-arrow"/>
            <line x1="780" y1="920" x2="780" y2="980" class="flowchart-arrow"/>
            <line x1="120" y1="980" x2="450" y2="980" class="flowchart-arrow"/>
            <line x1="780" y1="980" x2="450" y2="980" class="flowchart-arrow"/>

            <rect x="150" y="1010" width="600" height="180" rx="10" class="flowchart-box action"/>
            <text x="450" y="1035" class="flowchart-text" font-weight="600">酒精性肝病治療策略</text>
            <text x="450" y="1055" class="flowchart-text small">ALD Management</text>
            <text x="450" y="1080" class="flowchart-text small" font-weight="600">1. 戒酒 (最重要！唯一有效治療):</text>
            <text x="450" y="1100" class="flowchart-text small">   • 完全戒酒可改善纖維化，甚至逆轉早期肝硬化</text>
            <text x="450" y="1120" class="flowchart-text small">   • 轉介成癮醫學科或精神科協助</text>
            <text x="450" y="1140" class="flowchart-text small">2. 營養支持: 補充維生素B群、葉酸</text>
            <text x="450" y="1160" class="flowchart-text small">3. 肝硬化併發症管理 (腹水、靜脈瘤、肝腦病變)</text>
            <text x="450" y="1180" class="flowchart-text small">4. 肝癌監測: 肝硬化者每6個月超音波 ± AFP</text>

            <!-- Key Notes -->
            <rect x="50" y="1230" width="800" height="120" rx="10" fill="#f8d7da" stroke="#dc3545" stroke-width="2"/>
            <text x="450" y="1255" class="flowchart-text" font-weight="600">⚠️ 重要提醒 Critical Points</text>
            <text x="450" y="1280" class="flowchart-text small">• 戒酒是唯一有效治療！完全戒酒可顯著改善預後</text>
            <text x="450" y="1300" class="flowchart-text small">• 繼續飲酒會快速進展至肝硬化與肝癌</text>
            <text x="450" y="1320" class="flowchart-text small">• FIB-4與LSM在戒酒後可能改善，需重複評估</text>
            <text x="450" y="1340" class="flowchart-text small">• 注意急性酒精性肝炎 (黃疸、凝血異常、肝衰竭) - 需立即住院</text>

            <!-- Reference -->
            <text x="450" y="1380" class="flowchart-text small" fill="#666">參考：EASL Clinical Practice Guidelines on ALD 2024</text>
        </svg>
    `;
}
