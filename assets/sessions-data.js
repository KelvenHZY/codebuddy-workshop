/* 5 場次資料 + 15 個成果樣本 · 徹底匿名 */
const SESSIONS = [
  {
    id:1, no:'01', name:'香港工業總會', en:'FHKI · Federation of HK Industries',
    profile:'傳統工業、製造、物流與生物科技中小企的高管與業務骨幹。',
    industries:['製造業','物流業','生物科技','機械設備'],
    cases:[
      {
        id:'1.1', tag:'local', tagLabel:'本地檔案',
        title:'客戶報價單 → 一鍵生成中英對照 Quotation',
        role:'銷售總監 / CEO 助理 / 客戶經理',
        pain:'客戶問價要查 BOM + 算成本 + 套模板出 PDF，半小時起跳。',
        prompt:`我已將客戶詢價清單放在 D:\\Sales\\inquiry_2026.xlsx，BOM 成本表在 D:\\Sales\\BOM.xlsx。請：
① 比對兩份表，按客戶詢價的型號自動帶出單位成本與建議售價（毛利率 25%）；
② 生成繁體中文 + 英文對照的 Quotation，套用我公司 logo 風格（藍色標題列）；
③ 輸出 PDF。`,
        outcome:'demoQuotation'
      },
      {
        id:'1.2', tag:'web', tagLabel:'聯網檢索',
        title:'競品最新動態 + 關稅政策週報',
        role:'CFO / COO / 市場總監',
        pain:'追蹤海外競品 + 美中關稅 + 工貿署政策，靠人手搜索太慢。',
        prompt:`幫我整理過去 7 天關於以下主題的權威資訊：
① 美中關稅最新調整對香港製造業出口的影響；
② [競品 A、B、C] 在東南亞市場的新動向；
③ 香港工貿署 / 貿發局針對中小企的最新資助計劃。
輸出 Markdown 週報，每條附原文連結與發佈日期，最後給出 3 條對我司的 Action Item。`,
        outcome:'demoWeekly'
      },
      {
        id:'1.3', tag:'auto', tagLabel:'自動化',
        title:'每日庫存異常監控 + 補貨告警',
        role:'IT 經理 / 生產主管 / 系統分析師',
        pain:'庫存系統凌晨跑報表，人手翻 Excel 找異常太慢。',
        prompt:`設定一個自動化任務，每日早上 08:30 執行：
讀取 \\\\fileserver\\stock\\daily_stock.xlsx，找出所有「現存量 < 安全庫存」的 SKU，
按缺口百分比排序，生成一份 Top 10 緊急補貨清單（含建議補貨量），
輸出為 Markdown 並提醒我查看。`,
        outcome:'demoStock'
      }
    ]
  },
  {
    id:2, no:'02', name:'菁英會', en:'Y. Elites Association',
    profile:'青年領袖、MBA 學生、公共交通與社團機構從業者。',
    industries:['公共交通','MBA 學生','青年議政','社團組織'],
    cases:[
      {
        id:'2.1', tag:'local', tagLabel:'本地檔案',
        title:'MBA Case Study 自動精讀 + 答題框架',
        role:'MBA 在讀學生',
        pain:'每週 2-3 個 case，每個 30+ 頁，要做 SWOT、Porter Five Forces、財務分析。',
        prompt:`我把本週 case 放在 D:\\MBA\\case_digital_transformation.pdf。請：
① 用 800 字總結 case 背景與核心衝突；
② 套用 SWOT + Porter Five Forces 框架做結構化分析；
③ 列出 3 個最可能在課堂被教授追問的問題，並給出我的回答 Talking Points。`,
        outcome:'demoMBA'
      },
      {
        id:'2.2', tag:'web', tagLabel:'聯網檢索',
        title:'社團活動籌備 · 致辭稿 + 嘉賓背景速查',
        role:'社團 / 青年組織幹事',
        pain:'辦活動要寫致辭稿、查嘉賓履歷、設計流程，東拼西湊。',
        prompt:`我下週要籌備「香港青年領袖論壇」，主題是 AI 與大灣區創科。請：
① 草擬一份 5 分鐘開幕致辭（繁體中文，引用 1-2 個香港特首施政報告金句）；
② 查詢以下 3 位嘉賓 [姓名 A、B、C] 的最新公開履歷與近期媒體發言，整理成介紹詞；
③ 給出活動流程建議（含茶歇時間）。`,
        outcome:'demoForum'
      },
      {
        id:'2.3', tag:'auto', tagLabel:'自動化',
        title:'公共交通機構內部週報 · 每週五自動匯總',
        role:'公共交通 / 大型機構 員工',
        pain:'每週要把多個項目進度、KPI、客訴整理成 memo 給上司。',
        prompt:`設定每週五 17:00 自動執行：
讀取 D:\\Work\\weekly\\ 資料夾下所有以本週日期命名的 Excel（項目進度、客訴記錄、KPI），
生成一份雙語週報 memo，結構為：
① This Week's Highlights ② KPI Snapshot（表格） ③ Issues & Mitigation ④ Next Week Plan。
輸出為 Word。`,
        outcome:'demoMemo'
      }
    ]
  },
  {
    id:3, no:'03', name:'證券業協會 + 政協青年聯會', en:'',
    profile:'持牌 RO、券商 / 資管 / 投行高管、私人銀行家、律師、會計師、政協青年。',
    industries:['投資銀行','私人銀行','資產管理','法律會計'],
    cases:[
      {
        id:'3.1', tag:'local', tagLabel:'本地檔案',
        title:'上市公司年報 + 招股書深度解構',
        role:'投行分析師 / 資管 VP / 股票分析師',
        pain:'300 頁年報要在 1 小時內抓重點寫 IC memo。',
        prompt:`我把目標公司年報放在 D:\\Deals\\target_2025AR.pdf，招股書在 D:\\Deals\\prospectus.pdf。請：
① 提取營收結構、毛利率、ROE、Cash Flow 三年趨勢，輸出表格；
② 找出管理層討論部分提及的 Top 3 風險與 Top 3 增長點；
③ 對比同業 [Comp A, B, C] 的 P/E、P/B、EV/EBITDA；
④ 寫一段 200 字的 Investment Thesis 草稿。`,
        outcome:'demoIC'
      },
      {
        id:'3.2', tag:'web', tagLabel:'聯網檢索',
        title:'香港 SFC / 內地證監會合規動態雙語簡報',
        role:'持牌負責人 / 合規 / 律師',
        pain:'兩地監管更新頻繁，漏看就違規。',
        prompt:`整理過去 14 天香港 SFC、HKEX、內地證監會三方發佈的所有與「Type 4 / 9 牌照、ESG 披露、虛擬資產交易」相關的通函與罰則。
輸出繁體中文摘要 + 原文連結，按重要性排序，
最後給我一份「我們公司需要立即行動的 3 件事」的 Checklist。`,
        outcome:'demoSFC'
      },
      {
        id:'3.3', tag:'auto', tagLabel:'自動化',
        title:'每日盤後組合表現 + 異動提示',
        role:'私人銀行家 / 財富管理顧問',
        pain:'要追蹤 30+ 客戶持倉，盤後手動翻看。',
        prompt:`我的客戶模擬組合表在 D:\\PB\\portfolios.xlsx（含每位客戶的持倉與成本價）。
設定每個交易日 16:30（港股盤後）自動執行：
① 抓取最新收盤價計算當日損益；
② 標出單日漲跌 > 3% 或損益率變動 > 5% 的持倉；
③ 對異動股票自動搜索當日新聞並摘要原因；
④ 輸出按客戶分組的 Daily Recap PDF。`,
        outcome:'demoRecap'
      }
    ]
  },
  {
    id:4, no:'04', name:'僱員再培訓局', en:'ERB · Employees Retraining Board',
    profile:'ERB 認可機構的導師、課程統籌、就業輔導員、中心經理。',
    industries:['再培訓機構','社福 NGO','職業訓練','復康服務'],
    cases:[
      {
        id:'4.1', tag:'local', tagLabel:'本地檔案',
        title:'學員個案記錄 → 結業評語 + 推薦信',
        role:'就業輔導員 / 課程統籌 / 導師',
        pain:'每位學員都要寫個案記錄、推薦信、評語，重複勞動極大。',
        prompt:`我把學員資料放在 D:\\ERB\\student_record.xlsx（含背景、出席率、學習表現、技能評估）。
請為每位學員生成：
① 一段 150 字的繁體中文結業評語（突出進步點與待改進項）；
② 一封中英對照的就業推薦信草稿（給未來僱主）；
③ 個人化的「下一步學習建議」3 條。
逐位輸出，存到 D:\\ERB\\output\\ 資料夾。`,
        outcome:'demoERBStudent'
      },
      {
        id:'4.2', tag:'web', tagLabel:'聯網檢索',
        title:'政府資助計劃匹配 + 申請書草擬',
        role:'中心經理 / NGO 主任',
        pain:'勞工處 / 社署 / 創科局資助計劃多，看不過來。',
        prompt:`我們是 ERB 認可機構，主要服務 [中年女性再就業 / 殘疾人士培訓 / 新移民職業適應]。請：
① 搜索 2026 年香港政府（勞工及福利局、社署、創科局、ERB 本身）所有與我們服務對象相符的資助計劃，列出申請截止日、最高資助額、核心要求；
② 為最匹配的 Top 2 計劃，草擬申請書的「項目背景」與「預期成效」段落（每段 300 字繁體中文）。`,
        outcome:'demoFunding'
      },
      {
        id:'4.3', tag:'auto', tagLabel:'自動化',
        title:'每月培訓成效報告 · 自動聚合',
        role:'高級課程主任 / 中心經理',
        pain:'每月要交 ERB 報告，從學員系統、出席表、滿意度問卷拼數據。',
        prompt:`設定每月 1 日 09:00 自動執行：
讀取 D:\\ERB\\monthly\\ 資料夾下上月所有 Excel（出席率、滿意度、就業跟進），
生成一份 ERB 標準格式的月度成效報告，包含：
① 開班數與結業人數；
② 出席率與滿意度均值；
③ 3 個月就業率；
④ 學員心聲摘錄 5 則。
輸出 Word + PDF。`,
        outcome:'demoERBMonthly'
      }
    ]
  },
  {
    id:5, no:'05', name:'香港電腦學會', en:'HKCS · HK Computer Society',
    profile:'資深 IT 決策者、CISO / CIO、網絡安全專家、學界研究者與政府監管 IT。',
    industries:['金融科技','網絡安全','大型企業 IT','政府監管'],
    cases:[
      {
        id:'5.1', tag:'local', tagLabel:'本地檔案',
        title:'Legacy 程式碼審計與重構建議（CodeBuddy 聯動）',
        role:'CIO / IT 主管 / Tech Lead / 軟件經理',
        pain:'接手 10+ 年舊系統（VB / Java 1.6 / 老 PHP），無人懂、不敢動。',
        prompt:`請幫我分析 D:\\Legacy\\billing_system\\ 整個資料夾的程式碼：
① 自動繪製模組依賴圖（Mermaid）；
② 識別 Top 10 高耦合 / 高複雜度的檔案；
③ 找出潛在的安全風險（SQL injection、硬編碼密碼、過期 library）；
④ 給出分階段重構路線圖（Quick Win / Medium / Long-term），並推薦對應的 CodeBuddy 重構 Prompt 模板。`,
        outcome:'demoAudit'
      },
      {
        id:'5.2', tag:'web', tagLabel:'聯網檢索',
        title:'PCPD / GDPR / 個保法 三地合規對照',
        role:'CISO / 隱私官 / 合規 / 監管職務',
        pain:'跨境業務要同時符合三地隱私法，條文比對極費時。',
        prompt:`整理一份 2026 年最新的「香港 PDPO（PCPD 指引）+ 歐盟 GDPR + 內地《個人信息保護法》」三地對照表，覆蓋：
① 個人資料定義；② 跨境傳輸要求；③ 同意機制；④ 違規罰則上限；⑤ DPO / 個人資料保護負責人要求。
每項列原文條款編號 + 連結，最後給出我司（[行業 / 業務描述]）的 5 條 Action Item。`,
        outcome:'demoCompare'
      },
      {
        id:'5.3', tag:'auto', tagLabel:'自動化',
        title:'威脅情報日報 · CVE + HKCERT 自動匯總',
        role:'CISO / 網絡安全經理 / 廠商 SE',
        pain:'每日 CVE、HKCERT、PCPD 通告分散，看不完。',
        prompt:`設定每個工作日早上 08:00 自動執行：
① 抓取昨日 NVD 公佈的 CVSS ≥ 7.0 漏洞，過濾與我司技術棧（[防火牆、雲服務、資料庫、Web 伺服器]）相關的；
② 抓取 HKCERT、PCPD 最新通告；
③ 抓取主流網絡安全媒體重大事件；
④ 輸出一份雙語威脅情報日報（中文摘要 + 英文原文連結 + Severity 標籤），對 Critical 項目自動加 ⚠️ 標記。`,
        outcome:'demoCVE'
      }
    ]
  }
];

/* ========== 15 個成果樣本 ========== */
const DEMOS = {
  demoQuotation: () => `
    <div class="doc-frame">
      <div class="flex items-center justify-between" style="border-bottom:2px solid var(--tx-blue);padding-bottom:10px;margin-bottom:12px">
        <div>
          <div style="font-size:18px;font-weight:900;color:var(--tx-blue)">QUOTATION 報價單</div>
          <div style="font-size:11px;color:var(--text-3)">製造業客戶（M 司） · 工業設備供應</div>
        </div>
        <div style="text-align:right;font-size:11px;color:var(--text-2)">
          <div><b>Quote No.:</b> Q-2026-0513</div>
          <div><b>Date:</b> 13 May 2026</div>
          <div><b>Valid Until:</b> 12 Jun 2026</div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:12px;margin-bottom:10px">
        <div><b>To / 客戶：</b><br/>紙品行業客戶（P 司）<br/>採購副總監</div>
        <div><b>From / 發出：</b><br/>銷售部 · 工業設備供應商<br/>Tel: +852 2xxx-xxxx</div>
      </div>
      <table>
        <thead><tr><th>Item / 型號</th><th>Description / 描述</th><th style="text-align:right">Qty</th><th style="text-align:right">Unit Price (HKD)</th><th style="text-align:right">Total</th></tr></thead>
        <tbody>
          <tr><td>產品 A-450</td><td>CNC 切紙機 · CNC Paper Cutter 450mm</td><td style="text-align:right">2</td><td style="text-align:right">128,000</td><td style="text-align:right">256,000</td></tr>
          <tr><td>產品 B-220</td><td>自動摺紙機 · Folding Machine 220</td><td style="text-align:right">1</td><td style="text-align:right">86,500</td><td style="text-align:right">86,500</td></tr>
          <tr><td>配件套組 S</td><td>包裝模組 · Packaging Module</td><td style="text-align:right">3</td><td style="text-align:right">22,000</td><td style="text-align:right">66,000</td></tr>
          <tr><td colspan="4" style="text-align:right;font-weight:700">Subtotal</td><td style="text-align:right;font-weight:700">408,500</td></tr>
          <tr><td colspan="4" style="text-align:right">Bulk Discount 5%</td><td style="text-align:right;color:#DC2626">-20,425</td></tr>
          <tr><td colspan="4" style="text-align:right;font-weight:900;font-size:14px">TOTAL / 總額</td><td style="text-align:right;font-weight:900;font-size:14px;color:var(--tx-blue)">HKD 388,075</td></tr>
        </tbody>
      </table>
      <div style="font-size:11px;color:var(--text-3);margin-top:10px;line-height:1.6">
        <b>Payment Terms：</b>30% 訂金，70% 出貨前。<b>Lead Time：</b>4–6 週。
      </div>
      <div style="margin-top:8px;font-size:10px;color:var(--text-3);font-style:italic">⚡ 本樣本由 WorkBuddy 從 inquiry.xlsx + BOM.xlsx 自動生成，毛利率 25%</div>
    </div>`,

  demoWeekly: () => `
    <div class="doc-frame">
      <div style="font-size:18px;font-weight:900;color:var(--tx-blue);margin-bottom:4px">📰 競品 + 政策週報 · 2026/W19</div>
      <div style="font-size:11px;color:var(--text-3);margin-bottom:10px">時段：2026/05/06 – 2026/05/13 · 來源：HKTDC / 主流財經媒體 / 工貿署</div>
      <h4>① 美中關稅最新動態</h4>
      <ul style="font-size:12px;margin:0;padding-left:16px;color:var(--text-2);line-height:1.8">
        <li>美國對中國電子產品關稅延期至 9 月 1 日</li>
        <li>香港轉口貿易環比上升 4.2%，紙品 / 機械類受惠</li>
      </ul>
      <h4>② 競品東南亞動向</h4>
      <ul style="font-size:12px;margin:0;padding-left:16px;color:var(--text-2);line-height:1.8">
        <li>競品 A 越南設廠開工，產能 +35%</li>
        <li>競品 B 印尼新代理協議，覆蓋 12 城市</li>
      </ul>
      <h4>③ 香港資助計劃</h4>
      <ul style="font-size:12px;margin:0;padding-left:16px;color:var(--text-2);line-height:1.8">
        <li>「BUD 專項基金」上限提高至 HK$700 萬</li>
        <li>「再工業化資助計劃」第三輪開放至 6 月底</li>
      </ul>
      <div class="bg-amber-50" style="margin-top:12px;padding:12px;border-radius:8px;border:1px solid #FCD34D">
        <div style="font-weight:700;color:#92400E;font-size:12px;margin-bottom:6px">🎯 對我司的 Action Items</div>
        <ol style="font-size:12px;color:#78350F;padding-left:18px;margin:0;line-height:1.7">
          <li>把握 BUD 基金上調紅利，本月內提交越南拓展申請；</li>
          <li>評估競品 A 越南產能對華南訂單的衝擊，預留價格緩衝 8%；</li>
          <li>申請「再工業化計劃」配套，將自動摺紙機列入產品線升級。</li>
        </ol>
      </div>
    </div>`,

  demoStock: () => `
    <div class="doc-frame">
      <div class="flex items-center justify-between mb-2">
        <div style="font-size:18px;font-weight:900;color:var(--tx-blue)">📦 Top 10 緊急補貨清單</div>
        <span class="doc-badge" style="background:#FEE2E2;color:#991B1B">2026/05/13 · 08:30 自動生成</span>
      </div>
      <div style="font-size:11px;color:var(--text-3);margin-bottom:8px">數據源：daily_stock.xlsx · 排序：缺口百分比降序</div>
      <table>
        <thead><tr><th>#</th><th>SKU</th><th>品名</th><th style="text-align:right">現存</th><th style="text-align:right">安全</th><th style="text-align:right">缺口%</th><th style="text-align:right">建議補貨</th></tr></thead>
        <tbody>
          <tr style="background:#FEE2E2"><td>1</td><td>SKU-A450</td><td>CNC 切紙機刀組</td><td style="text-align:right">2</td><td style="text-align:right">15</td><td style="text-align:right;color:#DC2626;font-weight:700">-87%</td><td style="text-align:right">25</td></tr>
          <tr style="background:#FEE2E2"><td>2</td><td>SKU-B981</td><td>主軸軸承</td><td style="text-align:right">8</td><td style="text-align:right">50</td><td style="text-align:right;color:#DC2626;font-weight:700">-84%</td><td style="text-align:right">80</td></tr>
          <tr style="background:#FEF3C7"><td>3</td><td>SKU-220</td><td>包裝紙箱</td><td style="text-align:right">120</td><td style="text-align:right">500</td><td style="text-align:right;color:#B45309;font-weight:700">-76%</td><td style="text-align:right">800</td></tr>
          <tr style="background:#FEF3C7"><td>4</td><td>SKU-FM</td><td>摺紙機馬達</td><td style="text-align:right">3</td><td style="text-align:right">12</td><td style="text-align:right;color:#B45309;font-weight:700">-75%</td><td style="text-align:right">20</td></tr>
          <tr><td>5</td><td>SKU-OIL</td><td>液壓油 5L</td><td style="text-align:right">15</td><td style="text-align:right">40</td><td style="text-align:right">-63%</td><td style="text-align:right">60</td></tr>
          <tr><td>6</td><td>SKU-M6</td><td>M6 螺絲組件</td><td style="text-align:right">350</td><td style="text-align:right">800</td><td style="text-align:right">-56%</td><td style="text-align:right">1200</td></tr>
          <tr><td>7</td><td>SKU-BLT</td><td>輸送帶</td><td style="text-align:right">4</td><td style="text-align:right">8</td><td style="text-align:right">-50%</td><td style="text-align:right">12</td></tr>
          <tr><td>8</td><td>SKU-MNL</td><td>用戶手冊（繁中）</td><td style="text-align:right">22</td><td style="text-align:right">40</td><td style="text-align:right">-45%</td><td style="text-align:right">60</td></tr>
          <tr><td>9</td><td>SKU-FUS</td><td>30A 保險絲</td><td style="text-align:right">28</td><td style="text-align:right">50</td><td style="text-align:right">-44%</td><td style="text-align:right">75</td></tr>
          <tr><td>10</td><td>SKU-LBL</td><td>出口認證標籤</td><td style="text-align:right">180</td><td style="text-align:right">300</td><td style="text-align:right">-40%</td><td style="text-align:right">450</td></tr>
        </tbody>
      </table>
      <div style="margin-top:8px;font-size:10px;color:var(--text-3);font-style:italic">🤖 Automation 每日 08:30 自動推送 · 紅色 = 嚴重缺口 (>80%) · 黃色 = 警戒</div>
    </div>`,

  demoMBA: () => `
    <div class="doc-frame">
      <div style="font-size:18px;font-weight:900;color:var(--tx-blue);margin-bottom:4px">📚 Case Brief · 數位化轉型案例</div>
      <div style="font-size:11px;color:var(--text-3);margin-bottom:10px">MBA · 800 字摘要 + 框架分析</div>
      <h4>核心衝突</h4>
      <p style="font-size:12px;color:var(--text-2);line-height:1.7;margin:0 0 12px">目標公司在亞洲市場面臨數位原生競爭者的快速侵蝕，傳統實體網絡與舊核心系統的轉型成本與速度取捨成為董事會核心議題。CEO 必須在保留高淨值客戶與爭取新生代用戶之間做出戰略選擇⋯</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div class="bg-blue-50" style="padding:10px;border-radius:8px"><div style="font-weight:700;color:#1D4ED8;font-size:12px;margin-bottom:4px">S · Strengths</div><ul style="font-size:11px;padding-left:14px;margin:0;color:var(--text-2);line-height:1.6"><li>規模優勢</li><li>跨境網絡</li><li>監管信任資本</li></ul></div>
        <div class="bg-rose-50" style="padding:10px;border-radius:8px"><div style="font-weight:700;color:#B91C1C;font-size:12px;margin-bottom:4px">W · Weaknesses</div><ul style="font-size:11px;padding-left:14px;margin:0;color:var(--text-2);line-height:1.6"><li>核心系統老化</li><li>固定成本佔比高</li><li>產品上線慢</li></ul></div>
        <div class="bg-emerald-50" style="padding:10px;border-radius:8px"><div style="font-weight:700;color:#15803D;font-size:12px;margin-bottom:4px">O · Opportunities</div><ul style="font-size:11px;padding-left:14px;margin:0;color:var(--text-2);line-height:1.6"><li>大灣區跨境</li><li>ESG 投資增長</li><li>AI 個人化</li></ul></div>
        <div class="bg-amber-50" style="padding:10px;border-radius:8px"><div style="font-weight:700;color:#92400E;font-size:12px;margin-bottom:4px">T · Threats</div><ul style="font-size:11px;padding-left:14px;margin:0;color:var(--text-2);line-height:1.6"><li>新牌照競爭</li><li>地緣不確定性</li><li>網絡安全成本</li></ul></div>
      </div>
      <h4 style="margin-top:12px">教授可能追問 · Talking Points</h4>
      <ol style="font-size:12px;color:var(--text-2);padding-left:16px;margin:0;line-height:1.8">
        <li><b>「為何不直接收購一家虛擬銀行？」</b> → 監管反壟斷 + 文化整合成本 > 自建</li>
        <li><b>「轉型期 ROE 壓力怎麼說服股東？」</b> → 用 5 年 NPV 模型 + 同業對標</li>
        <li><b>「ESG 與金融犯罪平衡？」</b> → 雙軌 KYC + 第三方 ESG Score</li>
      </ol>
    </div>`,

  demoForum: () => `
    <div class="doc-frame">
      <div style="font-size:18px;font-weight:900;color:var(--tx-blue);margin-bottom:4px">🎤 香港青年領袖論壇 · 籌備包</div>
      <div style="font-size:11px;color:var(--text-3);margin-bottom:10px">主題：AI 與大灣區創科 · 2026/05/20</div>
      <h4>① 開幕致辭（5 分鐘節選）</h4>
      <div class="bg-slate-50" style="padding:12px;border-radius:8px;font-size:12px;font-style:italic;color:var(--text-2);line-height:1.7;border-left:4px solid var(--tx-blue)">
        各位青年才俊、各位嘉賓：歡迎來到香港青年領袖論壇。正如特首在最新一份施政報告中所言：「香港的未來，繫於創新；而創新的未來，繫於青年。」⋯⋯今天我們聚焦 AI 與大灣區創科——這不僅是技術命題，更是世代命題⋯⋯
      </div>
      <h4 style="margin-top:12px">② 嘉賓 Bio</h4>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;font-size:11px">
        <div style="padding:8px;border-radius:8px;border:1px solid var(--border)"><b>嘉賓 A</b><br/>本地大學計算機系教授<br/>主理 AI 聯合實驗室</div>
        <div style="padding:8px;border-radius:8px;border:1px solid var(--border)"><b>嘉賓 B</b><br/>AI 視覺企業 VP<br/>智慧城市產品線負責人</div>
        <div style="padding:8px;border-radius:8px;border:1px solid var(--border)"><b>嘉賓 C</b><br/>科技園投資總監<br/>主管 AI / Web3 早期基金</div>
      </div>
      <h4 style="margin-top:12px">③ 流程建議</h4>
      <table>
        <thead><tr><th>時間</th><th>環節</th><th>備註</th></tr></thead>
        <tbody>
          <tr><td>14:00</td><td>簽到 + 茶點</td><td>30 min</td></tr>
          <tr><td>14:30</td><td>開幕致辭 + 嘉賓介紹</td><td>15 min</td></tr>
          <tr><td>14:45</td><td>主題演講 × 3</td><td>每位 20 min</td></tr>
          <tr><td>16:00</td><td>茶歇 ☕</td><td>20 min · 自由交流</td></tr>
          <tr><td>16:20</td><td>圓桌討論</td><td>40 min</td></tr>
          <tr><td>17:00</td><td>合照 + 散會</td><td>—</td></tr>
        </tbody>
      </table>
    </div>`,

  demoMemo: () => `
    <div class="doc-frame">
      <div class="flex items-center justify-between mb-2">
        <div style="font-size:18px;font-weight:900;color:var(--tx-blue)">📝 Weekly Memo · 公共交通機構</div>
        <span class="doc-badge" style="background:#E0E7FF;color:#3730A3">Week 19 · 自動生成</span>
      </div>
      <h4>① This Week's Highlights / 本週亮點</h4>
      <ul style="font-size:12px;padding-left:16px;margin:0;color:var(--text-2);line-height:1.7">
        <li>新訊號系統 Phase 3 切換成功，準點率 99.4%</li>
        <li>智能客服累計處理 12,800 諮詢，CSAT 4.6/5</li>
      </ul>
      <h4>② KPI Snapshot</h4>
      <table>
        <thead><tr><th>Metric</th><th style="text-align:right">Target</th><th style="text-align:right">Actual</th><th style="text-align:right">Δ</th></tr></thead>
        <tbody>
          <tr><td>準點率</td><td style="text-align:right">≥99.0%</td><td style="text-align:right">99.4%</td><td style="text-align:right;color:#059669">+0.4</td></tr>
          <tr><td>客訴處理時效（hr）</td><td style="text-align:right">≤24</td><td style="text-align:right">18.6</td><td style="text-align:right;color:#059669">-5.4</td></tr>
          <tr><td>項目進度（Phase 3）</td><td style="text-align:right">85%</td><td style="text-align:right">87%</td><td style="text-align:right;color:#059669">+2</td></tr>
        </tbody>
      </table>
      <h4>③ Issues &amp; Mitigation</h4>
      <ul style="font-size:12px;padding-left:16px;margin:0;color:var(--text-2);line-height:1.7">
        <li>某站升降機異響 — 已派維保隊週六夜班檢修</li>
        <li>客服語音識別粵語準確率 87% — 訓練數據增補中，目標 92%</li>
      </ul>
      <h4>④ Next Week Plan</h4>
      <ul style="font-size:12px;padding-left:16px;margin:0;color:var(--text-2);line-height:1.7">
        <li>Phase 3 切換驗收 + 跨部門 retro 會議</li>
        <li>新版 Mobile App 6.0 內測（預計 5/22 上線）</li>
      </ul>
    </div>`,

  demoIC: () => `
    <div class="doc-frame">
      <div style="font-size:18px;font-weight:900;color:var(--tx-blue);margin-bottom:4px">💼 Investment Committee Memo</div>
      <div style="font-size:11px;color:var(--text-3);margin-bottom:10px">Target: 目標公司（HK 大型科技股） · Source: 2025 AR + Prospectus</div>
      <h4>三年財務趨勢</h4>
      <table>
        <thead><tr><th>指標</th><th style="text-align:right">2023</th><th style="text-align:right">2024</th><th style="text-align:right">2025</th><th style="text-align:right">CAGR</th></tr></thead>
        <tbody>
          <tr><td>營收 (Bn)</td><td style="text-align:right">609</td><td style="text-align:right">660</td><td style="text-align:right">722</td><td style="text-align:right;color:#059669">8.9%</td></tr>
          <tr><td>毛利率</td><td style="text-align:right">48%</td><td style="text-align:right">52%</td><td style="text-align:right">54%</td><td style="text-align:right;color:#059669">+6pp</td></tr>
          <tr><td>ROE</td><td style="text-align:right">11%</td><td style="text-align:right">13%</td><td style="text-align:right">15%</td><td style="text-align:right;color:#059669">+4pp</td></tr>
          <tr><td>FCF (Bn)</td><td style="text-align:right">152</td><td style="text-align:right">185</td><td style="text-align:right">218</td><td style="text-align:right;color:#059669">19.7%</td></tr>
        </tbody>
      </table>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px">
        <div class="bg-rose-50" style="padding:10px;border-radius:8px"><div style="font-weight:700;color:#B91C1C;font-size:12px;margin-bottom:4px">⚠️ Top 3 風險</div><ul style="font-size:11px;padding-left:16px;margin:0;color:var(--text-2);line-height:1.6"><li>監管不確定性</li><li>廣告市場宏觀疲軟</li><li>政策變動</li></ul></div>
        <div class="bg-emerald-50" style="padding:10px;border-radius:8px"><div style="font-weight:700;color:#15803D;font-size:12px;margin-bottom:4px">🚀 Top 3 增長點</div><ul style="font-size:11px;padding-left:16px;margin:0;color:var(--text-2);line-height:1.6"><li>新業務商業化加速</li><li>AI Cloud 企業級放量</li><li>海外市場 27% YoY</li></ul></div>
      </div>
      <h4 style="margin-top:12px">同業估值對比</h4>
      <table>
        <thead><tr><th>公司</th><th style="text-align:right">P/E</th><th style="text-align:right">P/B</th><th style="text-align:right">EV/EBITDA</th></tr></thead>
        <tbody>
          <tr style="background:#DBEAFE"><td><b>目標公司</b></td><td style="text-align:right"><b>17.2</b></td><td style="text-align:right"><b>3.8</b></td><td style="text-align:right"><b>11.4</b></td></tr>
          <tr><td>同業 A</td><td style="text-align:right">14.5</td><td style="text-align:right">1.9</td><td style="text-align:right">8.2</td></tr>
          <tr><td>同業 B</td><td style="text-align:right">28.6</td><td style="text-align:right">4.2</td><td style="text-align:right">15.7</td></tr>
        </tbody>
      </table>
      <div class="bg-blue-50" style="padding:12px;border-radius:8px;border-left:4px solid var(--tx-blue);margin-top:12px">
        <div style="font-weight:700;font-size:12px;color:var(--tx-blue);margin-bottom:4px">Investment Thesis (200 字)</div>
        <p style="font-size:12px;color:var(--text-2);line-height:1.7;margin:0">目標公司在 AI 與新業務雙引擎拉動下，2025 年呈現「營收高個位數+利潤雙位數」剪刀差，毛利率改善的可持續性較強。當前 17.2× P/E 相對美股大型科技股折讓 35%，估值合理。建議 <b style="color:var(--tx-blue)">OVERWEIGHT</b>，12 個月目標價基於 SOTP 估算。</p>
      </div>
    </div>`,

  demoSFC: () => `
    <div class="doc-frame">
      <div style="font-size:18px;font-weight:900;color:var(--tx-blue);margin-bottom:4px">⚖️ 監管動態雙語簡報 · W18-W19</div>
      <div style="font-size:11px;color:var(--text-3);margin-bottom:10px">範圍：SFC · HKEX · 內地證監會 · 過去 14 天</div>
      <div style="display:flex;flex-direction:column;gap:8px">
        <div class="bg-rose-50" style="padding:12px;border-radius:8px;border-left:4px solid #DC2626">
          <div class="flex items-center gap-2 mb-2"><span class="doc-badge" style="background:#FEE2E2;color:#991B1B">CRITICAL</span><span style="font-size:11px;color:var(--text-3)">2026/05/09 · SFC</span></div>
          <div style="font-weight:700;font-size:13px">Type 9 牌照新增 ESG 披露要求</div>
          <div style="font-size:12px;color:var(--text-2);margin-top:4px">所有 AUM ≥ 8 億的資管機構需於 2026/Q4 提交 ESG 整合報告</div>
        </div>
        <div class="bg-amber-50" style="padding:12px;border-radius:8px;border-left:4px solid #D97706">
          <div class="flex items-center gap-2 mb-2"><span class="doc-badge" style="background:#FEF3C7;color:#92400E">HIGH</span><span style="font-size:11px;color:var(--text-3)">2026/05/07 · HKEX</span></div>
          <div style="font-weight:700;font-size:13px">虛擬資產交易新規生效</div>
          <div style="font-size:12px;color:var(--text-2);margin-top:4px">合資格客戶門檻調整為流動資產 HK$8M+</div>
        </div>
        <div class="bg-blue-50" style="padding:12px;border-radius:8px;border-left:4px solid var(--tx-blue)">
          <div class="flex items-center gap-2 mb-2"><span class="doc-badge" style="background:#DBEAFE;color:#1E40AF">MEDIUM</span><span style="font-size:11px;color:var(--text-3)">2026/05/05 · 證監會</span></div>
          <div style="font-weight:700;font-size:13px">內地公募基金跨境結算優化</div>
          <div style="font-size:12px;color:var(--text-2);margin-top:4px">T+1 結算試點擴容至 ETF 類產品</div>
        </div>
      </div>
      <div style="background:#0F172A;color:#E2E8F0;padding:12px;border-radius:8px;margin-top:12px">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px">✅ 立即行動 Checklist</div>
        <ol style="font-size:12px;padding-left:18px;margin:0;line-height:1.7;color:#CBD5E1">
          <li>Compliance 7 天內排查 Type 9 ESG 模板</li>
          <li>產品部更新虛擬資產客戶適當性問卷</li>
          <li>清算組評估 T+1 對 ETF 套利策略影響</li>
        </ol>
      </div>
    </div>`,

  demoRecap: () => `
    <div class="doc-frame">
      <div class="flex items-center justify-between mb-2">
        <div style="font-size:18px;font-weight:900;color:var(--tx-blue)">📊 Daily Recap · 客戶 #A007</div>
        <span class="doc-badge" style="background:#E0E7FF;color:#3730A3">2026/05/13 · 16:30 港股盤後</span>
      </div>
      <table>
        <thead><tr><th>持倉</th><th style="text-align:right">數量</th><th style="text-align:right">收盤</th><th style="text-align:right">日漲跌</th><th style="text-align:right">未實現損益%</th><th>異動</th></tr></thead>
        <tbody>
          <tr style="background:#FEE2E2"><td>科技股 A</td><td style="text-align:right">200</td><td style="text-align:right">478.20</td><td style="text-align:right;color:#DC2626;font-weight:700">-3.8%</td><td style="text-align:right">+12.4%</td><td>⚠️</td></tr>
          <tr><td>科技股 B</td><td style="text-align:right">500</td><td style="text-align:right">82.15</td><td style="text-align:right;color:#DC2626">-1.2%</td><td style="text-align:right">+5.6%</td><td>—</td></tr>
          <tr style="background:#D1FAE5"><td>互聯網股 C</td><td style="text-align:right">300</td><td style="text-align:right">142.80</td><td style="text-align:right;color:#059669;font-weight:700">+4.5%</td><td style="text-align:right">+18.9%</td><td>⚠️</td></tr>
          <tr><td>醫藥股 D</td><td style="text-align:right">2000</td><td style="text-align:right">12.36</td><td style="text-align:right">-0.8%</td><td style="text-align:right">-3.2%</td><td>—</td></tr>
        </tbody>
      </table>
      <div class="bg-amber-50" style="padding:10px;border-radius:8px;border:1px solid #FCD34D;margin-top:10px">
        <div style="font-weight:700;font-size:12px;color:#92400E;margin-bottom:4px">📰 異動股新聞摘要</div>
        <div style="font-size:12px;color:var(--text-2);margin-bottom:4px"><b>科技股 A −3.8%：</b>市場擔憂業務季度增速放緩，南向資金淨流出。建議：觀察月底業績指引，暫不加倉。</div>
        <div style="font-size:12px;color:var(--text-2)"><b>互聯網股 C +4.5%：</b>核心業務 Q1 訂單同比 +18%，超預期；外資機構上調目標價。建議：可考慮逢高鎖定 30% 利潤。</div>
      </div>
    </div>`,

  demoERBStudent: () => `
    <div class="doc-frame">
      <div style="font-size:18px;font-weight:900;color:var(--tx-blue);margin-bottom:4px">🎓 學員結業包 · #ERB-2026-0238</div>
      <div style="font-size:11px;color:var(--text-3);margin-bottom:10px">課程：銀髮族健康護理員 · 出席率 96% · 考核 88 分</div>
      <h4>① 結業評語（150 字）</h4>
      <div class="bg-slate-50" style="padding:12px;border-radius:8px;font-size:12px;color:var(--text-2);line-height:1.7;border-left:4px solid var(--tx-blue)">
        該學員在為期 12 週的護理員課程中表現優異。出勤穩定，在「長者跌倒預防」與「失智症照護」兩個單元獲得導師高度評價。實習階段於 NGO 長者中心展現耐心與同理心，獲服務對象正面回饋。建議下一階段聚焦進階藥物管理與緊急應變，並考取「註冊護理員 II」資格。
      </div>
      <h4 style="margin-top:12px">② 推薦信（中英對照節選）</h4>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:11px">
        <div class="bg-blue-50" style="padding:10px;border-radius:8px">
          <div style="font-weight:700;color:#1D4ED8;margin-bottom:4px">致未來僱主：</div>
          <p style="color:var(--text-2);line-height:1.6;margin:0">本機構誠摯推薦該學員。她於我們再培訓計劃中展現了卓越的學習態度與職業素養，是長者護理崗位的理想人選⋯⋯</p>
        </div>
        <div class="bg-emerald-50" style="padding:10px;border-radius:8px">
          <div style="font-weight:700;color:#15803D;margin-bottom:4px">To Whom It May Concern:</div>
          <p style="color:var(--text-2);line-height:1.6;margin:0">We are pleased to recommend this graduate, who has demonstrated outstanding commitment and professionalism throughout our retraining programme...</p>
        </div>
      </div>
      <h4 style="margin-top:12px">③ 下一步學習建議</h4>
      <ol style="font-size:12px;padding-left:18px;margin:0;color:var(--text-2);line-height:1.7">
        <li>報考「註冊護理員 II」資格認證</li>
        <li>進修「失智症進階照護」短期課程</li>
        <li>加入「銀髮服務專業人員協會」拓展行業網絡</li>
      </ol>
      <div style="margin-top:8px;font-size:10px;color:var(--text-3);font-style:italic">📂 此為批量生成的學員結業包之一 · 全部存於 D:\\ERB\\output\\</div>
    </div>`,

  demoFunding: () => `
    <div class="doc-frame">
      <div style="font-size:18px;font-weight:900;color:var(--tx-blue);margin-bottom:4px">💰 政府資助計劃匹配</div>
      <div style="font-size:11px;color:var(--text-3);margin-bottom:10px">服務對象：中年女性再就業 · 已過濾 2026 年最新資助</div>
      <table>
        <thead><tr><th>計劃名稱</th><th>主管</th><th style="text-align:right">最高資助</th><th>截止日</th><th>核心要求</th></tr></thead>
        <tbody>
          <tr style="background:#D1FAE5"><td><b>「家庭友善職場」資助</b></td><td>勞工處</td><td style="text-align:right">HK$80 萬</td><td>2026/06/30</td><td>須有 ≥30 名女性受益人</td></tr>
          <tr style="background:#D1FAE5"><td><b>新型 ERB Plus 補貼</b></td><td>ERB</td><td style="text-align:right">HK$120 萬</td><td>2026/07/15</td><td>本機構已資格符合</td></tr>
          <tr><td>創科局「再就業科技」</td><td>創科局</td><td style="text-align:right">HK$50 萬</td><td>2026/08/01</td><td>須含數位技能模組</td></tr>
          <tr><td>社署「家友共融」</td><td>社署</td><td style="text-align:right">HK$35 萬</td><td>2026/06/15</td><td>非牟利機構限定</td></tr>
        </tbody>
      </table>
      <h4 style="margin-top:12px">📝 申請書草擬：ERB Plus（最匹配）</h4>
      <div class="bg-slate-50" style="padding:12px;border-radius:8px;font-size:12px;color:var(--text-2);line-height:1.7;border-left:4px solid var(--tx-blue);margin-bottom:8px">
        <b>項目背景：</b>香港 45-59 歲女性勞動力參與率僅 56%，遠低於 OECD 平均的 71%。本機構過去三年累計培訓 1,240 名中年女性學員，就業率達 78%，明顯高於同業平均。本次申請延伸至「銀髮看護 + 數位賦能」雙軌課程⋯
      </div>
      <div class="bg-slate-50" style="padding:12px;border-radius:8px;font-size:12px;color:var(--text-2);line-height:1.7;border-left:4px solid #059669">
        <b>預期成效：</b>12 個月內培訓 240 名學員，目標就業率 ≥75%、起薪中位數 HK$16,500、3 個月留任率 ≥80%。將透過 KPI 月報、學員追蹤資料庫與第三方就業核實機制保證透明問責⋯
      </div>
    </div>`,

  demoERBMonthly: () => `
    <div class="doc-frame">
      <div style="font-size:18px;font-weight:900;color:var(--tx-blue);margin-bottom:4px">📊 ERB 月度成效報告 · 2026/04</div>
      <div style="font-size:11px;color:var(--text-3);margin-bottom:10px">機構：NGO 培訓中心 · 自動聚合 · 政府標準格式</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px">
        <div class="bg-blue-50" style="padding:10px;border-radius:8px;text-align:center"><div style="font-size:24px;font-weight:900;color:#1D4ED8">12</div><div style="font-size:10px;color:var(--text-2)">開班數</div></div>
        <div class="bg-emerald-50" style="padding:10px;border-radius:8px;text-align:center"><div style="font-size:24px;font-weight:900;color:#15803D">186</div><div style="font-size:10px;color:var(--text-2)">結業人數</div></div>
        <div class="bg-purple-50" style="padding:10px;border-radius:8px;text-align:center"><div style="font-size:24px;font-weight:900;color:#7E22CE">94.2%</div><div style="font-size:10px;color:var(--text-2)">出席率</div></div>
        <div class="bg-amber-50" style="padding:10px;border-radius:8px;text-align:center"><div style="font-size:24px;font-weight:900;color:#B45309">78%</div><div style="font-size:10px;color:var(--text-2)">3 月就業率</div></div>
      </div>
      <h4>學員心聲摘錄</h4>
      <div style="display:flex;flex-direction:column;gap:4px">
        <div class="bg-slate-50" style="padding:8px;border-radius:6px;font-size:12px;font-style:italic;color:var(--text-2)">「課程實用，導師有耐心，重新找到工作信心。」— 學員 #048，48 歲，護理員</div>
        <div class="bg-slate-50" style="padding:8px;border-radius:6px;font-size:12px;font-style:italic;color:var(--text-2)">「實習機會直接幫我入職，太感激了。」— 學員 #112，52 歲，看護助理</div>
        <div class="bg-slate-50" style="padding:8px;border-radius:6px;font-size:12px;font-style:italic;color:var(--text-2)">「Excel 班讓我重返辦公室。」— 學員 #093，46 歲，文員</div>
        <div class="bg-slate-50" style="padding:8px;border-radius:6px;font-size:12px;font-style:italic;color:var(--text-2)">「同學間互相支持，比想像中更珍貴。」— 學員 #145，50 歲，社區大使</div>
        <div class="bg-slate-50" style="padding:8px;border-radius:6px;font-size:12px;font-style:italic;color:var(--text-2)">「希望有進階課程繼續成長。」— 學員 #167，47 歲，幼兒照顧員</div>
      </div>
      <div style="margin-top:8px;font-size:10px;color:var(--text-3);font-style:italic">🤖 每月 1 日 09:00 自動生成，已附 Word + PDF 匯出</div>
    </div>`,

  demoAudit: () => `
    <div class="doc-frame">
      <div style="font-size:18px;font-weight:900;color:var(--tx-blue);margin-bottom:4px">🔍 Legacy 系統審計報告</div>
      <div style="font-size:11px;color:var(--text-3);margin-bottom:10px">Target: billing_system/ · 12 年舊代碼 · 後端 + Web</div>
      <h4>模組依賴圖（Mermaid）</h4>
      <pre style="font-size:11px;background:#0F172A;color:#86EFAC;padding:12px;border-radius:8px;overflow-x:auto;margin:0">graph LR
  WebUI[Web UI · 老 Web] --&gt; Auth[Auth Module]
  WebUI --&gt; Bill[Billing Core · 後端]
  Bill --&gt; DB[(關聯式資料庫)]
  Bill --&gt; Pay[支付閘道]
  Pay --&gt; SMS[SMS Notify · Legacy]
  Auth -.weak.-&gt; Session[Session Mgr]
  style Bill fill:#fee2e2
  style DB fill:#fef3c7</pre>
      <h4>⚠️ Top 5 風險清單</h4>
      <table>
        <thead><tr><th>風險</th><th>位置</th><th style="text-align:right">Severity</th></tr></thead>
        <tbody>
          <tr><td>SQL Injection（無 PreparedStatement）</td><td>BillingDAO:142</td><td style="text-align:right"><span class="doc-badge" style="background:#FEE2E2;color:#991B1B">Critical</span></td></tr>
          <tr><td>硬編碼 DB 密碼</td><td>config:18</td><td style="text-align:right"><span class="doc-badge" style="background:#FEE2E2;color:#991B1B">Critical</span></td></tr>
          <tr><td>過期 library</td><td>依賴清單</td><td style="text-align:right"><span class="doc-badge" style="background:#FEF3C7;color:#92400E">High</span></td></tr>
          <tr><td>Session 無 HttpOnly / Secure flag</td><td>SessionMgr:67</td><td style="text-align:right"><span class="doc-badge" style="background:#FEF3C7;color:#92400E">High</span></td></tr>
          <tr><td>Cyclomatic Complexity > 25</td><td>BillingCore</td><td style="text-align:right"><span class="doc-badge" style="background:#DBEAFE;color:#1E40AF">Medium</span></td></tr>
        </tbody>
      </table>
      <h4>🛣️ 重構路線圖 + CodeBuddy Prompt</h4>
      <div style="display:flex;flex-direction:column;gap:6px">
        <div class="bg-emerald-50" style="padding:10px;border-radius:8px;border-left:4px solid #059669;font-size:12px"><b>Quick Win (2 週)：</b>抽取 DB 密碼到環境變數 → CB Prompt：<code style="color:var(--tx-blue);background:#fff;padding:1px 4px;border-radius:3px">「將 config 中所有硬編碼憑證遷移至 .env，加入 dotenv 載入器」</code></div>
        <div class="bg-amber-50" style="padding:10px;border-radius:8px;border-left:4px solid #D97706;font-size:12px"><b>Medium (1-2 月)：</b>SQL 全面 PreparedStatement 化 → CB Prompt：<code style="color:var(--tx-blue);background:#fff;padding:1px 4px;border-radius:3px">「掃描 BillingDAO，將所有 String 拼接 SQL 改寫為 PreparedStatement」</code></div>
        <div class="bg-blue-50" style="padding:10px;border-radius:8px;border-left:4px solid var(--tx-blue);font-size:12px"><b>Long-term (Q3-Q4)：</b>後端框架升級 + 微服務化重構</div>
      </div>
    </div>`,

  demoCompare: () => `
    <div class="doc-frame">
      <div style="font-size:18px;font-weight:900;color:var(--tx-blue);margin-bottom:4px">⚖️ 三地隱私法對照表 · 2026 版</div>
      <div style="font-size:11px;color:var(--text-3);margin-bottom:10px">PDPO (HK) · GDPR (EU) · 個保法 (PRC)</div>
      <table>
        <thead><tr><th>面向</th><th>🇭🇰 PDPO</th><th>🇪🇺 GDPR</th><th>🇨🇳 個保法</th></tr></thead>
        <tbody>
          <tr><td>個人資料定義</td><td>第 2 條</td><td>Art.4(1)</td><td>第 4 條</td></tr>
          <tr><td>跨境傳輸</td><td>第 33 條（PCPD 指引）</td><td>Art.44-49（SCC）</td><td>第 38-39 條</td></tr>
          <tr><td>同意機制</td><td>明確、知情、可撤回</td><td>明確、特定</td><td>單獨同意 + 書面</td></tr>
          <tr style="background:#FEE2E2"><td><b>違規罰則上限</b></td><td>HK$1M + 2 年監禁</td><td>€20M 或全球年收 4%</td><td>5,000 萬 RMB 或上年收 5%</td></tr>
          <tr><td>DPO / 負責人</td><td>建議</td><td>強制（特定情況）</td><td>強制（達門檻）</td></tr>
        </tbody>
      </table>
      <div style="background:#0F172A;color:#E2E8F0;padding:12px;border-radius:8px;margin-top:12px">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px">✅ 跨境金融科技 Action Items</div>
        <ol style="font-size:12px;padding-left:18px;margin:0;line-height:1.7;color:#CBD5E1">
          <li>2026 Q3 前完成 SCC + 安全評估雙軌備案</li>
          <li>更新隱私政策，三地版本獨立維護</li>
          <li>指派 GDPR DPO，並登記內地個人資料保護負責人</li>
          <li>建立資料分級標籤（敏感 / 一般 / 公開），自動路由</li>
          <li>每季演練資料外洩通報流程，72 小時為紅線</li>
        </ol>
      </div>
    </div>`,

  demoCVE: () => `
    <div class="doc-frame">
      <div class="flex items-center justify-between mb-2">
        <div style="font-size:18px;font-weight:900;color:var(--tx-blue)">🛡️ 威脅情報日報</div>
        <span class="doc-badge" style="background:#FEE2E2;color:#991B1B">2026/05/13 · 已過濾本司技術棧</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div class="bg-rose-50" style="padding:12px;border-radius:8px;border-left:4px solid #DC2626">
          <div class="flex items-center justify-between mb-2"><span class="doc-badge" style="background:#991B1B;color:#FFF">CRITICAL · 9.8</span><span style="font-size:10px;color:var(--text-3)">CVE-2026-3142</span></div>
          <div style="font-weight:700;font-size:13px">主流防火牆 SSL VPN RCE ⚠️</div>
          <div style="font-size:12px;color:var(--text-2);margin-top:4px">未驗證的遠端代碼執行，立即升級。</div>
        </div>
        <div class="bg-rose-50" style="padding:12px;border-radius:8px;border-left:4px solid #DC2626">
          <div class="flex items-center justify-between mb-2"><span class="doc-badge" style="background:#991B1B;color:#FFF">CRITICAL · 9.1</span><span style="font-size:10px;color:var(--text-3)">CVE-2026-2987</span></div>
          <div style="font-weight:700;font-size:13px">關聯式資料庫邏輯複製漏洞 ⚠️</div>
          <div style="font-size:12px;color:var(--text-2);margin-top:4px">影響多版本，patch 已發布。</div>
        </div>
        <div class="bg-amber-50" style="padding:12px;border-radius:8px;border-left:4px solid #D97706">
          <div class="flex items-center justify-between mb-2"><span class="doc-badge" style="background:#FEF3C7;color:#92400E">HIGH · 8.2</span><span style="font-size:10px;color:var(--text-3)">HKCERT-2026-0089</span></div>
          <div style="font-weight:700;font-size:13px">PCPD 通告：醫療業勒索軟體攻擊潮</div>
          <div style="font-size:12px;color:var(--text-2);margin-top:4px">本月已 3 宗本港案例，建議檢視離線備份策略。</div>
        </div>
        <div class="bg-amber-50" style="padding:12px;border-radius:8px;border-left:4px solid #D97706">
          <div class="flex items-center justify-between mb-2"><span class="doc-badge" style="background:#FEF3C7;color:#92400E">HIGH · 7.5</span><span style="font-size:10px;color:var(--text-3)">CVE-2026-3015</span></div>
          <div style="font-weight:700;font-size:13px">主流雲服務 預簽 URL 過期繞過</div>
          <div style="font-size:12px;color:var(--text-2);margin-top:4px">需更新 SDK 至最新版本。</div>
        </div>
        <div class="bg-blue-50" style="padding:12px;border-radius:8px;border-left:4px solid var(--tx-blue)">
          <div class="flex items-center justify-between mb-2"><span class="doc-badge" style="background:#DBEAFE;color:#1E40AF">MEDIUM · 6.4</span><span style="font-size:10px;color:var(--text-3)">主流安全媒體</span></div>
          <div style="font-weight:700;font-size:13px">新型釣魚工具包針對港澳銀行客戶</div>
          <div style="font-size:12px;color:var(--text-2);margin-top:4px">利用偽造短信 + 二維碼登入頁，建議推送內部反釣魚通告。</div>
        </div>
        <div class="bg-blue-50" style="padding:12px;border-radius:8px;border-left:4px solid var(--tx-blue)">
          <div class="flex items-center justify-between mb-2"><span class="doc-badge" style="background:#DBEAFE;color:#1E40AF">MEDIUM · 5.9</span><span style="font-size:10px;color:var(--text-3)">CVE-2026-2890</span></div>
          <div style="font-weight:700;font-size:13px">Web 伺服器 HTTP/3 解析記憶體洩漏</div>
          <div style="font-size:12px;color:var(--text-2);margin-top:4px">非緊急，下個維護窗口處理。</div>
        </div>
      </div>
      <div style="margin-top:8px;font-size:10px;color:var(--text-3);font-style:italic">🤖 每工作日 08:00 自動推送 · 已根據本司技術棧過濾</div>
    </div>`
};

/* ========== 共用 render util ========== */
function tagClass(t){return t==='local'?'local':t==='web'?'web':'auto'}
function tagIcon(t){return t==='local'?'📁':t==='web'?'🌐':'⏰'}

function renderTopNav(currentId){
  const current = SESSIONS.find(s=>s.id===currentId);
  const chips = SESSIONS.map(s=>`
    <a href="session-${s.id}.html" class="chip${s.id===currentId?' active':''}">
      <span class="chip-num">${s.no}</span>${s.name}
    </a>`).join('');
  return `
    <div class="topnav">
      <div class="topnav-inner">
        <div class="brand">
          <img class="brand-logo-img" src="assets/codebuddy_icon.png" alt="CodeBuddy" />
          <div>
            <div class="brand-name">CodeBuddy</div>
            <div class="brand-sub">Work Mode · 騰訊 CSIG</div>
          </div>
        </div>
        <div class="chip-nav-wrap">
          <button class="chip-nav-toggle" type="button" onclick="toggleChipNav(this)" aria-expanded="false">
            <span class="chip chip-current">
              <span class="chip-num">${current.no}</span>${current.name}
            </span>
            <span class="chip-toggle-label">切換場次</span>
            <svg class="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </button>
          <div class="chip-nav-dropdown" id="chip-nav-dropdown">${chips}</div>
        </div>
        <a href="index.html" class="back-home" title="返回首頁" aria-label="返回首頁">←</a>
      </div>
    </div>`;
}

function toggleChipNav(btn){
  const wrap = btn.parentElement;
  const isOpen = wrap.classList.toggle('open');
  btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  if(isOpen){
    setTimeout(()=>{
      document.addEventListener('click', closeChipNavOnOutside, {once:true});
    },0);
  }
}
function closeChipNavOnOutside(e){
  const wrap = document.querySelector('.chip-nav-wrap');
  if(wrap && !wrap.contains(e.target)){
    wrap.classList.remove('open');
    const btn = wrap.querySelector('.chip-nav-toggle');
    if(btn) btn.setAttribute('aria-expanded','false');
  }else if(wrap){
    document.addEventListener('click', closeChipNavOnOutside, {once:true});
  }
}

function renderSessionPage(id){
  const s = SESSIONS.find(x=>x.id===id);
  return `
    ${renderTopNav(id)}
    <main class="container fade-in" style="padding-bottom:48px">
      <div class="session-header">
        <span class="num-tag">場次 ${s.no}</span>
        <h1>${s.name}</h1>
        <div class="en">${s.en}</div>
        <p class="profile">${s.profile}</p>
        <div class="tag-cloud">${s.industries.map(t=>`<span class="industry-tag">${t}</span>`).join('')}</div>
      </div>
      <div class="cases-grid">
        ${s.cases.map(c=>`
          <article class="case-card">
            <div class="case-head">
              <span class="case-tag ${tagClass(c.tag)}">${tagIcon(c.tag)} ${c.tagLabel}</span>
              <span class="case-id">#${c.id}</span>
            </div>
            <h3>${c.title}</h3>
            <div class="case-role">👤 ${c.role}</div>
            <p class="case-pain">${c.pain}</p>
            <details style="margin-bottom:10px">
              <summary>
                <div class="disclosure">
                  <span>📋 Prompt（點擊展開）</span>
                  <svg class="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
                </div>
              </summary>
              <div class="prompt-wrap">
                <pre class="prompt-box">${c.prompt.replace(/</g,'&lt;')}</pre>
                <button class="copy-btn" onclick="copyPrompt(this)" data-prompt="${encodeURIComponent(c.prompt)}">📋 複製</button>
              </div>
            </details>
            <details>
              <summary>
                <div class="disclosure primary">
                  <span>📊 查看執行成果樣本</span>
                  <svg class="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
                </div>
              </summary>
              <div class="demo-wrap">${DEMOS[c.outcome]?DEMOS[c.outcome]():'<div style="padding:20px;text-align:center;color:var(--text-3);font-size:13px">樣本準備中⋯</div>'}</div>
            </details>
          </article>`).join('')}
      </div>
    </main>
    ${renderTipsAndFooter()}
  `;
}

function renderTipsAndFooter(){
  return `
    <section class="scen-section" id="scenarios">
      <div class="container">
        <h2 class="sec-h2">CodeBuddy Work Mode 日常使用場景庫</h2>
        <p class="sec-sub">5 個日常 + 5 個職場 · 共 10 個只有 AI Agent 才做得到的場景</p>
        <div class="scen-cat-tabs" id="scen-cat-tabs"></div>
        <div class="scen-grid" id="scen-grid"></div>
      </div>
    </section>
    <section class="hyd-section" id="hydrogen">
      <div class="container">
        <div class="hyd-eyebrow">⚡ 氫能週限定 · Hydrogen Week Special</div>
        <h2 class="sec-h2">氫能產業 AI Agent 場景</h2>
        <p class="sec-sub">3 個直接服務本次氫能週主題的 Agent 應用 · 同樣含 Prompt、時間與難度</p>
        <div class="scen-grid" id="hyd-grid"></div>
      </div>
    </section>
    <footer>
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand" style="margin-bottom:12px">
              <img class="brand-logo-img" src="assets/codebuddy_icon.png" alt="CodeBuddy" />
              <div>
                <div style="font-weight:700;font-size:20px;color:var(--text);line-height:1.1">CodeBuddy</div>
                <div style="font-size:13px;color:var(--text-3)">Work Mode</div>
              </div>
            </div>
            <p class="desc">企業級 AI Agent 工作平台 — 把 LLM 嵌進你的真實工作流，讀檔、查網、自動化、出圖、出文檔。</p>
            <a href="#" class="btn btn-primary">立即試用 CodeBuddy Work Mode →</a>
          </div>
          <div class="right">
            <h5>演示聯絡</h5>
            <div class="name">Kelven Huang</div>
            <div class="role">騰訊 CSIG · 港澳業務</div>
            <div class="copy">© 2026 氫能週 AI Workshop · CodeBuddy Work Mode Use Case Showcase</div>
          </div>
        </div>
      </div>
    </footer>
  `;
}

function copyPrompt(btn){
  const txt = decodeURIComponent(btn.dataset.prompt);
  navigator.clipboard.writeText(txt).then(()=>{
    const orig = btn.innerHTML;
    btn.innerHTML = '✅ 已複製';
    btn.classList.add('copied');
    setTimeout(()=>{btn.innerHTML = orig; btn.classList.remove('copied')}, 1800);
  });
}

/* ========== 普通人場景庫 · 10 個只有 AI Agent 才做得到 ========== */
const SCEN_CATEGORIES = [
  {id:'all', icon:'✨', label:'全部'},
  {id:'work', icon:'💼', label:'Work · 職場與專業'},
  {id:'daily', icon:'🏠', label:'Daily Life · 家庭與日常'},
  {id:'lifestyle', icon:'✈️', label:'Lifestyle · 旅遊休閒健康'},
  {id:'growth', icon:'📚', label:'Growth · 學習與成長'}
];

const SCENARIOS = [
  // === Daily Life · 家庭與日常 ===
  {
    no:'01', cat:'daily', icon:'✉️', accent:'#FFD93D',
    title:'一鍵生成可離線打開的精美邀請卡',
    desc:'告訴 Agent 主題、收件人、日期，幾分鐘內它把一張完整版型的單檔 HTML 邀請卡寫進你電腦資料夾，雙擊離線可用、可印可截圖分享。',
    agentOnly:'Agent 直接把可離線打開的單檔 HTML 寫進你指定的本地路徑，含背景圖示、字體、配色全內聯，雙擊即可在瀏覽器列印或截圖；不需要上傳下載、不需要任何雲端工具。',
    capabilities:['本地寫檔','HTML 設計排版','離線可用'],
    time:'~3 min', level:'beginner', levelLabel:'入門',
    prompt:`幫我做一張女兒 7 歲生日派對邀請卡：
- 主題：太空探險
- 日期：2026/06/14 下午 3 點
- 地點：家中
- 邀請對象：8 位小朋友 + 家長

風格要可愛、用太空配色（紫 + 藍 + 黃星星）。
輸出單檔 HTML 到 D:\\Invites\\birthday.html（背景圖示、字體、CSS 全部內聯），雙擊即可在瀏覽器打開列印或截圖發朋友圈。繁體中文。`
  },

  // === Lifestyle · 旅遊休閒健康 ===
  {
    no:'02', cat:'lifestyle', icon:'🗺️', accent:'#FF6B9D',
    title:'整合即時航班/天氣/餐廳的旅行行程單',
    desc:'告訴 Agent 目的地與喜好，它即時抓取航班動態、未來幾日天氣、餐廳訂位資訊，多步驟編排出一份逐項時間表 PDF，存進你電腦可印可帶上飛機。',
    agentOnly:'Agent 自主串接多個即時資料源（航班 API、天氣 API、餐廳訂位平台、地圖路線），把跨工具查到的結果整合成一份結構化 PDF 寫到本地；十多個步驟一次跑完，期間還會自動回頭驗證票價與訂位狀態。',
    capabilities:['即時抓網','多源整合','多步編排','本地寫 PDF'],
    time:'~4 min', level:'intermediate', levelLabel:'進階',
    prompt:`幫我做一份「香港 → 台北 3 日 2 晚」週末行程：
- 出行：5/30（六）早班機，6/1（一）下午機
- 喜好：文青咖啡店、夜市、書店；不愛擁擠景點
- 預算：HK$6,000 / 人（連機票）

請執行以下步驟：
① 即時查詢 5/30 香港 → 台北 早班機的具體航班、票價、剩餘座位
② 抓取 5/30–6/1 台北每日天氣預報，雨天行程做替代方案
③ 為每日逐項排程（早 / 午 / 晚 + 上 / 下午），含交通方式與分鐘級時間
④ 推薦並查詢 3 間必訂餐廳的訂位方式（電話 / 線上 / LINE）與當前可訂時段
⑤ 整合輸出 PDF 行程單到 D:\\Trips\\taipei_3d.pdf，A4 直印，含 QR Code 連到地圖路線
繁體中文。`
  },
  {
    no:'03', cat:'lifestyle', icon:'🏃', accent:'#6BCB77',
    title:'寫進日曆 + 每日定時提醒的訓練計劃',
    desc:'說出你的目標，Agent 不只生成 PDF 訓練表，還會把每天的訓練自動同步到你的系統日曆，並設定每日定時推送提醒，後台跑完整 4 週。',
    agentOnly:'Agent 把訓練計劃寫進本地 PDF 後，還會主動呼叫日曆 API 把每日訓練排程寫入你的系統日曆，並設定每天定時觸發提醒；4 週期間在後台運行，無需你重複操作。',
    capabilities:['日曆 API 寫入','定時觸發','後台運行','本地寫 PDF'],
    time:'~3 min', level:'intermediate', levelLabel:'進階',
    prompt:`我從零開始想跑步，目標 4 週後能不間斷跑 5 公里。
- 我 35 歲，沒運動習慣
- 一週可跑 3 次（週二 / 週四 / 週六）
- 偏好早上 7:00 訓練

請執行：
① 設計 4 週日曆式訓練計劃（每天的距離 / 配速 / 跑走交替時間）
② 輸出可列印 PDF 到 D:\\Run\\plan_4w.pdf，A4 一張貼冰箱
③ 把每天的訓練排程寫入我的系統日曆（事件名稱、時長、地點欄位填家附近公園）
④ 為每個訓練日早上 6:30 設定推送提醒（含當天訓練重點）
⑤ 設定一個每週日 20:00 的定時任務，自動回顧上週完成度並調整下週強度
繁體中文。`
  },

  // === Growth · 學習與成長 ===
  {
    no:'04', cat:'growth', icon:'🃏', accent:'#9B72CB',
    title:'帶 localStorage 進度的互動學習卡網頁',
    desc:'說出主題（歷史朝代 / 醫學名詞 / 英文單字），Agent 把一個含翻面、洗牌、已掌握標記、跨會話進度儲存的單檔 HTML 學習卡網頁寫進你電腦。',
    agentOnly:'Agent 寫出完整的 HTML + CSS + JavaScript 互動程式碼，含 localStorage 邏輯讓你下次打開仍保留學習進度；整套網頁壓進單檔，全部寫到你本地路徑，離線可用、可備份、可分享給孩子。',
    capabilities:['寫互動 JS','localStorage 邏輯','本地寫 HTML','離線可用'],
    time:'~4 min', level:'beginner', levelLabel:'入門',
    prompt:`幫我做一套「中國歷代王朝」學習卡：
① 30 張卡，正面是朝代名 + 起訖年份，背面是建立者 / 都城 / 一句歷史定位
② 可在瀏覽器點擊翻面
③ 可標「已掌握 / 待複習」並儲存到 localStorage（下次打開保留進度）
④ 可一鍵洗牌
⑤ 加一個學習進度條，顯示已掌握比例
⑥ 風格：書卷氣米白 + 深棕字

整套寫成單檔 HTML（CSS / JS 全內聯）輸出到 D:\\Study\\flashcards.html，雙擊可用、可離線、可備份。繁體中文。`
  },
  {
    no:'05', cat:'growth', icon:'📖', accent:'#FFD93D',
    title:'讀本地長文 → 寫互動思維導圖到電腦',
    desc:'丟一份本地 PDF 或 Word 給 Agent，它讀完整份文章、抓主題分支，把可摺疊展開的互動思維導圖網頁寫進你電腦資料夾。',
    agentOnly:'Agent 直接讀你本地路徑的 PDF / Word 全文，做結構化提取後產出含 SVG 動畫和摺疊互動的單檔 HTML 寫到本地；從讀檔到寫檔全程離線閉環，不需要把文件上傳到任何雲端。',
    capabilities:['讀本地 PDF/Word','結構提取','寫互動 HTML','離線閉環'],
    time:'~3 min', level:'beginner', levelLabel:'入門',
    prompt:`D:\\Reading\\article.pdf 是我剛讀完的一篇 8000 字長文，請：
① 讀完整份文件
② 抓出 1 個主題、5 個一級分支、每個分支 3-5 個二級重點
③ 寫一份單檔 HTML 思維導圖（CSS / JS 內聯），支援點擊摺疊 / 展開、線條動畫、滑鼠懸停高亮
④ 用淺藍配白色簡潔風格
⑤ 寫到 D:\\Reading\\mindmap.html，雙擊可在瀏覽器打開
繁體中文。`
  },

  // === Work · 職場與專業 ===
  {
    no:'06', cat:'work', icon:'📊', accent:'#3B82F6',
    title:'季度業務回顧簡報 PPTX 一鍵生成',
    desc:'把 Excel 數據丟給 Agent，它讀取營收、KPI、客戶數等指標，聯網抓行業基準做對比，自動生成含圖表與分析的季度回顧 PPTX，寫進你電腦直接帶去開會。',
    agentOnly:'Agent 直接讀取本地 Excel 數據源，聯網抓取行業基準作對比基線，把結構化分析、趨勢圖表與行動建議嵌入 PPTX 寫到你指定路徑；從多源數據讀取到簡報產出全程自動化，開會前打開即可。',
    capabilities:['讀本地 Excel','聯網抓基準數據','生成 PPTX','圖表嵌入'],
    time:'~5 min', level:'intermediate', levelLabel:'進階',
    prompt:`D:\\QBR\\q2_data.xlsx 是本季業務數據（含月度營收、毛利、客戶數、ARPU、Churn Rate），請：
① 讀取所有 Sheet，提取季度核心指標並計算 QoQ / YoY 變化
② 聯網搜索本行業（SaaS / 金融科技）最新季度基準數據，與我司數據做對比
③ 標出優於基準的指標（綠色）與落後項（紅色），分析落後原因
④ 每個指標配一張趨勢圖（4 季度）
⑤ 生成季度業務回顧 PPTX，結構：
   · Slide 1 封面
   · Slide 2 執行摘要（3 個 Key Takeaway）
   · Slide 3-5 各指標趨勢 + 行業對比
   · Slide 6 風險與機遇
   · Slide 7 下季度 Action Plan（3 條）
⑥ 輸出到 D:\\QBR\\Q2_Review.pptx
繁體中文 + 英文混排（指標名稱用英文）。`
  },
  {
    no:'07', cat:'work', icon:'⚖️', accent:'#EF4444',
    title:'合同 / 招標文件差異比對 + 標記報告',
    desc:'兩份合同或招標書丟給 Agent，它逐條比對新增、刪除、修改的條款，用顏色標記生成 Word 比對報告，敏感文件全程本地處理。',
    agentOnly:'Agent 讀取你本地路徑的兩份 Word / PDF 文件，逐條比對條款差異並用顏色標記（新增綠色、刪除紅色、修改橙色），生成帶批註的 DOCX 寫回本地；全程離線處理，敏感合同無需上傳任何雲端平台。',
    capabilities:['讀本地 Word/PDF','智能條款比對','差異標記','生成 DOCX'],
    time:'~4 min', level:'intermediate', levelLabel:'進階',
    prompt:`D:\\Contracts\\vendor_v1.docx 和 D:\\Contracts\\vendor_v2.docx 是同一份服務合同的前後版本，請：
① 逐條比對兩份文件，識別所有新增、刪除、修改的條款
② 對每處差異給出：原文 → 修改後文字 + 變更類型（新增 / 刪除 / 修改）
③ 標記高風險變更：責任限制、保密條款、終止條件、違約金、知識產權歸屬
④ 生成帶顏色標記的比對報告 DOCX：
   · 新增條款 = 綠色高亮
   · 刪除條款 = 紅色刪除線
   · 修改條款 = 橙色底線 + 批註說明變更內容
⑤ 最後附一頁「風險摘要」：列出 3-5 條需要法務特別關注的變更
⑥ 輸出到 D:\\Contracts\\diff_report.docx
繁體中文。`
  },
  {
    no:'08', cat:'work', icon:'📨', accent:'#8B5CF6',
    title:'團隊週報自動聚合 + 企業微信 / 郵件推送',
    desc:'每週五 Agent 自動讀取團隊成員提交的週報，歸納重點、識別風險，生成團隊總結後透過企業微信或郵件推送給主管，全程無需手動匯總。',
    agentOnly:'Agent 定時觸發讀取多位成員的本地週報文件，自動歸納亮點與風險、生成結構化團隊總結，再透過企業微信 API 或 SMTP 郵件推送給指定主管；跨文件讀取 + 自動聚合 + 跨工具推送一條龍。',
    capabilities:['多文件讀取','定時觸發','自動歸納','跨工具推送'],
    time:'~3 min', level:'intermediate', levelLabel:'進階',
    prompt:`設定每週五 17:30 自動執行：
① 讀取 D:\\Weekly\\ 資料夾下所有以本週日期命名的 Word / Markdown 週報（每位團隊成員一份）
② 自動歸納：
   · 本週團隊整體進展（3 條 Highlight）
   · 各成員關鍵交付（每人 1-2 條）
   · 風險與阻塞項（標紅）
   · 下週重點計劃
③ 生成雙語團隊週報（中文主體 + 英文摘要）
④ 透過企業微信發送給主管（@指定人），同時發 SMTP 郵件到 manager@company.com
⑤ 備份一份 Markdown 到 D:\\Weekly\\archive\\team_YYYY_WW.md
繁體中文 + 英文摘要。`
  },
  {
    no:'09', cat:'work', icon:'📈', accent:'#10B981',
    title:'銷售數據互動儀表板 HTML',
    desc:'把 CSV / Excel 銷售數據丟給 Agent，它直接幫你生成含篩選器、圖表、趨勢線的互動儀表板網頁，雙擊離線瀏覽，數據不離開電腦。',
    agentOnly:'Agent 讀取本地 CSV / Excel 數據後，直接寫出含 Chart.js 圖表、可交互篩選器、趨勢分析的單檔 HTML 儀表板到本地；雙擊即可在瀏覽器探索數據，無需安裝 BI 工具、無需上傳數據到雲端平台。',
    capabilities:['讀本地數據','寫互動 HTML','圖表可視化','離線可用'],
    time:'~5 min', level:'intermediate', levelLabel:'進階',
    prompt:`D:\\Sales\\monthly_2026.csv 是本年度月度銷售數據（欄位：Month, Region, Product, Revenue, Units, Rep），請：
① 讀取數據並自動識別維度與量度
② 生成單檔 HTML 互動儀表板，包含：
   · 頂部 KPI 卡片：YTD 營收、月均增速、最佳區域、最佳產品
   · 月度營收趨勢折線圖（含 YoY 對比虛線）
   · 區域銷售柱狀圖（可按月篩選）
   · 產品佔比甜甜圈圖
   · 銷售代表排行榜
③ 篩選器：按 Region / Product / Month 下拉篩選，所有圖表聯動
④ 配色：白底 + 騰訊藍主色 + 綠色漲 / 紅色跌
⑤ 輸出到 D:\\Sales\\dashboard.html，雙擊可用、可離線
繁體中文介面。`
  },
  {
    no:'10', cat:'work', icon:'🗓️', accent:'#F59E0B',
    title:'會議紀要 → 任務追蹤表 + 日曆提醒',
    desc:'會議結束後把錄音或筆記丟給 Agent，它自動提取決議事項、指派負責人與截止日，寫入日曆設提醒，同時生成可追蹤進度的 HTML 任務表。',
    agentOnly:'Agent 讀取本地會議錄音（自動語音轉文字）或筆記文件，提取行動項、負責人和截止日期後，把任務寫入系統日曆並設定提醒，同時生成帶進度追蹤的 HTML 任務表寫到本地；從語音辨識到日曆寫入到任務表產出，跨工具鏈自動完成。',
    capabilities:['讀本地錄音/筆記','語音轉文字','日曆 API 寫入','跨工具鏈'],
    time:'~4 min', level:'advanced', levelLabel:'高階',
    prompt:`D:\\Meetings\\20260518_recording.mp3 是今天項目週會的錄音，請：
① 將錄音轉為文字，提取所有決議事項與行動項
② 對每個行動項結構化：
   · 任務描述
   · 負責人
   · 截止日期
   · 優先級（P0/P1/P2）
   · 依賴關係
③ 把每個行動項寫入我的系統日曆（事件名稱、時長 30min、地點欄位填相關項目名）
④ 為截止日前 1 天設定提醒通知
⑤ 生成一個互動 HTML 任務追蹤表：
   · 可按負責人 / 優先級 / 狀態篩選
   · 可點擊切換狀態（未開始 / 進行中 / 已完成）
   · 狀態儲存到 localStorage
   · 顯示完成率進度條
⑥ HTML 寫到 D:\\Meetings\\action_items.html
繁體中文。`
  }
];

function renderScenarios(){
  const tabs = document.getElementById('scen-cat-tabs');
  const grid = document.getElementById('scen-grid');
  if(!tabs||!grid) return;
  tabs.innerHTML = SCEN_CATEGORIES.map((c,i)=>`
    <button class="scen-cat-tab${i===0?' active':''}" data-cat="${c.id}">
      <span class="icon">${c.icon}</span>${c.label}
    </button>`).join('');
  function paint(cat){
    const list = cat==='all' ? SCENARIOS : SCENARIOS.filter(s=>s.cat===cat);
    grid.innerHTML = list.map(s=>`
      <div class="scen-card" data-no="${s.no}" onclick="toggleScen(this)">
        <div class="scen-icon" style="background:${s.accent}22;color:${s.accent}">${s.icon}</div>
        <div class="scen-no">案例 ${s.no}</div>
        <h4>${s.title}</h4>
        <p class="desc">${s.desc}</p>
        <div class="scen-caps">
          ${s.capabilities.map(cap=>`<span class="cap-tag">${cap}</span>`).join('')}
        </div>
        <div class="scen-meta">
          <span class="scen-time">${s.time}</span>
          <span class="scen-level ${s.level}">${s.levelLabel}</span>
        </div>
        <div class="scen-detail" onclick="event.stopPropagation()">
          <div class="agent-only-box">
            <div class="agent-only-label">⚡ AI Agent 獨有能力</div>
            <div class="agent-only-text">${s.agentOnly}</div>
          </div>
          <div style="font-size:12px;color:var(--text-3);margin:12px 0 6px">📋 Prompt 範本</div>
          <div style="position:relative">
            <pre class="scen-prompt-box">${s.prompt.replace(/</g,'&lt;')}</pre>
            <button class="scen-copy-btn" onclick="copyPrompt(this);event.stopPropagation()" data-prompt="${encodeURIComponent(s.prompt)}">📋 複製</button>
          </div>
        </div>
      </div>`).join('');
  }
  paint('all');
  tabs.querySelectorAll('.scen-cat-tab').forEach(t=>{
    t.addEventListener('click',()=>{
      tabs.querySelectorAll('.scen-cat-tab').forEach(x=>x.classList.remove('active'));
      t.classList.add('active');
      paint(t.dataset.cat);
    });
  });
}

function toggleScen(card){
  card.classList.toggle('expanded');
}

/* ========== 氫能週相關場景（活動主題定製）========== */
const HYDROGEN = [
  {
    no:'H1', icon:'🔬', accent:'#10B981',
    title:'氫燃料電池發電過程互動模擬',
    desc:'告訴 Agent 你想學什麼科學原理，它直接幫你生成一個可調參數的互動網頁——調氫氣輸入量與溫度，即時看到電功率與水生成量的曲線變化。',
    agentOnly:'Chatbot 只能用文字解釋；Agent 直接寫出可運行的 HTML + JavaScript + 動畫，做出真正能滑動、能調節、能即時計算的科學模擬器。',
    capabilities:['寫程式碼','動畫生成','互動模擬','部署 HTML'],
    time:'~8 min', level:'beginner', levelLabel:'入門',
    prompt:`幫我用動畫解釋「氫燃料電池」的發電過程，要有互動模擬，可以調節氫氣輸入量和溫度，看看輸出電功率和水的生成量的變化。

具體要求：
① 用 SVG 動畫展示質子交換膜（PEM）內部結構：陽極 / 陰極 / 質子流動路徑 / 電子流動路徑
② 兩個滑桿讓我調整：
   · 氫氣輸入流量（0–100 sccm）
   · 工作溫度（25–85°C）
③ 即時數值顯示：輸出電壓（V）、電流（A）、功率（W）、水生成速率（mL/min）、能量轉換效率（%）
④ 一條即時更新的功率曲線圖（最近 30 秒）
⑤ 旁邊有 3 段「為什麼會這樣？」的科普解釋（中學程度），點開展開

輸出單檔 HTML 到 D:\\hydrogen-cell.html，雙擊即可在瀏覽器運行。繁體中文。`
  },
  {
    no:'H2', icon:'🎓', accent:'#3B82F6',
    title:'氫能常識備賽學習網頁',
    desc:'一個月後要參加氫能知識競賽？Agent 直接幫你建一個專屬備賽網站：週計劃 + 互動知識卡 + 模擬測驗 + 錯題解析，全部可離線使用。',
    agentOnly:'Chatbot 只能逐條回答你的問題；Agent 直接構建一個多頁面、含本地儲存進度、能自動判分、出錯題本的完整學習系統。',
    capabilities:['寫程式碼','知識整合','互動測驗','本地儲存進度'],
    time:'~12 min', level:'intermediate', levelLabel:'進階',
    prompt:`我要參加一個月後的氫能常識問答比賽，幫我做一個備賽學習網頁，包含：

① 每週學習計劃（4 週）：每週聚焦一個主題（W1 氫能基礎、W2 制氫技術、W3 儲運與安全、W4 應用與政策），每天 30 分鐘任務清單，可勾選打卡
② 氫能核心知識點整理（互動卡片式）：60+ 知識卡，正面是問題 / 概念，背面是答案 / 圖解；可按主題篩選；卡片右上角加「已掌握 / 待複習」標記
③ 10 題模擬測驗讓我自測：含單選 / 多選 / 判斷題；計時答題；交卷後自動判分
④ 答錯題目自動進入「錯題本」並提供解析（含相關知識卡連結）
⑤ 進度本地儲存（localStorage），下次打開繼續
⑥ 風格：清新藍綠配色、字體大、適合在手機與電腦看

輸出到 D:\\hydrogen-prep\\ 資料夾，單檔 index.html + 內聯 CSS/JS，無需安裝任何依賴。繁體中文。`
  },
  {
    no:'H3', icon:'🌍', accent:'#F59E0B',
    title:'氫能產業每日全球資訊雷達',
    desc:'Agent 訂閱 50+ 全球氫能新聞源、政策文件與專利庫，每日 8:00 自動推送 Top 5 對港有啟示的動態，含 Agent 觀點。',
    agentOnly:'Chatbot 做不到：① 持續監控全球資訊源　② 過濾並提煉關鍵動態　③ 每日定時主動推送',
    capabilities:['全球爬網','政策追蹤','專利檢索','定時推送'],
    time:'~12 min', level:'intermediate', levelLabel:'進階',
    prompt:`設定每個工作日 08:00 自動執行：
① 抓取昨日全球氫能領域動態，源頭包括：
   · 新聞：Reuters / Bloomberg / 日經 / 香港經濟日報 / 21 世紀經濟報導
   · 政策：歐盟氫能戰略、中國能源局、日本 METI、美國 DOE
   · 專利：USPTO / EPO / CNIPA 氫燃料電池與儲氫材料相關
   · 行業：豐田、現代、BMW、長城、巴拉德、Plug Power
② 過濾出對「香港氫能發展」有借鑑意義的 Top 5
③ 每條給：30 字摘要 + 為什麼對港重要 + 行業 / 政策意涵
④ 推送到我手機 + 寫入 D:\\Hydrogen\\daily_radar.md
繁體中文輸出。`
  }
];

function renderHydrogen(){
  const grid = document.getElementById('hyd-grid');
  if(!grid) return;
  grid.innerHTML = HYDROGEN.map(s=>`
    <div class="scen-card" data-no="${s.no}" onclick="toggleScen(this)">
      <div class="scen-icon" style="background:${s.accent}22;color:${s.accent}">${s.icon}</div>
      <div class="scen-no">案例 ${s.no}</div>
      <h4>${s.title}</h4>
      <p class="desc">${s.desc}</p>
      <div class="scen-caps">
        ${s.capabilities.map(cap=>`<span class="cap-tag">${cap}</span>`).join('')}
      </div>
      <div class="scen-meta">
        <span class="scen-time">${s.time}</span>
        <span class="scen-level ${s.level}">${s.levelLabel}</span>
      </div>
      <div class="scen-detail" onclick="event.stopPropagation()">
        <div class="agent-only-box">
          <div class="agent-only-label">⚡ Chatbot 做不到，Agent 才能</div>
          <div class="agent-only-text">${s.agentOnly}</div>
        </div>
        <div style="font-size:13px;color:var(--text-3);margin:14px 0 6px">📋 Prompt 範本</div>
        <div style="position:relative">
          <pre class="scen-prompt-box">${s.prompt.replace(/</g,'&lt;')}</pre>
          <button class="scen-copy-btn" onclick="copyPrompt(this);event.stopPropagation()" data-prompt="${encodeURIComponent(s.prompt)}">📋 複製</button>
        </div>
      </div>
    </div>`).join('');
}
