export const evidenceFixtures=[
 {id:'FIN-024',slug:'financial-reasoning',label:['金融证据','Financial evidence'],title:['一个数字，要对应到正确的版本。','A figure belongs to a specific version.'],file:'management_statement_v2.csv',expected:19991.34,version:'v2',unit:['万元','CNY 10k'],rule:['采用 v2 修订报表，核对金额与单位。','Use revised v2 and check the figure and unit.'],source:{v1:20654.64,v2:19991.34,unit:'CNY 10k'}},
 {id:'SWE-018',slug:'frontier-swe',label:['工程验证','Engineering checks'],title:['结果相同，执行顺序也可能出错。','The outcome can hide an ordering error.'],file:'shutdown_trace.json',expected:3,version:'run-02',unit:['步完成清理','steps to cleanup'],rule:['先请求取消，再等待完成，最后清理注册表。','Request cancellation, await completion, then clear the registry.'],source:{request_cancel:1,await_complete:2,registry_clear:3}},
 {id:'AGT-014',slug:'agent-trajectory',label:['任务追溯','Task provenance'],title:['确认交付，需要相互对应的记录。','A delivery needs connected records.'],file:'shipment_receipts.json',expected:80,version:'batch-04',unit:['件已签收','items received'],rule:['仅合计存在签收凭证的数量，不计待发货项。','Count only items with receipts; exclude pending shipments.'],source:{receipt_a:48,receipt_b:32,pending:8}}
];
export function checkEvidence(fixture,draft){
 const numeric=String(draft.value).trim()!==''&&Number.isFinite(Number(draft.value));
 const checks=[
  {id:'source_link',label:['来源关联','Source link'],ok:draft.linked,detail:draft.linked?fixture.file:'source_ref: null'},
  {id:'version_match',label:['版本一致','Version match'],ok:draft.version===fixture.version,detail:`${draft.version} → ${fixture.version}`},
  {id:'acceptance_rule',label:fixture.id==='SWE-018'?['执行顺序','Execution order']:['数值核验','Numeric check'],ok:numeric&&Math.abs(Number(draft.value)-fixture.expected)<0.000001,detail:fixture.id==='SWE-018'?`cancel(1) → await(2) → clear(${numeric?draft.value:'?'})`:`${numeric?draft.value:'?'} / ${fixture.expected}`}
 ];
 return {fixture:fixture.id,illustrative:true,input:{...draft},checks,accepted:checks.every(c=>c.ok)};
}
