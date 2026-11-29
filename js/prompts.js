/**
 * Prompt Engineering Documentation Module
 * Displays prompt structures, design patterns, exact inputs, and architectural impacts
 * for the Interactive Water Wave Interference Simulation project.
 */

class PromptsModule {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.activePromptId = 'overview';
        this.promptsData = [
            {
                id: 'overview',
                title: '提示詞工程總體架構',
                subtitle: 'Prompt Architecture & Workflow',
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
                                    <li>數學方程精確指定：\(y = A\sin(kr - \omega t + \phi)\)</li>
                                    <li>負向約束：<strong>「絕不使用預錄動畫或隨機噪聲」</strong></li>
                                    <li>技術棧選型：WebGL、Three.js、Web Audio、KaTeX</li>
                                </ul>
                            </div>
                            <div class="pipeline-card">
                                <div class="step-badge">Phase 2</div>
                                <h5>科學嚴謹性與物理除錯驗證</h5>
                                <ul>
                                    <li>強指令約束：<strong>「Scientific accuracy is the highest priority」</strong></li>
                                    <li>審查波峰判據：糾正 \(\cos \approx 1\)（平衡點）為 \(\sin \ge 0.94\)</li>
                                    <li>校正幾何分支：修正雙曲線 \(x = \text{sign}(\Delta r) a \cosh(t)\)</li>
                                    <li>編寫自動化測試：7 項物理斷言（100% 通過）</li>
                                </ul>
                            </div>
                            <div class="pipeline-card">
                                <div class="step-badge">Phase 3</div>
                                <h5>開源部署與學術論文產出</h5>
                                <ul>
                                    <li>GitHub CLI 自動化建庫、分支與規範化提交</li>
                                    <li>產出大學學術規格之繁體中文 PDF 報告書</li>
                                    <li>真實截圖抓取：以 Headless Chrome 擷取 5 張圖</li>
                                    <li>完整專案目錄、安裝指南與數學附錄</li>
                                </ul>
                            </div>
                            <div class="pipeline-card">
                                <div class="step-badge">Phase 4</div>
                                <h5>專題展示深化與元分析</h5>
                                <ul>
                                    <li>多模態展示：新增「提示詞專頁」與教學手冊</li>
                                    <li>整合 MVC 架構與深層 URL 連結機制</li>
                                    <li>封裝即時示波器與聲學擬真聽覺反饋</li>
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
                                    <td>顯式定義 \(v = f\lambda\), \(\omega = 2\pi f\), \(k = 2\pi/\lambda\)，並要求聯立求解動態同步。</td>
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
                            <span class="desc">直接給出二維波動正弦方程 \(y = A\sin(kr - \omega t + \phi)\) 與光程差干涉條件，避免 AI 產生簡化或替代型插值動畫。</span>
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
                subtitle: 'Capstone Synthesis & Dedicated Prompts Page Prompt',
                tag: '成果展示',
                tagClass: 'badge-intermediate',
                summary: '將前述所有提示詞、對話迭代、方法論與程式碼產出深化整合為專題成果報告與本提示詞專頁。',
                originalText: `把這次的內容做成一個專題報告
幫我在裡面新增一個頁面專門講開發這個專題所使用的提示詞`,
                analysis: `
                    <h4>提示詞技術拆解與元分析（Meta-Prompting）</h4>
                    <div class="analysis-box">
                        <div class="analysis-item">
                            <span class="label">提示意圖 (Intent)：</span>
                            <span class="desc">將整體開發過程升華為完整的大學專題報告體系，並在系統內新增本「提示詞工程專頁」，形成技術與方法論的完整閉環。</span>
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
