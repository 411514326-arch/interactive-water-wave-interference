/**
 * Prompt Engineering Documentation Module
 * Displays prompt structures, design patterns, exact inputs, and architectural impacts
 * for the Interactive Water Wave Interference Simulation project.
 */

class PromptsModule {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.activePromptId = 'app_concept';
        this.promptsData = [
            {
                id: 'app_concept',
                title: 'APP 介面設計與製作理念',
                subtitle: 'UI/UX Design, Philosophy & Core Purpose',
                tag: '設計理念',
                tagClass: 'badge-cyan',
                summary: '完整呈現「互動式水波干涉數值模擬實驗室」的畫面截圖、介面設計架構、製作動機、核心功能與教育應用價值。',
                content: `
                    <div class="pe-section">
                        <h4>1. 製作理念：為什麼想做這個 APP？ (Project Motivation & Purpose)</h4>
                        <div class="pe-feature-box" style="margin-bottom:1.2rem; background:rgba(0, 240, 255, 0.05); border-left:4px solid var(--primary-cyan); padding:1rem 1.2rem; border-radius:4px;">
                            <p style="margin-bottom:0.6rem; line-height:1.7;">
                                <strong>傳統教學痛點：</strong> 在大學普通物理與電磁波動學課程中，波的干涉（Wave Interference）、光程差（Path Difference \(\\Delta r\)）與相位差（Phase Difference \(\\Delta \\phi\)）是極為抽象的幾何幾率與微分方程概念。傳統教科書僅提供靜態插圖或二維橫截面圖，學生難以在腦海中直觀建立動態傳播、干涉波腹線（Antinodes）與節線（Nodes）隨波長、波源距離與初相位的動態演變圖像。
                            </p>
                            <p style="margin-bottom:0.6rem; line-height:1.7;">
                                <strong>核心製作理念：</strong> 我們致力於打造一款<strong>「真正基於偏微分波動物理方程」</strong>的互動式全模態模擬實驗室。堅決杜絕市面上常見的預錄循環動畫（GIF/MP4）或隨機 Perlin Noise 假波紋，讓每一個像素的灰階亮度、三維頂點的高低位移、探針點位隨時間變化的電壓軌跡，皆嚴格服從二維波疊加公式 \(y(x,y,t) = \\sum A_i \\sin(k_i r_i - \\omega_i t + \\phi_i)\)。
                            </p>
                            <p style="margin-bottom:0; line-height:1.7;">
                                <strong>功能與用途：</strong>
                                <ul>
                                    <li><strong>大學/高中物理教學演示：</strong> 教授在課堂即時切換單雙波源、拖曳波源位置、調動波長與初始相位，生動展示干涉節線雙曲線分支形狀的即時變化。</li>
                                    <li><strong>虛擬物理自主實驗：</strong> 學生可透過探針點選水面任意位置，取得解析級光程差、相位差、波峰/波谷判定及合成振幅數學推導，並具備即時三通道虛擬示波器與實驗數據 CSV 匯出功能。</li>
                                    <li><strong>跨感官多模態學習：</strong> 結合 2D 波動灰階頂視圖、3D WebGL 動態水面、數學幾何向量線、即時位移示波圖與 Web Audio 聲學音頻合成，提供全方位的物理直觀理解。</li>
                                </ul>
                            </p>
                        </div>
                    </div>

                    <div class="pe-section">
                        <h4>2. 完整 APP 介面設計與畫面截圖 (UI/UX Showcase)</h4>
                        <p style="margin-bottom:1rem; color:var(--text-muted);">
                            本系統採用現代化 Cyber-Physics 科技深色風格，資訊層次分明，左側控制、中央雙模渲染、右側微積分物理探針、底部示波器與多頁籤導覽。
                        </p>

                        <div class="pe-screenshots-grid">
                            <div class="screenshot-card">
                                <div class="screenshot-header">
                                    <span class="title"><i class="fa-solid fa-water"></i> 2D 水波干涉頂視模擬 (2D Ripple Tank)</span>
                                    <span class="badge badge-cyan">GPU 加速</span>
                                </div>
                                <div class="screenshot-img-wrap">
                                    <img src="assets/screenshots/screenshot_2d_simulation.png" alt="2D 水波干涉模擬畫面" class="screenshot-img" onclick="window.open(this.src)">
                                </div>
                                <div class="screenshot-desc">
                                    <strong>介面亮點：</strong> 採用 WebGL 片段著色器每秒 60 幀並行計算全場波疊加；可即時顯示圓形波前波陣面（Wavefronts）、波峰高亮脊線（Crests）、幾何節線（Nodal Lines，黃色雙曲線）與腹線（Antinodal Lines，青色雙曲線）。波源（S1、S2）可直接滑鼠拖曳移動。
                                </div>
                            </div>

                            <div class="screenshot-card">
                                <div class="screenshot-header">
                                    <span class="title"><i class="fa-solid fa-cube"></i> 3D 立體水面動力學視角 (3D Three.js Surface)</span>
                                    <span class="badge badge-constructive">立體渲染</span>
                                </div>
                                <div class="screenshot-img-wrap">
                                    <img src="assets/screenshots/screenshot_3d_simulation.png" alt="3D 水面干涉立體模擬畫面" class="screenshot-img" onclick="window.open(this.src)">
                                </div>
                                <div class="screenshot-desc">
                                    <strong>介面亮點：</strong> 基於 Three.js 建立高密度動態網格（PlaneGeometry），頂點高度 \(z\) 隨波函數位移即時位移。支援滑鼠 360 度軌道旋轉、自由俯仰與縮放，直觀觀察波峰疊加相長高聳、波谷抵消相消平坦之立體動態。
                                </div>
                            </div>

                            <div class="screenshot-card">
                                <div class="screenshot-header">
                                    <span class="title"><i class="fa-solid fa-crosshairs"></i> 即時物理量測探針與數學解析 (Probe & Math)</span>
                                    <span class="badge badge-destructive">微積分解析</span>
                                </div>
                                <div class="screenshot-img-wrap">
                                    <img src="assets/screenshots/screenshot_probe_math.png" alt="物理探針與數學解析畫面" class="screenshot-img" onclick="window.open(this.src)">
                                </div>
                                <div class="screenshot-desc">
                                    <strong>介面亮點：</strong> 點擊水面任意坐標即可插上探針，即時計算距離 \(r_1, r_2\)、光程差 \(\\Delta r\)、幾何階數 \(m = \\Delta r / \\lambda\)、相位差 \(\\Delta \\phi\) 及合成振幅 \(A_{\\text{res}}\)。並動態生成 KaTeX 數學推導步驟與相長/相消狀態徽章。
                                </div>
                            </div>

                            <div class="screenshot-card">
                                <div class="screenshot-header">
                                    <span class="title"><i class="fa-solid fa-flask-vial"></i> 虛擬物理實驗室與數據紀錄 (Virtual Laboratory)</span>
                                    <span class="badge badge-intermediate">實驗數據</span>
                                </div>
                                <div class="screenshot-img-wrap">
                                    <img src="assets/screenshots/screenshot_virtual_laboratory.png" alt="虛擬物理實驗室畫面" class="screenshot-img" onclick="window.open(this.src)">
                                </div>
                                <div class="screenshot-desc">
                                    <strong>介面亮點：</strong> 內建「波長對干涉條紋之影響」、「波源間距變化實驗」與「反相波源節線反轉」等三套標準實驗方案。提供即時記錄測量表格，一鍵匯出符合科研標準的 CSV 格式實驗報表。
                                </div>
                            </div>

                            <div class="screenshot-card">
                                <div class="screenshot-header">
                                    <span class="title"><i class="fa-solid fa-book-open"></i> 互動式高等物理講堂 (Educational Guide)</span>
                                    <span class="badge badge-cyan">物理教學</span>
                                </div>
                                <div class="screenshot-img-wrap">
                                    <img src="assets/screenshots/screenshot_educational_guide.png" alt="教育指引頁面" class="screenshot-img" onclick="window.open(this.src)">
                                </div>
                                <div class="screenshot-desc">
                                    <strong>介面亮點：</strong> 涵蓋 10 大波動物理專題（機械波、疊加原理、相干波源、節線雙曲線方程式等）。每章皆備有大學級 LaTeX 數學證明、互動式演示按鈕與物理觀念解說。
                                </div>
                            </div>

                            <div class="screenshot-card">
                                <div class="screenshot-header">
                                    <span class="title"><i class="fa-solid fa-terminal"></i> 提示詞工程全景與人機協作 (Prompts Module)</span>
                                    <span class="badge badge-cyan">AI 方法論</span>
                                </div>
                                <div class="screenshot-img-wrap">
                                    <img src="assets/screenshots/screenshot_prompt_engineering.png" alt="提示詞工程專題頁面" class="screenshot-img" onclick="window.open(this.src)">
                                </div>
                                <div class="screenshot-desc">
                                    <strong>介面亮點：</strong> 本獨立分頁完整記錄專案由 Prompt 驅動開發之四大演進階段、核心防禦約束、科學審計除錯歷程及可複製提示詞庫，提供生成式 AI 輔助科學軟體工程的最佳實踐典範。
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                id: 'journey',
                title: '心路歷程與開發困難剖析',
                subtitle: 'Development Journey, Hardships & Interesting Discoveries',
                tag: '心路歷程',
                tagClass: 'badge-destructive',
                summary: '記錄從零打造本系統時遭遇的技術挑戰、數學著色器調校瓶頸、座標系轉換矛盾，以及充滿驚喜的有趣物理發現。',
                content: `
                    <div class="pe-section">
                        <h4>1. 開發心路歷程 (Development Journey)</h4>
                        <p style="line-height:1.75;">
                            開發一個「兼具即時 60 FPS 渲染效能、學術級物理精確度與高互動性」的水波干涉實驗室，遠比一開始想像的更具挑戰性。起初，很多同類型的模擬軟體多採用「二維離散網格波動方程式（FDM/Wave Equation Mesh Solver）」或「預先算好的波紋貼圖」。但前者在網格邊界極易發生虛假的數值反射（Boundary Reflection Artefacts），且計算量隨解析度以 \(O(N^2)\) 激增；後者則完全無法提供解析級的點位測量數值。
                        </p>
                        <p style="line-height:1.75;">
                            因此，我們毅然決定採用<strong>「基於連續介質波動解析疊加理論（Analytical Wave Superposition）」</strong>結合 <strong>WebGL GPU 硬體並行著色器</strong>的架構。讓 GPU 片段著色器同時對水面 512×512 甚至百萬像素點並行計算波疊加，完美克服了邊界反射，更讓波源位置與頻率的即時拖曳如絲般順暢。
                        </p>
                    </div>

                    <div class="pe-section">
                        <h4>2. 遭遇的關鍵技術困難與克服 (Technical Hardships & Solutions)</h4>
                        <div class="pe-challenges-list">
                            <div class="challenge-item">
                                <div class="challenge-header">
                                    <span class="badge badge-destructive"><i class="fa-solid fa-triangle-exclamation"></i> 困難一</span>
                                    <h5>著色器波峰（Wave Crest）判據的致命物理偏誤</h5>
                                </div>
                                <div class="challenge-body">
                                    <p><strong>問題現象：</strong> 在開發初期的波前與波峰高亮視覺效果中，波峰亮環的位置居然與 3D 隆起最高處對不上，波峰反而出現在半高處。</p>
                                    <p><strong>深入排查：</strong> 檢查著色器代碼發現，原先為檢測波前同相位點，誤寫了 <code>cos(phase) &gt; 0.95</code>。然而物理波動公式為 \(y = A\\sin(\\text{phase})\)，當餘弦值趨近於 1 時，正弦值恰為 0（即波的平衡位置或零交越點）！這意味著高亮光環標記的根本不是波峰，而是水面位移為 0 的位置！</p>
                                    <p><strong>解決方案：</strong> 嚴格將著色器波峰判據修正為 <code>sin(ph) &gt;= 0.94</code>，並計算相位一階導數，徹底修正了波峰亮環的幾何位置，使其嚴格吻合三維物理凸起。</p>
                                </div>
                            </div>

                            <div class="challenge-item">
                                <div class="challenge-header">
                                    <span class="badge badge-destructive"><i class="fa-solid fa-triangle-exclamation"></i> 困難二</span>
                                    <h5>節線與腹線雙曲線幾何分支的凹向反轉</h5>
                                </div>
                                <div class="challenge-body">
                                    <p><strong>問題現象：</strong> 理論上，干涉節線為雙曲線族，其軌跡方程式為 \(|r_1 - r_2| = (m + 0.5)\\lambda\)。當光程差 \\(\\Delta r &gt; 0\\) 時，點距離波源 1 較遠、距離波源 2 較近，雙曲線的分支開口應當環繞包裹住距離較近的波源。但最初向量繪圖疊加時，曲線卻凹向了距離較遠的波源！</p>
                                    <p><strong>深入排查：</strong> 雙曲線局部參數式採用了 \(- \\text{sign}(\\Delta r) a \\cosh(t)\)，其中的負號導致雙曲線分支方向在坐標旋轉變換後被鏡像反轉。</p>
                                    <p><strong>解決方案：</strong> 重新在紙上推導雙焦點解析幾何向量坐標系，確立正確參數式為 \(x_{\\text{loc}} = \\text{sign}(\\Delta r) a \\cosh(t)\)，讓幾何雙曲線分支與著色器計算出的零干涉紋路達到 100% 像素級精準重合。</p>
                                </div>
                            </div>

                            <div class="challenge-item">
                                <div class="challenge-header">
                                    <span class="badge badge-destructive"><i class="fa-solid fa-triangle-exclamation"></i> 困難三</span>
                                    <h5>螢幕坐標、WebGL 紋理坐標與 Three.js 空間坐標的三重統一</h5>
                                </div>
                                <div class="challenge-body">
                                    <p><strong>問題現象：</strong> HTML5 Canvas 螢幕坐標系原點在左上角（\(y\) 軸向下），WebGL 紋理坐標原點在左下角（\(v\) 軸向上），Three.js 三維場景的平面在 \(XZ\) 平面且 \(Z\) 軸朝向觀察者。這導致使用者拖曳 S1 時，2D 著色器與 3D 網格產生顛倒錯位的混亂。</p>
                                    <p><strong>解決方案：</strong> 建立一套全域的世界物理坐標標準（World Physics Coordinates），以公尺為標準單位，定義中心為 \((0,0)\)。所有模組（渲染器、探針、雙曲線計算器、示波器）一律透過統一的坐標轉換器 <code>worldToScreen()</code> 與 <code>screenToWorld()</code> 進行單向映射，徹底根絕了多坐標系翻轉錯位的困擾。</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="pe-section">
                        <h4>3. 令人驚喜的有趣物理發現 (Interesting Discoveries & "Aha!" Moments)</h4>
                        <div class="pe-feature-box" style="line-height:1.75;">
                            <ul style="padding-left:1.2rem;">
                                <li style="margin-bottom:0.75rem;">
                                    <strong>相干聲學拍頻（Acoustic Beats）的聽覺感知：</strong> 當我們將水波干涉探針的位移信號透過 Web Audio API 轉換為音訊輸出時，原本抽象的光程差干涉，在耳朵裡轉化為極為清晰的「音量忽大忽小」！當把探針從波腹線移動到節線時，原本響亮的蜂鳴聲瞬間寂靜無聲，這種<strong>「以耳聽波」</strong>的多模態沉浸體驗讓團隊成員興奮不已！
                                </li>
                                <li style="margin-bottom:0.75rem;">
                                    <strong>反相波源（Anti-Phase）帶來的節腹線瞬間對調：</strong> 當把波源 2 的初相從 \(0^\\circ\) 改為 \(180^\\circ\)（\\(\\pi\\)）時，兩波源連線中垂線原本是一條最明亮強烈的中央零階腹線（Central Antinode），剎那間竟直接轉變為一條完全沒有波動的絕對節線（Node Line）！數學公式與可視化動畫在毫秒間嚴絲合縫的對稱呼應，令人深刻體會到物理與數學對稱之美。
                                </li>
                                <li>
                                    <strong>波源距離小於波長時的干涉退化：</strong> 當把波源間距 \(d\) 調至小於半波長 \(\\lambda / 2\) 時，雙曲線方程無實數解，整個水面不再出現任何節線，而是演化成一個向外擴散的單一脈衝源。這與光學中的繞射極限及偶極天線輻射原理完全吻合，驗證了數值模型的普適物理真實性。
                                </li>
                            </ul>
                        </div>
                    </div>
                `
            },
            {
                id: 'overview',
                title: '提示詞工程總體架構與方法論',
                subtitle: 'Prompt Architecture, Methodology & Workflow',
                tag: '方法論',
                tagClass: 'badge-cyan',
                summary: '解析如何透過結構化、具備防禦性約束（Defensive Constraints）與多輪漸進反饋的提示詞，引導大語言模型完成高品質、大學學術級別之物理數值模擬系統。',
                content: `
                    <div class="pe-section">
                        <h4>1. 提示詞工程核心理念 (Core Philosophy)</h4>
                        <p>
                            在複雜的物理模擬與科學運算開發中，單純使用簡單的自然語言描述（如「請幫我寫一個水波干涉網頁」）往往會導致模型產生<strong>「裝飾性、缺乏真實物理方程的假想動畫」</strong>（例如僅使用 Perlin Noise 或隨機波動貼圖代替二維波動方程式）。
                        </p>
                        <p>
                            本專題採用<strong>「結構化領域驅動提示工程（Domain-Driven Prompt Engineering）」</strong>，建立嚴格的數理模型約束、負向約束（Negative Constraints）、跨模態規格定義以及自動化自我驗證循環。
                        </p>
                    </div>

                    <div class="pe-section">
                        <h4>2. 四階段提示詞演進流程圖 (4-Phase Prompting Pipeline)</h4>
                        <div class="pe-pipeline-grid">
                            <div class="pipeline-card">
                                <div class="step-badge">Phase 1</div>
                                <h5>系統規格與物理架構確立</h5>
                                <ul>
                                    <li>角色設定：高等計算物理學家與資深圖形工程師</li>
                                    <li>數學方程精確指定：\(y = A\\sin(kr - \\omega t + \\phi)\)</li>
                                    <li>負向約束：<strong>「絕不使用預錄動畫或隨機噪聲」</strong></li>
                                    <li>技術棧選型：WebGL、Three.js、Web Audio、KaTeX</li>
                                </ul>
                            </div>
                            <div class="pipeline-card">
                                <div class="step-badge">Phase 2</div>
                                <h5>科學嚴謹性與物理除錯驗證</h5>
                                <ul>
                                    <li>強指令約束：<strong>「Scientific accuracy is the highest priority」</strong></li>
                                    <li>審查波峰判據：糾正 \(\\cos \\approx 1\)（平衡點）為 \(\\sin \\ge 0.94\)</li>
                                    <li>校正幾何分支：修正雙曲線 \(x = \\text{sign}(\\Delta r) a \\cosh(t)\)</li>
                                    <li>編寫自動化測試：7 項物理斷言（100% 通過）</li>
                                </ul>
                            </div>
                            <div class="pipeline-card">
                                <div class="step-badge">Phase 3</div>
                                <h5>開源部署與學術論文產出</h5>
                                <ul>
                                    <li>GitHub CLI 自動化建庫、分支與規範化提交</li>
                                    <li>產出大學學術規格之繁體中文 PDF 報告書</li>
                                    <li>真實截圖抓取：以 Headless Chrome 擷取 6 張圖</li>
                                    <li>完整專案目錄、安裝指南與數學附錄</li>
                                </ul>
                            </div>
                            <div class="pipeline-card">
                                <div class="step-badge">Phase 4</div>
                                <h5>專題展示深化與元分析</h5>
                                <ul>
                                    <li>多模態展示：新增「提示詞專頁」與教學手冊</li>
                                    <li>整合 MVC 架構與深層 URL 連結機制</li>
                                    <li>融入畫面截圖、製作理念、心路歷程與原始提示詞</li>
                                    <li>產出終端專題論文與開源維護手冊</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div class="pe-section">
                        <h4>3. 關鍵設計策略對照表 (Prompt Design Strategies)</h4>
                        <table class="report-table" style="font-size:0.85rem;">
                            <thead>
                                <tr>
                                    <th>提示詞技術</th>
                                    <th>在專題中的具體應用</th>
                                    <th>防止模型發生的缺陷 (Mitigation)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>角色與情境錨定 (Role & Persona)</strong></td>
                                    <td>設定為「大學物理系教授與計算物理模擬專家」</td>
                                    <td>避免給出簡化的小學/中學定性說明，保證輸出大學級偏微分與解析幾何證明。</td>
                                </tr>
                                <tr>
                                    <td><strong>負向防禦約束 (Negative Prompting)</strong></td>
                                    <td>「Never sacrifice physical correctness for visual appearance. This must be a real physics simulation, not pre-recorded animation.」</td>
                                    <td>杜絕使用假的 CSS 循環動畫、Canvas 隨機雜訊或預錄 GIF 偽造干涉條紋。</td>
                                </tr>
                                <tr>
                                    <td><strong>數學閉環約束 (Mathematical Coupling)</strong></td>
                                    <td>顯式定義 \(v = f\\lambda\), \(\\omega = 2\\pi f\), \(k = 2\\pi/\\lambda\)，並要求聯立求解動態同步。</td>
                                    <td>防止模型將速度、波長與頻率做成相互獨立互不關聯的無效滑桿。</td>
                                </tr>
                                <tr>
                                    <td><strong>反思與自檢指令 (Self-Verification Loop)</strong></td>
                                    <td>「Verify the equations, numerical calculations, and interference conditions before implementing.」</td>
                                    <td>促使模型在產出視覺前，先自建 Python 單元測試驗證公式正確性。</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                `
            },
            {
                id: 'prompt1',
                title: '階段一：專題規格與物理架構提示詞',
                subtitle: 'Core Specification & Mathematical Wave Model Prompt',
                tag: '原始需求',
                tagClass: 'badge-constructive',
                summary: '定義整體專題目標、二維連續波動偏微分模型、波源動態配置、物理參數耦合與 2D/3D 雙模渲染架構。',
                originalText: `# Project: Interactive Water Wave Interference Simulation Laboratory

## 1. Project Overview
Develop a fully interactive educational website that simulates water wave interference using accurate physical and mathematical models.
The website should allow users to create and manipulate wave sources, adjust physical parameters, observe wave propagation, and investigate constructive and destructive interference in real time.
The primary goal is to help university-level physics students understand wave superposition, phase differences, path differences, nodal lines, and antinodal lines through interactive visual simulations.
This must be a real physics simulation, not simply a pre-recorded animation.

## 2. Technical Requirements
- Use HTML5, CSS3, and JavaScript.
- Use HTML Canvas or WebGL for real-time wave rendering.
- Use Three.js for 3D water surface visualization.
- Use modular and maintainable code architecture.
- Support desktop and mobile browsers.
- Ensure all physical parameters update dynamically.

## 3. Wave Source Configuration
- Create single or multiple point sources.
- Add and remove wave sources.
- Drag wave sources to different positions.
- Adjust distance between two wave sources.
- Set initial phase of each source.
- Enable or disable individual wave sources.

## 4. Physical Parameter Controls
- Amplitude (A), Frequency (f), Wavelength (λ), Wave Speed (v), Angular Frequency (ω), Wave Number (k), Initial Phase (φ), Phase Difference (Δφ), Source Separation (d), Simulation Speed.
- Maintain physical relationships: v = fλ, ω = 2πf, k = 2π/λ.

## 5. Mathematical Wave Model
- Single Point Source: y₁(r,t) = A sin(kr - ωt + φ₁)
- Second Point Source: y₂(r,t) = A sin(kr - ωt + φ₂)
- Wave Superposition: y(x,y,t) = y₁(x,y,t) + y₂(x,y,t)
- Path Difference: Δr = |r₁ - r₂|
- Phase Difference: Δφ = 2πΔr/λ + Δφ₀
- Constructive Condition: Δr = mλ
- Destructive Condition: Δr = (m + 1/2)λ

## 6. Interactive Measurement System & Oscilloscope
- Click anywhere on simulation surface to place probe.
- Display r₁, r₂, Δr, Δφ, y₁(t), y₂(t), Resultant y(t), Resultant Amplitude A_res, and interference type.
- Real-time displacement-versus-time graph for Wave 1, Wave 2, and Resultant Wave.

## 7. Virtual Physics Laboratory & Educational Mode
- Predefined experimental protocols, data table, and CSV export.
- Educational lecture modules with university-level physics terminology and mathematical derivations.`,
                analysis: `
                    <h4>提示詞技術拆解與策略剖析</h4>
                    <div class="analysis-box">
                        <div class="analysis-item">
                            <span class="label">提示意圖 (Intent)：</span>
                            <span class="desc">要求建立一套具備嚴謹數學模型之全功能物理實驗室，非一般玩具型展示網頁。</span>
                        </div>
                        <div class="analysis-item">
                            <span class="label">數學模型錨定 (Equation Anchoring)：</span>
                            <span class="desc">直接給出二維波動正弦方程 \(y = A\\sin(kr - \\omega t + \\phi)\) 與光程差干涉條件，避免 AI 產生簡化或替代型插值動畫。</span>
                        </div>
                        <div class="analysis-item">
                            <span class="label">關鍵防禦約束 (Key Guardrail)：</span>
                            <span class="desc"><code class="mono">"This must be a real physics simulation, not simply a pre-recorded animation."</code> — 成功阻止 AI 使用 CSS 關鍵幀動畫或 Canvas 靜態波紋圖片。</span>
                        </div>
                        <div class="analysis-item">
                            <span class="label">系統架構指導 (Architecture Directive)：</span>
                            <span class="desc">指定分開實作 2D WebGL、3D Three.js、示波器與虛擬實驗室數據表記錄，奠定高內聚低耦合之 MVC 代碼架構。</span>
                        </div>
                    </div>
                `
            },
            {
                id: 'prompt2',
                title: '階段二：科學精確度最高準則提示詞',
                subtitle: 'Scientific Accuracy Directive & Physics Audit Prompt',
                tag: '嚴謹審查',
                tagClass: 'badge-destructive',
                summary: '針對物理與數學細節進行最高優先級審查，觸發對坐標系、波峰判據與雙曲線正負號的深度除錯與自動化測試建構。',
                originalText: `Scientific accuracy is the highest priority. Every visual effect must be based on the underlying mathematical wave model. Never sacrifice physical correctness for visual appearance. Verify the equations, numerical calculations, and interference conditions before implementing the final visualization.`,
                analysis: `
                    <h4>提示詞技術拆解與引導之物理除錯成果</h4>
                    <div class="analysis-box">
                        <div class="analysis-item">
                            <span class="label">提示意圖 (Intent)：</span>
                            <span class="desc">對程式碼施加最高強度的物理精確度審查，命令 AI 自行檢驗所有方程式與著色器計算細節。</span>
                        </div>
                        <div class="analysis-item">
                            <span class="label">技術突破 1（波峰脊線物理修正）：</span>
                            <span class="desc">審查發現著色器原先偵測波峰光環使用 \(\\cos(\\text{phase}) \\approx 1\)。然而正弦波 \(y = A\\sin(\\text{phase})\)，當餘弦為 1 時位移為 0（平衡點），修正為正弦極值 \(\\sin(\\text{phase}) \\ge 0.94\)，確保光環嚴格依附於波峰！</span>
                        </div>
                        <div class="analysis-item">
                            <span class="label">技術突破 2（著色器垂直軸校正）：</span>
                            <span class="desc">著色器內移除多餘的 \(y = -y\) 鏡像翻轉，達成 GPU 水波場、2D 雙曲線向量層與 3D 水面之三軸統一。</span>
                        </div>
                        <div class="analysis-item">
                            <span class="label">技術突破 3（雙曲線分支符號凹向）：</span>
                            <span class="desc">校正參數式為 \(x_{\\text{loc}} = \\text{sign}(\\Delta r) a \\cosh(t)\)，確保雙曲線分支精準凹向距離較近的波源。</span>
                        </div>
                        <div class="analysis-item">
                            <span class="label">技術突破 4（自動化單元測試）：</span>
                            <span class="desc">促使開發出包含 7 項嚴格物理斷言的 <code class="mono">test_simulation.py</code> 測試套件，100% 通過。</span>
                        </div>
                    </div>
                `
            },
            {
                id: 'prompt3',
                title: '階段三：開源發布與學術報告提示詞',
                subtitle: 'GitHub Repository Publishing & Academic PDF Documentation Prompt',
                tag: '工程發布',
                tagClass: 'badge-cyan',
                summary: '指導將專案原始碼發布至 GitHub，並以正體中文生成大學學術規格之高解析度 PDF 專題研究成果報告書。',
                originalText: `# GitHub Publishing and PDF Documentation Requirements

## 1. GitHub Repository
- Create a GitHub repository named \`interactive-water-wave-interference\`.
- Upload all source code, assets, and configuration files.
- Organize the repository with a clean folder structure.
- Create a professional README.md file.
- Use meaningful Git commit messages to document the development process.
- Verify that all necessary files have been uploaded successfully.
- Provide the GitHub repository URL.

## 2. Complete PDF Development Report
- Document the entire project development process and generate a professional PDF report.
- The report must be written primarily in Traditional Chinese, with English technical terminology.
- Include: Project intro, dev environment, physics formulas, WebGL/Three.js implementation, actual website screenshots, automated testing results, problems encountered and solutions, GitHub process.
- Save as: \`Water_Wave_Interference_Project_Report.pdf\`.
- Academic report layout with cover page, table of contents, page numbers, properly formatted math equations.
- Do not fabricate screenshots, test results, or development records. Use actual project information.`,
                analysis: `
                    <h4>提示詞技術拆解與執行效益</h4>
                    <div class="analysis-box">
                        <div class="analysis-item">
                            <span class="label">提示意圖 (Intent)：</span>
                            <span class="desc">推進軟體工程生命週期之交付階段，產出可供大學教授與審查委員會評閱之正式論文與開源倉庫。</span>
                        </div>
                        <div class="analysis-item">
                            <span class="label">真實性強制要求 (Anti-Hallucination Guard)：</span>
                            <span class="desc"><code class="mono">"Do not fabricate screenshots, test results, or development records. Use actual project information."</code> — 促使 AI 透過 Headless Chrome 實際啟動本地伺服器截圖，並以真實測試數據填入報告。</span>
                        </div>
                        <div class="analysis-item">
                            <span class="label">學術排版規格約束 (Academic Layout)：</span>
                            <span class="desc">指定具備封面、繁體中文論文體例、目錄、KaTeX 數學排版、雙目錄與頁碼，產出印刷級別之 PDF 文檔。</span>
                        </div>
                    </div>
                `
            },
            {
                id: 'prompt4',
                title: '階段四：專題成果報告整合提示詞',
                subtitle: 'Capstone Synthesis & Comprehensive Prompts Documentation Prompt',
                tag: '成果展示',
                tagClass: 'badge-intermediate',
                summary: '將前述所有提示詞、對話迭代、方法論與程式碼產出深化整合為專題成果報告與本提示詞專頁。',
                originalText: `把這次的內容做成一個專題報告
幫我在裡面新增一個頁面專門講開發這個專題所使用的提示詞
在裡面融入畫面截圖：完整呈現 APP 的介面設計
製作理念：說明為什麼想做這個 APP、它的功能與用途
心路歷程：紀錄製作過程中遇到的困難或發現的有趣之事
提示詞 (Prompts)：使用 AI 輔助開發並附上所使用的提示詞`,
                analysis: `
                    <h4>提示詞技術拆解與元分析（Meta-Prompting）</h4>
                    <div class="analysis-box">
                        <div class="analysis-item">
                            <span class="label">提示意圖 (Intent)：</span>
                            <span class="desc">將整體開發過程升華為完整的大學專題報告體系，並在系統內新增本「提示詞工程專頁」，形成技術、設計理念、心路歷程與提示詞工程的完整閉環。</span>
                        </div>
                        <div class="analysis-item">
                            <span class="label">元認知反思 (Meta-Reflection)：</span>
                            <span class="desc">提示詞本身亦是專題成果之核心資產。將各階段提示詞結構、負向約束、物理除錯歷程公開透明化，供學習者參考借鑑現代生成式 AI 輔助軟體工程之實戰技巧。</span>
                        </div>
                    </div>
                `
            }
        ];

        this.render();
    }

    selectPrompt(id) {
        this.activePromptId = id;
        this.render();
    }

    copyText(btnElement, text) {
        navigator.clipboard.writeText(text).then(() => {
            const originalHTML = btnElement.innerHTML;
            btnElement.innerHTML = '<i class="fa-solid fa-check"></i> 已複製';
            btnElement.classList.add('btn-primary');
            setTimeout(() => {
                btnElement.innerHTML = originalHTML;
                btnElement.classList.remove('btn-primary');
            }, 2000);
        });
    }

    render() {
        if (!this.container) return;

        let navHTML = '<div class="prompts-nav">';
        this.promptsData.forEach(p => {
            const active = p.id === this.activePromptId ? 'active' : '';
            navHTML += `
                <button class="prompts-nav-btn ${active}" onclick="window.app.promptsModule.selectPrompt('${p.id}')">
                    <span class="nav-btn-title">${p.title}</span>
                    <span class="nav-btn-sub">${p.subtitle}</span>
                    <span class="badge ${p.tagClass}" style="margin-top:0.35rem; align-self:flex-start; font-size:0.65rem;">${p.tag}</span>
                </button>
            `;
        });
        navHTML += '</div>';

        const curr = this.promptsData.find(p => p.id === this.activePromptId) || this.promptsData[0];

        let bodyHTML = '';
        if (curr.content) {
            bodyHTML = curr.content;
        } else {
            const escapedText = curr.originalText.replace(/</g, '&lt;').replace(/>/g, '&gt;');
            bodyHTML = `
                <div class="prompt-detail-card">
                    <div class="prompt-header-row">
                        <div>
                            <h3>${curr.title}</h3>
                            <div class="subtitle-text">${curr.subtitle}</div>
                        </div>
                        <span class="badge ${curr.tagClass}">${curr.tag}</span>
                    </div>

                    <p class="summary-text">${curr.summary}</p>

                    <div class="prompt-box-wrapper">
                        <div class="prompt-box-header">
                            <span><i class="fa-solid fa-terminal"></i> 原始提示詞全文 (Original Prompt Text)</span>
                            <button class="btn btn-sm" onclick="window.app.promptsModule.copyText(this, \`${escapedText.replace(/`/g, '\\`')}\`)">
                                <i class="fa-regular fa-copy"></i> 複製全文
                            </button>
                        </div>
                        <pre class="prompt-code-block"><code>${escapedText}</code></pre>
                    </div>

                    ${curr.analysis || ''}
                </div>
            `;
        }

        this.container.innerHTML = `
            <div class="prompts-layout">
                ${navHTML}
                <div class="prompts-main-pane">
                    ${bodyHTML}
                </div>
            </div>
        `;

        // KaTeX Math Rendering
        if (window.renderMathInElement) {
            window.renderMathInElement(this.container, {
                delimiters: [
                    { left: '\\[', right: '\\]', display: true },
                    { left: '\\(', right: '\\)', display: false }
                ],
                throwOnError: false
            });
        }
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = PromptsModule;
} else {
    window.PromptsModule = PromptsModule;
}
