export const DEMO_STEP_INTERVAL_MS = 5000;

export function resolveDemoId(search = "") {
  const requested = new URLSearchParams(search).get("demo");
  return ["finance", "medical", "agent", "swe"].includes(requested) ? requested : "finance";
}

export function formatElapsed(seconds) {
  const elapsed = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(elapsed / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`;
}

export const DEMO_GUIDES = {
  finance: {
    zh: ["审阅现金覆盖与债务到期风险。", "结论是否绑定来源，同时保留限制结论的反证。", "问题、专家判断、来源映射与独立复核裁决。"],
    en: ["Review cash coverage and debt-maturity risk.", "Connect each judgment to its source and preserve counter-evidence.", "Questions, expert judgments, source maps and independent rulings."],
  },
  medical: {
    zh: ["在指定人群与干预条件下回答循证问题。", "证据等级、安全边界与医学复核怎样约束答案。", "循证任务、专家参考、证据等级与升级记录。"],
    en: ["Answer an evidence question for a defined population and intervention.", "Inspect how evidence grade, safety boundaries and medical review constrain answers.", "Evidence tasks, expert references, grades and escalation records."],
  },
  agent: {
    zh: ["从多步工具任务中识别失败，并比较修正路径。", "切换原始与修正轨迹，区分过程问题和最终结果。", "行动轨迹、失败节点、归因与更优路径。"],
    en: ["Identify failure in a multi-step tool task and compare a corrected path.", "Switch original and corrected traces; separate process quality from the outcome.", "Action traces, failure nodes, attribution and improved paths."],
  },
  swe: {
    zh: ["完成仓库修改，并核对补丁与测试结果。", "代码差异、运行日志与回归测试是否形成一致证据。", "任务包、补丁、测试、日志与验证结果。"],
    en: ["Complete a repository change and inspect patch and test results.", "Connect code changes, run logs and regression tests into consistent evidence.", "Task packs, patches, tests, logs and verification results."],
  },
};
