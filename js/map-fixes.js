(()=>{"use strict";const i=globalThis.SS||(globalThis.SS={}),r={moved:{},hidden:{}},c=o=>(Math.round(o*10)/10).toFixed(1),n=o=>JSON.stringify(o);function $(o){const a=Object.keys(o.moved||{}).sort().map(e=>{const[t,s,d]=o.moved[e];return`      ${n(e)}: [${c(t)}, ${c(s)}, ${n(d)}],`}),u=Object.keys(o.hidden||{}).sort().map(e=>`      ${n(e)}: ${n(o.hidden[e])},`),m=(e,t,s,d)=>`    ${e}: ${t}
${s.map(S=>S+`
`).join("")}    ${d},
`;return`  const FIXES = {
${m("moved","{",a,"}")}${m("hidden","{",u,"}")}  };`}i.mapFixes={FIXES:r,format:$},typeof module<"u"&&module.exports&&(module.exports=i.mapFixes)})();
