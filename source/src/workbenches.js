// Illustrative workbench concepts; original task materials and films remain separate.
export const CASE_WORKBENCHES={
 'financial-reasoning':'finance',
 'legal-long-context':'legal',
 'medical-evidence':'medical',
 'stem-challenge-sets':'stem',
 'agent-trajectory':'trajectory',
 'mle-mls-benchmark':'mle',
 'programbench-reconstruction':'program',
 'frontier-swe':'swe',
 'geoscience-synthesis':'geology',
 'education-assessment':'education'
};
export const workbenchForCase=slug=>`/meridian/screens/${CASE_WORKBENCHES[slug]}-v20.png`;
export const workbenchForImage=src=>`/meridian/screens/${src.split('/').at(-1).replace('.jpg','').replace(/-(zh|en)$/,'')}-v20.png`;
