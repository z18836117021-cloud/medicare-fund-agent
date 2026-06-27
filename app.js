const alerts = [
  {name:"康华医院疑似 DRG 高编高靠", detail:"FJ29组病例异常集中 · 偏离同级基线 217%", amount:"286.4 万", score:94, level:"high"},
  {name:"瑞康药房购销存数据严重不符", detail:"重点监控药品库存缺口 · 涉及 19 个品规", amount:"128.7 万", score:91, level:"high"},
  {name:"同一患者跨机构高频就诊", detail:"7 日内在 6 家机构就诊 14 次 · 关系网络异常", amount:"8.2 万", score:86, level:"high"},
  {name:"仁爱医院疑似分解住院", detail:"12 名患者间隔 1 日重复入院 · 诊断高度相似", amount:"64.3 万", score:78, level:"mid"}
];

const modules = {
  audit:{title:"费用智能审核",subtitle:"融合规则、医学知识图谱与异常检测，实时识别不合理费用。",table:"待审核任务",metrics:[["今日审核","24.8 万笔","↑ 12.8%"],["智能拦截","1,286 笔","命中率 92.4%"],["涉及金额","692.4 万元","待复核 18.6%"],["平均耗时","0.42 秒/笔","↓ 31.2%"]]},
  clues:{title:"违规线索中心",subtitle:"自动汇聚多源异常信号，形成证据链完整、可核查的违规线索。",table:"风险线索池",metrics:[["线索总量","1,847 条","本月"],["高风险","47 条","今日 +7"],["已核实","312 条","转化率 68.2%"],["追回金额","2,135 万元","本季度"]]},
  fraud:{title:"欺诈智能筛查",subtitle:"基于行为序列与关系网络，识别团伙欺诈、虚假就医等新型骗保手段。",table:"疑似欺诈事件",metrics:[["监测对象","86.4 万人","实时"],["异常团伙","12 个","新增 2"],["新型模式","6 类","模型发现"],["风险金额","1,024 万元","待核查"]]},
  drg:{title:"DRG / DIP 监管",subtitle:"穿透病案编码与诊疗路径，监测高编高靠、低标入院和费用转移。",table:"异常分组清单",metrics:[["入组病例","12.6 万例","本月"],["异常入组率","3.8%","↓ 0.4%"],["高靠分组","127 例","涉及 18 家"],["点值偏离","8.2%","区域均值"]]},
  monitor:{title:"基金动态监测",subtitle:"监控基金收支、预算执行与结构变化，提前感知系统性风险。",table:"动态预警事件",metrics:[["基金结余","42.8 亿元","可支付 14.2月"],["支出增速","8.2%","同比"],["预算执行","72.4%","进度正常"],["风险指数","32.6","低风险"]]},
  model:{title:"规则模型中心",subtitle:"统一管理监管规则、AI模型和专项检查策略，支持效果评估与版本追溯。",table:"规则与模型运行情况",metrics:[["启用规则","386 条","覆盖 26 场景"],["AI 模型","18 个","在线 16"],["今日命中","3,142 次","准确率 91.7%"],["策略迭代","8 次","本月"]]},
  cases:{title:"案件处置台",subtitle:"承接智能体生成的核查任务，实现分派、调查、反馈与追缴闭环。",table:"案件任务",metrics:[["在办案件","34 件","高优先级 7"],["平均周期","6.8 天","↓ 1.2天"],["本月办结","48 件","办结率 82.6%"],["追缴金额","862 万元","本月"]]}
};

const rows = [
  ["康华医院","CL-20260627-007","DRG高编高靠","286.4 万元","证据链完整，建议专项核查",94,"待处置"],
  ["瑞康连锁药房","CL-20260627-006","购销存不符","128.7 万元","库存与结算量显著背离",91,"待处置"],
  ["仁爱医院","CL-20260626-031","分解住院","64.3 万元","时间聚集与诊断相似度异常",86,"复核中"],
  ["西城骨科医院","CL-20260626-027","耗材异常","42.9 万元","高值耗材使用率超P95",82,"复核中"],
  ["福宁诊所","CL-20260625-118","超量开药","16.5 万元","处方频次偏离同级机构",74,"已核实"]
];

const navItems = document.querySelectorAll(".nav-item");
const overview = document.getElementById("overview");
const generic = document.getElementById("genericPage");
const title = document.getElementById("pageTitle");

document.getElementById("alertList").innerHTML = alerts.map((a,i)=>`
  <div class="alert-item" data-alert="${i}">
    <span class="severity ${a.level === "mid" ? "mid":""}"></span>
    <div class="alert-main"><b>${a.name}</b><span>${a.detail}</span></div>
    <div class="alert-amount"><b>¥ ${a.amount}</b><span>疑似金额</span></div>
    <span class="risk-score ${a.level === "mid" ? "mid":""}">${a.score}</span>
  </div>`).join("");

function renderModule(key){
  const m = modules[key];
  document.getElementById("genericTitle").textContent=m.title;
  document.getElementById("genericSubtitle").textContent=m.subtitle;
  document.getElementById("tableTitle").textContent=m.table;
  document.getElementById("agentContext").textContent=m.title;
  document.getElementById("moduleMetrics").innerHTML=m.metrics.map((x,i)=>`
    <article class="metric-card"><div class="metric-head"><span class="metric-icon ${["blue","red","orange","green"][i]}">${["◈","!","¥","✓"][i]}</span><span class="trend ${i===1?"down":"neutral"}">${x[2]}</span></div><p>${x[0]}</p><h2>${x[1]}</h2></article>`).join("");
  document.getElementById("moduleTable").innerHTML=rows.map((r,i)=>`
    <tr><td><strong>${r[0]}</strong><small>${r[1]}</small></td><td>${key==="drg"?(i<2?"高靠分组":"低标入院"):r[2]}</td><td><strong>¥ ${r[3]}</strong></td><td>${r[4]}</td><td class="score-cell"><b>${r[5]}</b> / 100</td><td><span class="status-chip ${r[6]==="已核实"?"done":r[6]==="待处置"?"new":""}">${r[6]}</span></td><td><button class="row-action" data-open="${i}">研判 →</button></td></tr>`).join("");
}

navItems.forEach(item=>item.addEventListener("click",()=>{
  navItems.forEach(n=>n.classList.remove("active"));item.classList.add("active");
  const key=item.dataset.page; title.textContent=item.childNodes[2]?.textContent?.trim() || item.textContent.trim();
  if(key==="overview"){overview.classList.add("active");generic.classList.remove("active");document.getElementById("agentContext").textContent="监管总览"}
  else{overview.classList.remove("active");generic.classList.add("active");renderModule(key)}
}));

document.querySelectorAll("[data-jump]").forEach(x=>x.addEventListener("click",()=>document.querySelector(`[data-page="${x.dataset.jump}"]`).click()));
document.querySelectorAll(".filter").forEach(x=>x.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(y=>y.classList.remove("active"));x.classList.add("active")}));

const agent=document.getElementById("agentPanel");
document.getElementById("agentToggle").onclick=()=>agent.classList.add("open");
document.getElementById("closeAgent").onclick=()=>agent.classList.remove("open");
const modal=document.getElementById("modal");
function openCase(){modal.classList.add("open")}
function closeCase(){modal.classList.remove("open")}
document.getElementById("alertList").addEventListener("click",openCase);
document.getElementById("moduleTable").addEventListener("click",e=>{if(e.target.matches("[data-open]"))openCase()});
document.getElementById("modalClose").onclick=closeCase;
document.getElementById("modalCancel").onclick=closeCase;
modal.addEventListener("click",e=>{if(e.target===modal)closeCase()});

function showToast(titleText="任务已创建", sub="已推送至案件处置台"){
  const toast=document.getElementById("toast");toast.querySelector("b").textContent=titleText;toast.querySelector("small").textContent=sub;
  toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2600);
}
document.getElementById("createCase").onclick=()=>{closeCase();showToast()};
document.getElementById("runScan").onclick=e=>{
  e.target.disabled=true;e.target.textContent="扫描中…";
  setTimeout(()=>{e.target.disabled=false;e.target.textContent="启动专项扫描";showToast("专项扫描完成","新增发现 3 条可疑线索")},1200);
};

const chat=document.getElementById("chat"),input=document.getElementById("chatInput");
function sendMessage(text){
  if(!text.trim())return;
  chat.querySelector(".quick-actions")?.remove();
  chat.insertAdjacentHTML("beforeend",`<div class="message user"><div class="bubble">${text.replace(/[<>]/g,"")}</div></div>`);
  chat.insertAdjacentHTML("beforeend",`<div class="message ai loading"><div class="mini-orb">✦</div><div class="bubble">正在调用监管知识库与风险模型…</div></div>`);
  chat.scrollTop=chat.scrollHeight;
  setTimeout(()=>{
    const loading=chat.querySelector(".loading"); if(!loading)return;
    const response=text.includes("简报")
      ?"今日基金运行总体平稳。新增高风险线索 7 条，涉及疑似金额 486.2 万元；DRG 高靠与药品购销存不符贡献了 68% 的新增风险。建议先核查康华医院，并对西城区骨科机构启动专项扫描。"
      :text.includes("DRG")||text.includes("康华")
      ?"已完成穿透分析：康华医院 FJ29 组近 30 天病例数偏离同级基线 217%，38 例中有 31 例缺少关键诊疗依据。综合风险分 94，建议生成核查任务并调取病案首页、手术记录与编码操作日志。"
      :"我已结合当前页面数据进行分析。异常主要集中在高靠分组、购销存不符与短期重复住院，建议按风险分排序后先处理 90 分以上线索。我也可以继续生成核查清单。";
    loading.querySelector(".bubble").innerHTML=response+"<br><br><button class='secondary-button inline-case'>查看证据链</button>";
    loading.classList.remove("loading");chat.scrollTop=chat.scrollHeight;
  },850);
}
document.getElementById("chatForm").addEventListener("submit",e=>{e.preventDefault();sendMessage(input.value);input.value=""});
input.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();document.getElementById("chatForm").requestSubmit()}});
chat.addEventListener("click",e=>{if(e.target.matches("[data-prompt]"))sendMessage(e.target.dataset.prompt);if(e.target.matches(".inline-case"))openCase()});

// Demo capture helpers: open a deterministic screen state with URL parameters.
const demoParams=new URLSearchParams(location.search);
if(demoParams.get("page") && demoParams.get("page")!=="overview"){
  document.querySelector(`[data-page="${demoParams.get("page")}"]`)?.click();
}
if(demoParams.get("agent")==="1") agent.classList.add("open");
if(demoParams.get("case")==="1") openCase();
