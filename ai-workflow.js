const step = (label, title, decision, assist, check, output, image, caption) => ({
  label,
  title,
  decision,
  assist,
  check,
  output,
  image,
  caption,
});
const workflows = {
  内容创作: [
    step(
      "确定读者",
      "一篇展会稿，先回答谁的问题？",
      "准备选型的客户想看新品解决什么问题。我把产品能做什么放在前面，活动信息放在后面。",
      "让 AI 分别以采购和技术人员的视角列出问题，再选出现场材料能够回答的那几个。",
      "遮住标题读第一段，检查能否说出产品、场景和读者关心的变化。",
      "选题与采访问题",
      "exhibition/booth.webp",
      "上海长时储能展 · 展位现场",
    ),
    step(
      "整理资料",
      "分清现场观察和技术结论",
      "现场照片可以说明展示了什么，性能结论还需要产品资料支持。",
      "把资料按产品、工艺和现场反馈分类，让 AI 标记来源不明的数字与表述。",
      "逐项回查来源，未确认的性能和合作信息先留在采访清单里。",
      "带来源的素材表",
      "exhibition/model.jpg",
      "展品讲解 · 核对产品名称和场景",
    ),
    step(
      "搭建结构",
      "把展会见闻写成一条清楚的主线",
      "从客户的选型问题切入，再写产品结构，最后回到现场演示。",
      "请 AI 将相同材料分别排成时间顺序和问题顺序，我保留读者更容易跟上的版本。",
      "只读各段小标题，确认读者能看出每一段回答了什么。",
      "文章提纲与配图位置",
      "exhibition/talk.webp",
      "展会交流 · 从现场问题组织段落",
    ),
    step(
      "撰写初稿",
      "用现场细节讲清产品",
      "我保留能与画面相互印证的细节，删掉没有证据的行业判断。",
      "让 AI 把技术说明改写成短段落，再对照专业术语表恢复不能简化的限定条件。",
      "确认产品名、人物身份和现场细节都与原始记录一致。",
      "公众号图文初稿",
      "exhibition/meeting.webp",
      "现场洽谈 · 确定图文对应关系",
    ),
    step(
      "校对发布",
      "一份底稿，适配不同阅读场景",
      "公众号保留背景和过程，短帖突出一个现场细节和下一步入口。",
      "让 AI 从定稿提取摘要、短帖和图片说明，并列出不同版本的数字供复核。",
      "在手机上看首屏、核对链接，确认短版没有删掉关键条件。",
      "文章、摘要和发布短帖",
      "exhibition/hall.webp",
      "展会现场 · 发布配图",
    ),
  ],
  视觉设计: [
    step(
      "设计需求",
      "先确定折页递到谁手里",
      "拿到折页的人可能只扫一眼。我先确定封面主题，再安排展开后需要细读的内容。",
      "请 AI 按场景整理原稿，找出重复介绍和缺少说明的产品图。",
      "把折页合起来看，检查读者能否立即判断适用场景。",
      "受众和信息清单",
      "foldouts/venues-mockup.webp",
      "大型场馆停车解决方案 · 折页",
    ),
    step(
      "信息分区",
      "顺着打开折页的动作排内容",
      "我先画出封面、封底与内页的关系，再把问题、方案和应用排进对应的版面。",
      "让 AI 把长段落拆成标题、要点和图注，标出放不下的文字。",
      "按折叠顺序检查阅读路径，标题和二维码避开折线。",
      "正反面内容分区",
      "foldouts/venues.webp",
      "大型场馆停车解决方案 · 平面稿",
    ),
    step(
      "视觉尝试",
      "用不同构图试出信息主次",
      "我先看读者能否找到产品主体，再看配色与品牌是否协调。",
      "让 AI 根据相同内容提出以实物或应用图为主的两种构图，我再选合适的视觉比例。",
      "缩到手机宽度，确认主图、标题与品牌仍能区分。",
      "构图与配色方向",
      "foldouts/flow-plate-mockup.webp",
      "产品折页 · 主图与内页关系",
    ),
    step(
      "细节精修",
      "把真实的产品细节留住",
      "产品结构和接口位置必须和实物一致，背景与光影可以调整。",
      "我限定可修改的背景范围，让 AI 辅助试色和整理阴影，产品主体沿用原图。",
      "放大检查边缘、标识和部件数量，逐一对照原始素材。",
      "产品图与版面定稿",
      "foldouts/flow-plate.webp",
      "产品折页 · 细节核对",
    ),
    step(
      "交付检查",
      "按实际用途准备印刷稿和展示图",
      "印刷要核对尺寸与折法，网页预览则要看清折页展开后的效果。",
      "请 AI 把交付条件拆成清单，辅助统一导出文件的命名与规格。",
      "试折核对正反面，检查网页缩略图有无裁边或变形。",
      "印刷文件和网页预览图",
      "foldouts/venues-mockup.webp",
      "大型场馆停车解决方案 · 展示样式",
    ),
  ],
  "PPT 制作": [
    step(
      "需求分析",
      "先说清这次汇报要做什么决定",
      "展会复盘要给下一年的参展选择提供依据，我先理清哪些事需要会上决定。",
      "让 AI 整理往年资料，把已有事实、待补信息和下一步建议分开。",
      "用一句话概括决策问题，检查每一组资料能否帮助回答它。",
      "汇报目标和资料清单",
      "workflow/review-01.webp",
      "展会复盘与参展筛选建议 · 封面",
    ),
    step(
      "内容策划",
      "从参展建议倒推证据顺序",
      "先呈现建议，再补充历史效果、业务匹配程度和筛选依据。",
      "把资料交给 AI 整理为逐页提纲，我检查结论是否有来源，合并重复页。",
      "顺读标题，确认听众能沿着依据理解最终建议。",
      "逐页提纲与讲述顺序",
      "workflow/review-02.webp",
      "行业展会复盘 · 关键结论",
    ),
    step(
      "视觉设计",
      "让多张表格保持相同的阅读节奏",
      "这份报告表格较多，我固定标题、列头和结论区的位置，减少来回寻找。",
      "先确定一页的字号、颜色和留白，再让 AI 把这些规则应用到同类页面。",
      "用最密集的表格试排，检查远距离阅读和长文本换行。",
      "统一的表格与标题样式",
      "workflow/review-09.webp",
      "展会筛选评分表 · 页面结构",
    ),
    step(
      "元素重建",
      "把图片稿里的评分表做成可编辑表格",
      "展会筛选标准会变。下一次讨论时，团队要能直接改权重、增减行，同时保留原来的版式。",
      "我先标出需要单独编辑的内容，再让 AI 识别原稿中的行列，编写脚本重建表格和文字。",
      "逐项核对六个维度的分值，确认合计为 100 分，再试改一行文字，看换行后有没有遮挡。",
      "可继续修改的 PPT 表格与文字",
      "workflow/review-09.webp",
      "《行业展会复盘及参展筛选建议》 · 第 9 页",
    ),
    step(
      "品质检查",
      "交给同事后，还能顺利修改吗？",
      "我按下一次汇报的使用情境检查文件，特别关注表格能否增删、标题能否重写。",
      "让 AI 辅助检查页数、元素边界和字号异常，把可疑页面列出来。",
      "在演示软件中修改文字与分值，复查投影效果，并对照原稿检查导出文件。",
      "可编辑演示稿与预览文件",
      "workflow/review-09.webp",
      "展会筛选评分表 · 编辑检查",
    ),
  ],
  视频制作: [
    step(
      "脚本策划",
      "从一个问题切入行业数据",
      "光伏装机超过煤电是开场。真正想讲的是，谁在购买储能设备，为什么？",
      "我先确定从光伏装机、利用率讲到储能需求的顺序，再让 AI 把资料整理成适合口播的短句。",
      "逐句核对数字、时间和统计范围，分清装机规模和实际发电量。",
      "61 秒解说脚本",
      "workflow/storage-title.webp",
      "《储能的买家怎么变了？》 · 开场提问",
    ),
    step(
      "分镜设计",
      "把一段解说拆成 10 个镜头",
      "讲全国装机量时，我先让地图和光伏板入画，再让观众把注意力放到数字和单位上。",
      "我确定每个镜头要说清的一件事，让 AI 整理旁白、画面元素和动作顺序。",
      "对照口播检查数字停留时间，确认观众看得完数值和单位。",
      "10 个镜头的分镜与时长表",
      "workflow/storage-map.webp",
      "全国光伏装机 · 地图与数字",
    ),
    step(
      "风格设定",
      "用纸艺拼贴区分数值与变化",
      "我用仪表盘表示利用率，用旁边的对照图表现同比变化，避免观众混淆两个数字。",
      "我指定旧纸纹理、黑白剪影和红色标记的用法，让 AI 按统一风格准备各层素材。",
      "缩小画面检查数字是否清楚，尤其核对百分比与百分点的区别。",
      "画面风格与图表规范",
      "workflow/storage-meter.webp",
      "光伏发电利用率 · 仪表盘与同比对照",
    ),
    step(
      "动画编排",
      "让两类买家在同一画面里出现",
      "我把储能设备放在中间，左边是电站，右边是工厂。两条连线把抽象的电源侧和用户侧变成具体场景。",
      "我规定设备、两侧场景和连线的出场顺序，借助 AI 编写动画代码，再按旁白节奏调整停顿。",
      "关掉声音检查两类场景能否区分，再开声音核对动作与讲解的时机。",
      "可以独立调整的图层和动画时间轴",
      "workflow/storage-buyers.webp",
      "储能买家的变化 · 电源侧与用户侧",
    ),
    step(
      "成片检查",
      "给片尾的问题留出阅读时间",
      "结尾把电站侧储能和工厂侧储能并列，让观众看完两个选项，再结束画面。",
      "我保留普通话旁白和原有音效，让 AI 协助合成各段镜头，并生成适合网页播放的版本。",
      "检查转场是否压住人声，核对首尾画面、音画同步和关键数据的可读性。",
      "61 秒行业解说动画",
      "workflow/storage-closing.webp",
      "片尾提问 · 你更看好哪一侧？",
    ),
  ],
  网站搭建: [
    step(
      "页面规划",
      "让访客尽快看到代表作品",
      "我把首页按自我介绍、实践和作品安排，文章保留独立入口。",
      "让 AI 比较先展示作品和先展示文章的两种阅读路径，我选出更适合面试展示的顺序。",
      "从首页出发，核对案例入口和每一层的返回路径。",
      "栏目顺序与页面关系",
      "workflow/home.webp",
      "个人网站 · 首页",
    ),
    step(
      "视觉设计",
      "让不同专题保留同一套个人风格",
      "沿用首页的网格、黄色下划线与头像轮廓，让专题和首页彼此呼应。",
      "我提供原头像与配色，借助 AI 探索向外延伸的曲线构图。",
      "把新旧页面并排比较，检查插图比例、字号和间距。",
      "视觉规范和专题主图",
      "workflow/profile.webp",
      "AI 创意工作流 · 专题主图",
    ),
    step(
      "开发交互",
      "把工作方法做成可以逐步浏览的页面",
      "让访客能按工作类型切换，也可以直接查看感兴趣的阶段。",
      "我定义每一步的字段和切换规则，再让 AI 编写页面、样式与交互逻辑。",
      "切换类别与步骤，核对说明、插图和交付成果是否一起更新。",
      "可交互的工作流专题",
      "practice/creative.svg",
      "首页 · AI 创意工作流入口",
    ),
    step(
      "移动适配",
      "解决窄屏下按钮和图片被截断的问题",
      "手机上的信息顺序比保持桌面列数更重要。我将对照内容按领域分组。",
      "让 AI 排查固定尺寸，调整按钮换行、图片宽度和资源加载时机。",
      "用窄屏复查筛选按钮、详情图和视频，确保无须左右拖动。",
      "适配不同屏幕的页面",
      "workflow/home.webp",
      "个人网站 · 布局与资源检查",
    ),
    step(
      "上线维护",
      "发布后从首页走一遍完整路径",
      "我把站点预览与公开部署分开管理，确认效果后再同步文件。",
      "让 AI 辅助检查资源目录、相对路径和缺失文件，整理更新清单。",
      "复查标题、专题链接、图片和返回导航，更新后再检查缓存。",
      "可部署的网站和更新清单",
      "workflow/home.webp",
      "个人网站 · 部署检查",
    ),
  ],
};
const find = (s) => document.querySelector(s);
let current = "PPT 制作",
  index = 3;
const labels = Object.keys(workflows);
// Share decoded images between steps, including steps that use the same artwork.
const plate = find(".plate");
const previews = new Map();
const initialImage = find("#example");
const initialKey = workflows[current][index].image;
function prepareImage(key, priority = "low") {
  const existing = previews.get(key);
  if (existing) {
    if (priority === "high") existing.full.fetchPriority = "high";
    return existing;
  }
  const spec = window.workflowPreviews?.[key];
  const full = key === initialKey ? initialImage : new Image();
  const entry = { full, tiny: null, ready: false };
  previews.set(key, entry);
  if (spec?.tiny) {
    entry.tiny = new Image();
    entry.tiny.style.width = spec.width + "px";
    entry.tiny.src = spec.tiny;
    entry.tiny.decode?.().catch(() => {});
  }
  full.decoding = "async";
  full.fetchPriority = priority;
  full.onload = async () => {
    try { await full.decode?.(); } catch { /* Already loaded, allow synchronous painting. */ }
    entry.ready = true;
    const active = workflows[current][index];
    if (active.image === key) displayImage(active);
  };
  full.onerror = () => {
    full.onerror = null;
    full.src = "assets/" + key;
  };
  const src = spec?.src || "assets/" + key;
  if (full.getAttribute("src") !== src) full.src = src;
  else if (full.complete) {
    if (full.naturalWidth) full.onload();
    else full.onerror();
  }
  return entry;
}
function displayImage(item) {
  const entry = prepareImage(item.image, "high");
  const img = entry.ready || !entry.tiny ? entry.full : entry.tiny;
  img.alt = item.caption;
  if (plate.firstElementChild !== img) {
    plate.firstElementChild?.removeAttribute("id");
    img.id = "example";
    plate.replaceChildren(img);
  }
}
function warmGroup(label) {
  for (const item of workflows[label]) prepareImage(item.image);
}
function controls(selector, labels, select) {
  const group = find(selector);
  return labels.map((name, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = name;
    button.addEventListener("click", () => select(i));
    group.append(button);
    return button;
  });
}
const tabs = controls(".tabs", labels, (i) => {
  if (current !== labels[i]) {
    current = labels[i];
    index = 0;
    render();
    warmGroup(current);
  }
});
const steps = controls(".steps", workflows[current], (i) => {
  index = i;
  render();
});
function render() {
  const list = workflows[current],
    item = list[index];
  tabs.forEach((b, i) => {
    const on = labels[i] === current;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on);
  });
  steps.forEach((b, i) => {
    const num = document.createElement("b");
    num.textContent = String(i + 1).padStart(2, "0");
    b.replaceChildren(num, list[i].label);
    b.className = i === index ? "step active" : "step";
    b.setAttribute("aria-pressed", i === index);
  });
  find("#task").textContent = item.title;
  for (const key of ["decision", "assist", "check", "output"]) find("#" + key).textContent = item[key];
  displayImage(item);
  find(".cap").textContent = item.caption;
  find("#next").textContent = index === list.length - 1 ? "返回第一步" : "下一步　" + list[index + 1].label;
}
find("#next").onclick = () => {
  index = (index + 1) % steps.length;
  render();
  steps[index].focus({ preventScroll: true });
  find(".steps").scrollIntoView({ block: "start" });
};
render();
warmGroup(current);
tabs.forEach((button, i) => {
  const warm = () => warmGroup(labels[i]);
  for (const event of ["pointerenter", "focus", "pointerdown"]) {
    button.addEventListener(event, warm, { once: true });
  }
});
// Leave the hero's bandwidth alone and limit speculative traffic on metered connections.
const connection = navigator.connection;
if ("IntersectionObserver" in window && !connection?.saveData && !/2g/.test(connection?.effectiveType)) {
  const near = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    near.disconnect();
    labels.forEach(warmGroup);
  }, { rootMargin: "550px 0px" });
  near.observe(find("#workflow"));
}
const dialog = find("dialog"),
  preview = find("#preview");
function openViewer(title) {
  find("#viewerTitle").textContent = title;
  find("#fullDeck").hidden = true;
  dialog.showModal();
}
function showImage(path, title) {
  const img = new Image();
  img.src = path;
  img.alt = title;
  preview.replaceChildren(img);
}
find(".plate").onclick = () => {
  const item = workflows[current][index];
  showImage("assets/" + item.image, item.caption);
  openViewer(item.caption);
};
find(".deck-cover").onclick = () => {
  showImage("assets/presentations/shuntian/cover.webp", "顺天装备企业介绍 PPT，封面、产品及交付案例等九页预览");
  openViewer("顺天装备企业介绍 · 精选页面");
  find("#fullDeck").hidden = false;
};
find(".still").onclick = () => {
  const video = document.createElement("video");
  video.controls = true;
  video.playsInline = true;
  video.poster = "assets/workflow/storage-title.webp";
  video.src = "assets/workflow/storage-buyers.mp4";
  video.onerror = () => {
    const link = document.createElement("a");
    link.href = video.src;
    link.textContent = "打开《储能的买家怎么变了？》视频文件";
    preview.replaceChildren(link);
  };
  preview.replaceChildren(video);
  openViewer("光伏装机首次超过煤电，储能的买家怎么变了？ · 01:01");
  video.play().catch(() => {});
};
find("#closeViewer").onclick = () => dialog.close();
dialog.addEventListener("close", () => {
  preview.querySelector("video")?.pause();
  preview.replaceChildren();
});
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  }
});
