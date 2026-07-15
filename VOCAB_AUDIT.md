# 单词分组检查报告

## 总览

- `单词.docx`：702 行词条，699 个唯一单词。
- `words.js`：311 组，705 个词条，702 个唯一单词。
- 当前主要问题不是重复过多，而是分组粒度偏碎：`words.js` 中有 92 个单词独立成组，123 个双词组。
- `words.js` 比 `单词.docx` 多 3 个词：`critical`、`criticism`、`criticize`。如果 docx 是源文件，需要确认这 3 个词是否应该补回 docx。

## 重复项

### 明确重复

- `delegate`
  - 第 12 组：`delegate 代表`
  - 第 311 组：`delegate 代表`
  - 建议：删除第 311 组里的重复项，保留第 12 组。

- `dedicate`
  - 第 12 组：`dedicate 致力于`
  - 第 311 组：`dedicate 献给`
  - 建议：可以保留一个词条，释义合并为“致力于；献给”。如果用于混淆记忆，保留在 `delicate / dedicate / delegate` 组最合适。

- `demonstrate`
  - 第 18 组：`demonstrate 证明`
  - 第 110 组：`demonstrate 演示`
  - 建议：保留一个词条，释义合并为“证明；演示”。第 18 组已有 `democratic / dramatic / drastic / domestic`，更像形近组，建议放在那里。

## 可疑拼写或释义

- `swall 膨胀`：疑似应为 `swell 膨胀`。
- `manul 手动的`：疑似应为 `manual 手动的`。
- `drastical 急剧的`：`drastical` 很少用，建议改为 `drastic` 或删除，避免和 `drastic` 重复。
- `resist 登记`：`resist` 是“抵抗；抗拒”。如果想表达“登记”，应为 `register`。
- `tactics 战略`：更准确是“战术”；“战略”通常是 `strategy`。
- `forge 熔炉`：在 `fabricate / forge` 组中，学习重点很可能是“伪造”。建议释义写成“伪造；锻造；熔炉”。
- `consolidate 合体`：建议改为“巩固；合并”。
- `persevere 坚持不懈的`：词性是动词，建议改为“坚持；坚持不懈”。
- `cherish 真爱`：建议改为“珍惜；珍爱”。
- `ridge 山脉`：更准确是“山脊；岭”。
- `crude 原油`：`crude oil` 是原油；单独 `crude` 常见义是“粗糙的；原始的；粗鲁的”。

## 建议合并的分组

这些合并能减少类别数量，同时不破坏你原本“形近、意近、易混淆”的学习逻辑。

### 1. 形近/词根组内部合并

- 第 10 组 `merge / emerge` 可与第 195 组 `advent` 建立“出现/显现”关联，但不一定合并进同组。
- 第 11 组 `depict / dictate` 可与第 212 组 `portray` 合并为“描绘/表达”组。
- 第 12 组 `fragile / delicate / dedicate / delegate` 应吸收第 311 组的 `dedicate / delegate`，删除末尾重复。
- 第 18 组 `demonstrate / democratic / dramatic / drastic / domestic / romantic` 建议删除或修正 `drastical`，并合并第 110 组 `demonstrate 演示` 的释义。
- 第 68 组 `quench / instinct / extinct / extinguish / distinguish` 可吸收第 67 组 `discriminate`，形成“区分/消除/灭绝”易混组。
- 第 202 组 `manuscript / manul` 中 `manul` 建议改为 `manual`。

### 2. 意近组可合并

- `sensible / advisable`：都可归到“明智/可取”。
- `incentive / spur / stimulate`：都与“刺激/激励”有关。
- `suppress / restrain / inhibit`：都与“抑制/限制”有关，可保留 `compress` 作为形近扩展。
- `capture / clutch / grab / snatch`：都与“抓住/夺取”有关。
- `yield / manufacture`：都可涉及“生产”，但 `yield` 还有“屈服/产出”，建议作为多义词注明。
- `fabulous / terrific`：都表示“极好的”，可合并。
- `rot / decay`：都表示“腐烂”，可合并。
- `synthetic / composite`：都表示“合成的”，可合并。
- `breed / species`：都与“种类/物种”有关，可合并。
- `deceive / deceit`：一动一名，可合并为“欺骗”词族。

### 3. 主题组可扩展

- “边缘/边界”：`verge / fringe / margin / frontier / marginal`，这一组已经比较完整。
- “手部动作”：`scratch / clutch / grab / snatch / shave / scrape`，可考虑吸收 `pinch`。
- “呼吸/口鼻动作”：`lick / spit / sneeze / sniff / inhale / inject` 中 `inject` 不太属于口鼻动作，可单独放到“注入/插入”类。
- “继承/遗产”：`heritage / inherit / heir` 已经合理。
- “编织/纺织”：`knit / weave / stitch / spin / textile` 已经合理。

## 推荐的新分类框架

现在 311 个组偏碎，建议改为“两层分类”：

1. 大类用于导航，建议 8 到 10 类。
2. 小组仍保留 2 到 6 个词，适合背诵和测验。

推荐大类如下：

- 形近易混：拼写相似、前后缀相似，如 `principal / principle`、`complement / compliment`。
- 意近辨析：中文释义接近，如 `concise / brief`、`cease / halt`。
- 反义/对照：如 `transient / permanent`、`import / export`、`ascend / descend`。
- 词根词族：同源或派生，如 `prosper / prosperity`、`formula / formulate`。
- 动作行为：抓、推、压、扔、攻击、移动等动词组。
- 状态性质：严厉、脆弱、巨大、精致、有效、过时等形容词组。
- 社会法律经济：合同、税收、审计、诉讼、垄断、货币等。
- 自然物质空间：地形、材料、液体、气候、边缘、方向等。
- 情绪心理表达：愤怒、嫉妒、悲伤、傲慢、偏见、恐惧等。
- 零散待归类：暂时无法稳定归类的单词，后续逐步吸收进前面大类。

## 优先处理顺序

1. 先修正明显错误：`swall`、`manul`、`resist 登记`、`tactics 战略`、`drastical`。
2. 删除或合并 3 个重复词：`delegate`、`dedicate`、`demonstrate`。
3. 合并同义跨组：先处理 `discriminate / distinguish`、`depict / portray`、`sensible / advisable`、`incentive / spur / stimulate`。
4. 把 92 个单词独立组逐步归入大类；无法归入的保留到“零散待归类”。
5. 如果网站继续使用 `words.js`，建议在数据里新增 `category` 字段，而不是只用“第 N 组”。这样既能减少导航混乱，又不牺牲小组背诵效果。
