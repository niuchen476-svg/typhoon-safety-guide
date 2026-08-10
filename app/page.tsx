const warningLevels = [
  { level: "蓝色", action: "戒备", detail: "减少户外活动，做好居家准备", color: "blue" },
  { level: "黄色", action: "防御", detail: "停止露天玩耍，加固窗外物品", color: "yellow" },
  { level: "橙色", action: "躲避", detail: "非必要不外出，低洼区域谨慎避险", color: "orange" },
  { level: "红色", action: "转移", detail: "全员居家避险，不外出、不围观、不涉水", color: "red" },
];

const scienceCards = [
  ["01-definition.png", "台风的定义"], ["02-formation.png", "台风的形成条件"],
  ["03-structure.png", "台风的结构"], ["04-lifecycle.png", "台风的生命周期"],
  ["05-paths.png", "影响我国台风的典型移动路径"], ["06-impact.png", "台风的影响与危险区域"],
  ["07-warning.png", "台风预警信号"],
];

const officialTipCards = [
  ["08-close-windows.jpg", "关门窗，不出门"],
  ["09-avoid-rain-wind.jpg", "防降雨，避大风"],
  ["10-avoid-danger.jpg", "危险地，要远离"],
  ["11-return-harbor.jpg", "船回港，人撤离"],
  ["12-evacuate.jpg", "受威胁，快转移"],
  ["13-supplies.jpg", "储食物，囤净水"],
  ["14-utilities.jpg", "检煤气，查电源"],
  ["15-call-119.jpg", "如被困，拨打119"],
];

const phases = [
  {
    id: "before",
    index: "01",
    eyebrow: "BEFORE LANDFALL",
    title: "台风登陆前",
    subtitle: "密切关注 · 提前防范",
    tone: "cyan",
    items: [
      ["及时关注预警信息", "密切关注气象部门发布的台风预警和路径预报，不轻信谣言，提前规划出行与居家安排。"],
      ["排查居家安全隐患", "检查门窗、阳台护栏是否牢固，将窗台、阳台和楼顶易坠物品移至室内。"],
      ["备好应急物资", "储备饮用水、速食、常用药、手电筒、充电宝、雨具和防水袋，检查电路与燃气。"],
      ["户外人员提前避险", "低洼地带、危旧房屋和工棚人员提前转移；停止户外施工和高空作业。"],
    ],
  },
  {
    id: "during",
    index: "02",
    eyebrow: "DURING LANDFALL",
    title: "台风登陆时",
    subtitle: "居家避险 · 杜绝户外",
    tone: "amber",
    items: [
      ["非必要不外出", "远离迎风门窗和玻璃幕墙，不在窗边、阳台观望；必须外出时避开大树、广告牌、电线杆和塔吊。"],
      ["断电断气保安全", "家中严重积水或进水时，第一时间关闭总电源和燃气阀门，防止触电、泄漏与短路起火。"],
      ["车辆妥善停放", "切勿停在低洼路段、树下、广告牌下或河道边，尽量选择地势较高、空旷安全区域。"],
    ],
  },
  {
    id: "after",
    index: "03",
    eyebrow: "AFTER LANDFALL",
    title: "台风过后",
    subtitle: "谨慎出行 · 防范灾害",
    tone: "mint",
    items: [
      ["不贸然返家、出行", "不要立刻前往受灾区域或低洼积水地带，等待官方通知确认安全。"],
      ["防范次生灾害", "警惕山体滑坡、泥石流、道路塌陷和城市内涝，远离破损围墙、倒树和断线。"],
      ["排查安全隐患", "检查房屋结构、电路、燃气和水管；发现破损、漏电或漏水及时报修，切勿私自检修。"],
      ["注意饮食卫生", "不食用被雨水浸泡的食物和饮用水，清理积水杂物，通风消杀，防止蚊虫与病菌滋生。"],
    ],
  },
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="返回顶部"><span className="brandMark">安</span><span>防台防汛安全教育</span></a>
        <nav aria-label="页面导航">
          <a href="#science">台风科普</a><a href="#warning">预警等级</a><a href="#before">登陆前</a><a href="#during">登陆时</a><a href="#after">台风后</a>
        </nav>
        <a className="emergency" href="#checklist">查看安全清单</a>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <img src="/og.png" alt="台风来袭，市民与救援人员安全转移的科普插画" />
        <div className="heroShade" />
        <div className="heroContent">
          <div className="safetyTag"><span>●</span> 防灾减灾 · 人人有责</div>
          <p className="kicker">TYPHOON SAFETY GUIDE</p>
          <h1 id="hero-title">台风来袭<br/><strong>生命至上</strong></h1>
          <p className="heroLead">科学防范，沉着应对。把每一条安全知识，变成守护生命的行动。</p>
          <div className="heroActions"><a className="primaryBtn" href="#warning">开始学习 <span>↓</span></a><span className="source">资料来源：中国气象、应急管理部</span></div>
        </div>
        <div className="quickStats" aria-label="重点提醒">
          <div><b>4级</b><span>台风预警信号</span></div><i/><div><b>3阶段</b><span>科学应对措施</span></div><i/><div><b>1原则</b><span>生命安全第一</span></div>
        </div>
      </section>

      <section className="scienceSection" id="science">
        <div className="scienceIntro"><div><p className="miniTitle">TYPHOON SCIENCE</p><h2>认识台风，才能科学防范</h2></div><p>从形成、结构到移动路径与灾害影响，用气象灾害防御明白卡快速了解台风。</p></div>
        <div className="scienceRail" aria-label="台风科普图片集">
          {scienceCards.map((card, i) => <figure className="scienceCard" key={card[0]}><div className="scienceImage"><img src={`/typhoon-science/${card[0]}`} alt={`中国气象科普图：${card[1]}`} loading={i > 1 ? "lazy" : "eager"} /></div><figcaption><span>{String(i + 1).padStart(2, "0")}</span><b>{card[1]}</b></figcaption></figure>)}
        </div>
        <p className="railHint">← 横向滑动浏览全部 7 张科普图 →</p>
      </section>

      <section className="section warningSection" id="warning">
        <div className="sectionIntro"><p className="miniTitle">KNOW THE SIGNALS</p><h2>看懂预警，行动快一步</h2><p>台风预警分为蓝、黄、橙、红四级。颜色越深，风险越高，应对措施越严格。</p></div>
        <div className="mantra"><span>记住口诀</span><b>蓝戒备 · 黄防御 · 橙躲避 · 红转移</b></div>
        <div className="warningGrid">
          {warningLevels.map((item, i) => <article className={`warningCard ${item.color}`} key={item.level}><div className="signal"><span>{i + 1}</span><i/><i/><i/></div><p>{item.level}预警</p><h3>{item.action}</h3><span>{item.detail}</span></article>)}
        </div>
      </section>

      <section className="phaseWrap">
        {phases.map((phase) => <section className={`phase ${phase.tone}`} id={phase.id} key={phase.id}>
          <div className="phaseHead"><div className="phaseNo">{phase.index}</div><div><p>{phase.eyebrow}</p><h2>{phase.title}</h2><span>{phase.subtitle}</span></div><div className="weatherGlyph" aria-hidden="true">{phase.id === "before" ? "☂" : phase.id === "during" ? "⌁" : "☀"}</div></div>
          <div className="actionGrid">{phase.items.map((item, i) => <article key={item[0]}><span className="itemNo">{String(i + 1).padStart(2, "0")}</span><h3>{item[0]}</h3><p>{item[1]}</p></article>)}</div>
        </section>)}
      </section>

      <section className="officialTips section" aria-labelledby="official-tips-title">
        <div className="sectionIntro"><p className="miniTitle">OFFICIAL SAFETY TIPS</p><h2 id="official-tips-title">关键动作，马上做到</h2><p>来自应急管理部的防台风提示：关好门窗，避开强风暴雨。</p></div>
        <div className="officialTipRail" aria-label="台风来袭如何应对图片集">{officialTipCards.map((card, i) => <figure key={card[0]}><img src={`/typhoon-science/${card[0]}`} alt={`应急管理部提示：${card[1]}`} loading="lazy"/><figcaption><span>{String(i + 1).padStart(2, "0")}</span>{card[1]}</figcaption></figure>)}</div>
        <p className="officialRailHint">← 横向滑动浏览全部 8 条应对提示 →</p>
      </section>

      <section className="outdoor section" id="checklist">
        <div className="sectionIntro light"><p className="miniTitle">STAY ALERT · STAY SAFE</p><h2>室外避险与居家安全</h2><p>风雨来临时，少一次冒险，多一份平安。</p></div>
        <div className="splitCards">
          <article className="outdoorCard"><span className="cardIcon">!</span><p className="miniTitle">OUTDOOR</p><h3>室外避险防范要点</h3><ul><li>避开低洼积水路段，行人和车辆切勿盲目涉水。</li><li>注意水面旋涡，防止坠入无盖下水井。</li><li>雷雨大风时远离广告牌、大树、电线杆及高压线。</li></ul></article>
          <article className="homeCard"><span className="cardIcon">⌂</span><p className="miniTitle">AT HOME</p><h3>居家避险安全守则</h3><ol><li>关闭并锁紧门窗，迎风面做好加固防护。</li><li>清理阳台楼顶杂物，疏通排水口、地漏和天沟。</li><li>减少外出，远离树下、广告牌及高空易坠区域。</li><li>关注实时预警，不信谣、不传谣。</li></ol></article>
        </div>
      </section>

      <section className="finalCall"><span>请牢记</span><h2>非必要不外出，不围观，不涉水</h2><p>遇到紧急情况，保持冷静，听从当地政府与应急部门统一指挥。</p><a href="#top">返回顶部 ↑</a></section>
      <footer><p>台风来袭 生命至上</p><span>防台防汛安全教育 · 科学防范 · 平安度汛</span></footer>
    </main>
  );
}
