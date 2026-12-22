(() => {
  'use strict';
  const plans = {
    geo: [
      ['品牌与产品梳理', '顺天装备产品资料库、AI 测试表', [
        '统一广州顺天装备制造有限公司与“顺天装备”的写法',
        '按生产环节整理液流电池装备清单',
        '对照公开资料核实一体化复合石墨双极板参数',
        '收集客户对材料、工艺和采购的常见问题',
        '把选型和使用条件写成产品 FAQ',
        '用同一组问题记录 AI 的原始回答与引用来源'
      ]],
      ['官网内容优化', '官网产品页修订稿、常见问题清单', [
        '在企业介绍中说明顺天装备提供哪些产品与服务',
        '为一体化复合石墨双极板编写独立产品介绍',
        '用对照表说明一体化与分体式结构的差异',
        '为技术数据标明测试条件、单位和资料版本',
        '在产品页回答客户选型问题，并附上可核查的来源',
        '检查公开页面的正文能否在未登录时直接读取'
      ]],
      ['行业内容发布', '公开内容发布台账、品牌来源清单', [
        '筛选覆盖液流电池制造与材料的专业媒体',
        '在官网发布双极板结构与选型技术解读',
        '把客户常见问题改写成公众号图文',
        '整理已公开的新品发布与展会资料',
        '核对各渠道对公司名称、产品和参数的表述',
        '记录文章链接、发布时间、原始出处与更新日期'
      ]],
      ['AI 引用监测', '品牌提及与引用记录、内容修订清单', [
        '将品牌问答与不含品牌名的选型问题分组',
        '在 ChatGPT、DeepSeek 和豆包中使用同一组问题',
        '记录测试日期、模型版本和是否开启联网搜索',
        '分别统计各平台的品牌提及率与官网引用率',
        '核查 AI 对产品名称、材料及适用场景的表述',
        '修订有歧义的网页，并按原问题复测'
      ]]
    ],
    seo: [
      ['官网收录诊断', '官网诊断报告、重点页面收录表', [
        '根据目标市场选择搜索引擎，在各自的站长平台验证官网归属',
        '列出企业介绍、液流电池装备和双极板核心页面',
        '检查 robots.txt 与网站地图是否覆盖目标页面',
        '分别核对百度、Google、必应等搜索引擎对重点页面的收录情况',
        '排查失效链接、重复页面和异常跳转',
        '测试手机端产品图加载速度与文字可读性'
      ]],
      ['关键词布局', '顺天装备关键词与页面对照表', [
        '整理顺天装备品牌词与企业全称',
        '梳理液流电池装备、石墨双极板等产品词',
        '收集双极板选型、材料与工艺相关问题',
        '区分技术查询、方案比较和采购需求',
        '为每组关键词匹配一个合适的官网页面',
        '根据用户需求改写产品页标题与描述'
      ]],
      ['产品内容建设', '核心产品页、技术文章与站内链接清单', [
        '完善液流电池全链智造解决方案总览',
        '补充双极板产品页的结构、参数与选型说明',
        '为产品图片添加准确的替代文字并压缩大图',
        '撰写一体化与分体式双极板对比文章',
        '从技术文章链接到相关产品与咨询入口',
        '检查移动端排版并提交新增或更新的页面'
      ]],
      ['排名与流量监测', '搜索表现复盘表、下一轮页面优化清单', [
        '按搜索引擎复查更新后的产品页与文章是否收录',
        '分别跟踪品牌词、产品词和选型问题的排名',
        '分平台对比同一周期内各页面的搜索展现与点击',
        '按搜索引擎统计自然访问量和产品咨询入口点击次数',
        '优先修订展现多、点击少的页面标题和摘要',
        '记录改动前后的表现并确定下一轮选题'
      ]]
    ]
  };
  const el = id => document.getElementById(id);
  const names = {geo:'GEO', seo:'SEO'};
  const selected = {geo:0, seo:0};
  const types = document.querySelectorAll('[data-kind]');
  const key = 'sun.shuntian.search.v1';
  let kind = 'geo';
  let completed = new Set();
  function volatile() {
    el('storage-error').hidden = false;
    el('storage-error').textContent = '浏览器无法保存进度，刷新后勾选记录可能丢失。';
  }
  try {
    const stored = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(stored)) completed = new Set(stored);
  } catch { volatile(); }
  const taskId = (k,i,j) => [k,i,j].join('-');
  const count = (k,i) => plans[k][i][2].filter((_,j) => completed.has(taskId(k,i,j))).length;
  function stats() {
    const n = selected[kind];
    const done = count(kind,n);
    const size = plans[kind][n][2].length;
    el('count').textContent = done + ' / ' + size;
    el('meter').max = size;
    el('meter').value = done;
    const all = plans[kind].reduce((s,p,i) => s + count(kind,i),0);
    const total = plans[kind].reduce((s,p) => s + p[2].length,0);
    el('total').textContent = names[kind] + ' 已完成 ' + all + ' / ' + total + ' 项';
    [...el('steps').children].forEach((button,i) => {
      const checked = count(kind,i);
      button.classList.toggle('finished', checked === plans[kind][i][2].length);
      button.setAttribute('aria-label', plans[kind][i][0] + '，已完成 ' + checked + ' 项');
    });
  }
  function save() {
    try { localStorage.setItem(key, JSON.stringify([...completed])); } catch { volatile(); }
    stats();
  }
  function showStage(i) {
    selected[kind] = i;
    [...el('steps').children].forEach((btn,n) => btn.setAttribute('aria-pressed',String(n === i)));
    const [title,result,tasks] = plans[kind][i];
    el('stage').textContent = title;
    el('result').textContent = result;
    el('tasks').replaceChildren(...tasks.map((task,j) => {
      const label = document.createElement('label');
      const box = document.createElement('input');
      const id = taskId(kind,i,j);
      box.type = 'checkbox';
      box.checked = completed.has(id);
      box.onchange = () => {
        if (box.checked) completed.add(id);
        else completed.delete(id);
        save();
      };
      label.append(box, task);
      return label;
    }));
    stats();
  }
  function showPlan(k) {
    kind = k;
    el('planner').className = kind === 'geo' ? 'blue' : 'green';
    types.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.kind === kind)));
    el('steps').replaceChildren(...plans[kind].map(([title],i) => {
      const button = document.createElement('button');
      button.type = 'button';
      const num = document.createElement('span');
      num.textContent = String(i+1).padStart(2,'0');
      button.append(num,title);
      button.onclick = () => showStage(i);
      return button;
    }));
    showStage(selected[kind]);
  }
  types.forEach(b => b.onclick = () => showPlan(b.dataset.kind));
  showPlan('geo');
  el('planner').hidden = false;
})();
