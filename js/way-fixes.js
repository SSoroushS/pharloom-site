(()=>{"use strict";const i=globalThis.SS||(globalThis.SS={}),c={apart:{},joined:{},seen:{}},o=n=>JSON.stringify(n);function p(n){const r=e=>Object.keys(e||{}).sort().map(s=>`      ${o(s)}: [${e[s].map(([a,S])=>`[${o(a)}, ${o(S)}]`).join(", ")}],`),$=Object.keys(n.seen||{}).sort().map(e=>`      ${o(e)}: true,`),t=(e,s)=>`    ${e}: {
${s.map(a=>a+`
`).join("")}    },
`;return`  const FIXES = {
${t("apart",r(n.apart))}${t("joined",r(n.joined))}${t("seen",$)}  };`}i.wayFixes={FIXES:c,format:p},typeof module<"u"&&module.exports&&(module.exports=i.wayFixes)})();
