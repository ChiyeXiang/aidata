// Illustrative negotiation scenarios, in RMB per verified unit. Not a buyer rate card.
const tracks = {
  '正式业务会话': {unit:'段独立任务会话', low:20, high:80, question:'能保留哪些对话结构？', options:'时间顺序|角色代号|回复或线程关系|对应附件|决策与处理结果'},
  '完整任务工作空间': {unit:'个完整任务空间', low:200, high:1000, question:'同一任务能关联哪些记录？', options:'任务说明|讨论线程|工具操作|文件版本与差异|最终成果|验收依据'},
  '其他业务资料': {unit:'个可核验案例', low:50, high:200, question:'这些资料可以如何关联？', options:'同一项目编号|同一工单|时间线|业务人员可解释|尚未梳理'}
};
function estimate(){
  const t=tracks[data.方向], n=Number(data.计价数量);
  if(!t || !Number.isSafeInteger(n) || n<1 || n>1000000)return {title:'数量待确认',note:'先由团队协助盘点目录，再计算批次参考金额。'};
  const fmt=v=>v.toLocaleString('zh-CN');
  return {title:'¥'+fmt(t.low*n)+' – ¥'+fmt(t.high*n),note:'情景测算：'+fmt(n)+t.unit+' × ¥'+t.low+'–'+fmt(t.high)+'。假设均通过去重、授权与样例核验。此单价仅为演算示例，尚未经采购确认；整理和专家服务另议。'};
}
