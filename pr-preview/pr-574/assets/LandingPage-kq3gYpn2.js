import{d as e}from"./globals-DYj1Nyjm.js";import{O as t,c as n,n as r,r as i,t as a}from"./LoadModal-CMO9WNVD.js";import{$ as o,Gt as s,L as c,Ot as l,Q as u,W as d,Xt as f,a as p,ar as m,c as h,d as g,ft as _,gn as ee,i as v,jt as te,kt as y,lr as b,lt as x,pn as S,r as C,rn as w,s as T,sr as E,t as D,vn as O}from"./main-Nbv253jj.js";var k=e=>{let{componentCls:t}=e;return{[t]:{"&-horizontal":{[`&${t}`]:{"&-sm":{marginBlock:e.marginXS},"&-md":{marginBlock:e.margin}}}}}},A=e=>{let{componentCls:t,sizePaddingEdgeHorizontal:n,colorSplit:r,lineWidth:i,textPaddingInline:a,orientationMargin:o,verticalMarginInline:s}=e,c=`${t}-rail`;return{[t]:{...f(e),borderBlockStart:`${S(i)} solid ${r}`,[c]:{borderBlockStart:`${S(i)} solid ${r}`},"&-vertical":{position:`relative`,top:`-0.06em`,display:`inline-block`,height:`0.9em`,marginInline:s,marginBlock:0,verticalAlign:`middle`,borderTop:0,borderInlineStart:`${S(i)} solid ${r}`},"&-horizontal":{display:`flex`,clear:`both`,width:`100%`,minWidth:`100%`,margin:`${S(e.marginLG)} 0`},[`&-horizontal${t}-with-text`]:{display:`flex`,alignItems:`center`,margin:`${S(e.dividerHorizontalWithTextGutterMargin)} 0`,color:e.colorTextHeading,fontWeight:500,fontSize:e.fontSizeLG,whiteSpace:`nowrap`,textAlign:`center`,borderBlockStart:`0 ${r}`,[`${c}-start, ${c}-end`]:{width:`50%`,borderBlockStartColor:`inherit`,borderBlockEnd:0,content:`''`}},[`&-horizontal${t}-with-text-start`]:{[`${c}-start`]:{width:`calc(${o} * 100%)`},[`${c}-end`]:{width:`calc(100% - ${o} * 100%)`}},[`&-horizontal${t}-with-text-end`]:{[`${c}-start`]:{width:`calc(100% - ${o} * 100%)`},[`${c}-end`]:{width:`calc(${o} * 100%)`}},[`${t}-inner-text`]:{display:`inline-block`,paddingBlock:0,paddingInline:a},"&-dashed":{background:`none`,borderColor:r,borderStyle:`dashed`,borderWidth:`${S(i)} 0 0`,[c]:{borderBlockStart:`${S(i)} dashed ${r}`}},[`&-horizontal${t}-with-text${t}-dashed`]:{[`${c}-start, ${c}-end`]:{borderStyle:`dashed none none`}},[`&-vertical${t}-dashed`]:{borderInlineStartWidth:i,borderInlineEnd:0,borderBlockStart:0,borderBlockEnd:0},"&-dotted":{background:`none`,borderColor:r,borderStyle:`dotted`,borderWidth:`${S(i)} 0 0`,[c]:{borderBlockStart:`${S(i)} dotted ${r}`}},[`&-horizontal${t}-with-text${t}-dotted`]:{"&::before, &::after":{borderStyle:`dotted none none`}},[`&-vertical${t}-dotted`]:{borderInlineStartWidth:i,borderInlineEnd:0,borderBlockStart:0,borderBlockEnd:0},[`&-plain${t}-with-text`]:{color:e.colorText,fontWeight:`normal`,fontSize:e.fontSize},[`&-horizontal${t}-with-text-start${t}-no-default-orientation-margin-start`]:{[`${c}-start`]:{width:0},[`${c}-end`]:{width:`100%`},[`${t}-inner-text`]:{paddingInlineStart:n}},[`&-horizontal${t}-with-text-end${t}-no-default-orientation-margin-end`]:{[`${c}-start`]:{width:`100%`},[`${c}-end`]:{width:0},[`${t}-inner-text`]:{paddingInlineEnd:n}}}}},ne=s(`Divider`,e=>{let t=w(e,{dividerHorizontalWithTextGutterMargin:e.margin,sizePaddingEdgeHorizontal:0});return[A(t),k(t)]},e=>({textPaddingInline:`1em`,orientationMargin:.05,verticalMarginInline:e.marginXS}),{unitless:{orientationMargin:!0}}),j=e(b()),re=[`left`,`right`,`center`,`start`,`end`],M=j.forwardRef((e,t)=>{let{getPrefixCls:n,direction:r,className:i,style:a,classNames:o,styles:s}=ee(`divider`),{prefixCls:c,type:u,orientation:d,vertical:f,titlePlacement:p,orientationMargin:m,className:h,rootClassName:g,children:v,dashed:b,variant:S=`solid`,plain:C,style:w,size:T,classNames:E,styles:D,...k}=e,A=n(`divider`,c),M=`${A}-rail`,[N,P]=ne(A),F=x(T),I=!!v,L=re.includes(d||``),R=j.useMemo(()=>{let e=p??(L?d:`center`);return e===`left`?r===`rtl`?`end`:`start`:e===`right`?r===`rtl`?`start`:`end`:e},[r,d,p,L]),z=R===`start`&&m!=null,B=R===`end`&&m!=null,[V,H]=_(d,f,u),U={...e,orientation:V,titlePlacement:R,size:F},W=y(a),[G,K]=l([o,E],[s,W,D],{props:U}),q=O(A,i,N,P,`${A}-${V}`,{[`${A}-with-text`]:I,[`${A}-with-text-${R}`]:I,[`${A}-dashed`]:!!b,[`${A}-${S}`]:S!==`solid`,[`${A}-plain`]:!!C,[`${A}-rtl`]:r===`rtl`,[`${A}-no-default-orientation-margin-start`]:z,[`${A}-no-default-orientation-margin-end`]:B,[`${A}-md`]:F===`medium`||F===`middle`,[`${A}-sm`]:F===`small`,[M]:!v,[G.rail]:G.rail&&!v},h,g,G.root),J=j.useMemo(()=>te(m)?m:/^\d+$/.test(m)?Number(m):m,[m]),Y={marginInlineStart:z?J:void 0,marginInlineEnd:B?J:void 0},X=j.useRef(null);return j.useImperativeHandle(t,()=>({nativeElement:X.current})),j.createElement(`div`,{ref:X,className:q,style:{...K.root,...v?{}:K.rail,...w},...k,role:`separator`},v&&!H&&j.createElement(j.Fragment,null,j.createElement(`div`,{className:O(M,`${M}-start`,G.rail),style:K.rail}),j.createElement(`span`,{className:O(`${A}-inner-text`,G.content),style:{...Y,...K.content}},v),j.createElement(`div`,{className:O(M,`${M}-end`,G.rail),style:K.rail})))}),N=``+new URL(`banner-video-CC9MkvaF.mp4`,import.meta.url).href,P=g(),F={viewerChannelSettings:{maskChannelName:``,groups:[{name:`Channels`,channels:[{match:[0],enabled:!0,lut:[`autoij`,`autoij`],color:`C3C3C3`},{match:[1],enabled:!1},{match:[2],enabled:!0,colorizeEnabled:!0}]}]},viewerSettings:{viewMode:c.xy,density:2.5}},I=[{name:`hiPSC FOV-nuclei timelapse datasets`,inReview:!1,description:(0,P.jsxs)(`p`,{children:[`3D timelapses of nuclei in growing hiPS cell colonies of three different starting sizes. Timelapse datasets include 3D transmitted-light bright-field and lamin B1-mEGFP fluorescence 20x images and 3D nuclear segmentation images. These datasets are`,` `,(0,P.jsx)(C,{href:`https://open.quiltdata.com/b/allencell/tree/aics/nuc-morph-dataset/hipsc_fov_nuclei_timelapse_dataset/hipsc_fov_nuclei_timelapse_data_used_for_analysis/baseline_colonies_fov_timelapse_dataset/`,children:`available for download on Quilt`}),` `,`.`]}),publicationInfo:{url:new URL(`https://doi.org/10.1016/j.cels.2025.101265`),name:`Colony context and size-dependent compensation mechanisms give rise to variations in nuclear growth trajectories`,citation:`Cell Systems, May 2025`},datasets:[{name:`Small colony`,loadParams:{imageUrl:{scenes:[[`https://allencell.s3.amazonaws.com/aics/nuc-morph-dataset/hipsc_fov_nuclei_timelapse_dataset/hipsc_fov_nuclei_timelapse_data_used_for_analysis/baseline_colonies_fov_timelapse_dataset/20200323_09_small/raw.ome.zarr`,`https://allencell.s3.amazonaws.com/aics/nuc-morph-dataset/hipsc_fov_nuclei_timelapse_dataset/hipsc_fov_nuclei_timelapse_data_used_for_analysis/baseline_colonies_fov_timelapse_dataset/20200323_09_small/seg.ome.zarr`]]},cellId:``,imageDownloadHref:``,parentImageDownloadHref:``,...F},hideTitle:!0},{name:`Medium colony`,loadParams:{imageUrl:{scenes:[[`https://allencell.s3.amazonaws.com/aics/nuc-morph-dataset/hipsc_fov_nuclei_timelapse_dataset/hipsc_fov_nuclei_timelapse_data_used_for_analysis/baseline_colonies_fov_timelapse_dataset/20200323_06_medium/raw.ome.zarr`,`https://allencell.s3.amazonaws.com/aics/nuc-morph-dataset/hipsc_fov_nuclei_timelapse_dataset/hipsc_fov_nuclei_timelapse_data_used_for_analysis/baseline_colonies_fov_timelapse_dataset/20200323_06_medium/seg.ome.zarr`]]},cellId:``,imageDownloadHref:``,parentImageDownloadHref:``,...F},hideTitle:!0},{name:`Large colony`,loadParams:{imageUrl:{scenes:[[`https://allencell.s3.amazonaws.com/aics/nuc-morph-dataset/hipsc_fov_nuclei_timelapse_dataset/hipsc_fov_nuclei_timelapse_data_used_for_analysis/baseline_colonies_fov_timelapse_dataset/20200323_05_large/raw.ome.zarr`,`https://allencell.s3.amazonaws.com/aics/nuc-morph-dataset/hipsc_fov_nuclei_timelapse_dataset/hipsc_fov_nuclei_timelapse_data_used_for_analysis/baseline_colonies_fov_timelapse_dataset/20200323_05_large/seg.ome.zarr`]]},cellId:``,imageDownloadHref:``,parentImageDownloadHref:``,...F},hideTitle:!0}]}];function L(e){let t={name:`AICS-10_5_5`,sizeX:64,sizeY:64,sizeZ:64,sizeC:3,physicalPixelSize:[1,1,1],spatialUnit:``,channelNames:[`DRAQ5`,`EGFP`,`SEG_Memb`]},n=[d.createSphere(64,64,64,24,e),d.createTorus(64,64,64,24,8,e),d.createCone(64,64,64,24,24,e)],r=d.concatenateArrays(n,e);return{metadata:t,data:{dtype:e,shape:[n.length,64,64,64],buffer:new DataView(r.buffer)}}}var R=L(`uint8`),z=L(`uint16`),B=L(`float32`),V={viewerChannelSettings:{maskChannelName:``,groups:[{name:`Channels`,channels:[{match:[0],enabled:!0,lut:[`autoij`,`autoij`]},{match:[1],enabled:!0,lut:[`autoij`,`autoij`]},{match:[2],enabled:!0,lut:[`autoij`,`autoij`]}]}]},viewerSettings:{viewMode:c.threeD,density:2.5}};R.data,R.metadata,{...V},z.data,z.metadata,{...V},B.data,B.metadata,{...V},{...V},{...V},{...V},{...V},{...V},{...V},{...V},{...V},{...V},{...V},{...V},{...V},{...V},{...V},{...V},{...V};var H=u.ul`
  padding: 0;
  width: 100%;
  display: grid;

  // Use grid + subgrid to align the title, description, and button for each horizontal
  // row of cards. repeat is used to tile the layout if the cards wrap to a new line.
  grid-template-rows: repeat(3, auto);
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  justify-content: space-around;
  text-align: start;
  gap: 0px 20px;
`,U=u.li`
  display: grid;
  grid-template-rows: subgrid;
  grid-row: span 3;
  grid-row-gap: 2px;
  min-width: 180px;
  margin-top: 20px;

  & > h3 {
    display: grid;
    margin: 0;
  }
  & > p {
    display: grid;
  }
  & > a,
  & > button {
    margin: 4px auto 0 0;
    display: grid;
  }
`;function W(e){let{dataset:t,index:n,onClickLoad:r}=e;return(0,P.jsxs)(U,{children:[(0,P.jsx)(`h3`,{children:t.name}),(0,P.jsx)(`p`,{children:t.description}),(0,P.jsx)(`div`,{children:(0,P.jsxs)(o,{type:`primary`,onClick:()=>r(t.loadParams,t.hideTitle),style:{paddingTop:5},children:[`Load`,(0,P.jsxs)(h,{children:[` dataset `,t.name]})]})})]},n)}function G(e){let{datasets:t,onClickLoad:n}=e;return(0,P.jsx)(H,{children:t.map((e,t)=>(0,P.jsx)(W,{dataset:e,index:t,onClickLoad:n},t))})}var K=u.li`
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 10px;

  & h3 {
    font-weight: 600;
  }

  & h2 {
    font-size: 20px;
  }

  & p,
  & h2,
  & span {
    margin: 0;
  }

  & a {
    // Add 2px margin to maintain the same visual gap that text has
    margin-top: 2px;
    text-decoration: underline;
  }

  & :first-child {
    // Add some visual separation beneath title element
    margin-bottom: 2px;
  }
`,q=u(T)`
  border-radius: 4px;
  padding: 1px 6px;
  border: 1px solid var(--color-flag-background);
  height: 23px;
  flex-wrap: wrap;

  && > p {
    color: var(--color-flag-text);
    font-size: 11px;
    font-weight: 500;
    margin-bottom: 0;
    white-space: nowrap;
  }
`;function J(e){let{project:n,index:r,onClickLoad:i}=e,a=n.inReview?(0,P.jsxs)(T,{$gap:10,children:[(0,P.jsx)(`h2`,{children:n.name}),(0,P.jsx)(t,{title:`Final version of dataset will be released when associated paper is published`,children:(0,P.jsx)(q,{children:(0,P.jsx)(`p`,{children:`IN REVIEW`})})})]}):(0,P.jsx)(`h2`,{children:n.name}),s=n.publicationInfo,c=s?(0,P.jsxs)(`p`,{children:[`Related publication: `,(0,P.jsx)(C,{href:s.url.toString(),children:s.name}),` (`,s.citation,`)`]}):null,l=n.loadParams?(0,P.jsx)(`div`,{children:(0,P.jsxs)(o,{onClick:()=>i(n.loadParams,n.hideTitle),style:{paddingTop:5},children:[`Load`,(0,P.jsxs)(h,{children:[` dataset `,n.name]})]})}):null,u=n.datasets?(0,P.jsx)(G,{datasets:n.datasets,onClickLoad:i}):null;return(0,P.jsxs)(K,{children:[a,(0,P.jsx)(`p`,{children:n.description}),c,l,u]},r)}var Y=u.ul`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 0;
  margin-top: 0;

  // Add a pseudo-element line between cards
  & > li:not(:first-child)::before {
    content: "";
    display: block;
    width: 100%;
    height: 1px;
    background-color: var(--color-layout-dividers);
    margin-bottom: 15px;
  }
`;function X(e){return(0,P.jsx)(Y,{children:e.projects.map((t,n)=>(0,P.jsx)(J,{project:t,index:n,onClickLoad:e.onClickLoad},n))})}var Z=1060,ie=u(p)`
  position: relative;
  --container-padding-x: 20px;
  padding: 40px var(--container-padding-x);
  overflow: hidden;
  margin: 0;
`,ae=u(p)`
  --padding-x: 30px;
  padding: 26px var(--padding-x);
  max-width: calc(${Z}px - 2 * var(--padding-x));

  --total-padding-x: calc(2 * var(--padding-x) + 2 * var(--container-padding-x));
  width: calc(90vw - var(--total-padding-x));
  border-radius: 5px;
  background-color: var(--color-landingpage-banner-highlight-bg);
  gap: 20px;

  & h1 {
    margin: 0;
  }

  & h2 {
    color: var(--color-text-body);
    margin: 0;
  }

  && > p {
    font-size: 16px;
    margin: 0;
  }
`,oe=u.div`
  position: absolute;
  top: 0;
  right: 0;
  width: 100%;
  height: 100%;
  background-color: #000;
  z-index: -1;

  & > div {
    position: absolute;
    width: 100%;
    height: 100%;
    background-image: linear-gradient(90deg, rgba(35, 25, 50, 0.5) 50%, rgba(0, 0, 0, 0) 70%);
    z-index: 3;
  }

  & > video {
    position: absolute;
    width: 100%;
    max-width: 1400px;
    height: 100%;
    left: 35%;
    object-fit: cover;
  }
`,Q=u(v)`
  max-width: ${Z}px;
  width: calc(90vw - 40px);
  margin: auto;
  padding: 0 20px;
  gap: 20px;

  h2 {
    color: var(--color-text-header);
  }
`,se=u.li`
  display: grid;
  width: 100%;
  grid-template-rows: repeat(2, auto);
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  padding: 0;
  justify-content: space-evenly;
  column-gap: 20px;
  margin: 30px 0 0 0;
`,$=u(v)`
  display: grid;
  grid-template-rows: subgrid;
  grid-row: span 2;
  margin-bottom: 20px;

  & > h3 {
    font-weight: 600;
    margin: 0 0 4px 0;
  }

  & > p {
    margin: 0;
  }
`,ce=u(p)`
  background-color: var(--color-landingpage-bg-alt);
  // The lower margin on the top is required because of the 20px margin after FeatureHighlightsItem
  margin: 10px 0 30px 0;
  padding: 30px;
  & h2 {
    color: var(--color-text-header);
  }
`,le=u(o)`
  color: var(--color-text-body);
  &:focus-visible > span,
  &:hover > span {
    text-decoration: underline;
  }
`;function ue(e){let t=E(),[o]=m();(0,j.useEffect)(()=>{n(window.location.search).then(({args:e})=>{Object.keys(e).length>0&&(console.log(`Detected URL parameters. Redirecting from landing page to viewer.`),t(`viewer?`+o.toString(),{state:e,replace:!0}))})},[t,o]);let s=(e,n)=>{let r=n?`&hideTitle=true`:``;t(`/viewer?url=${i(e.imageUrl)}${r}`,{state:e})},[c,l]=(0,j.useState)(window.matchMedia(`(prefers-reduced-motion: no-preference)`).matches);return(0,j.useEffect)(()=>{let e=window.matchMedia(`(prefers-reduced-motion: no-preference)`);return e.addEventListener(`change`,()=>{l(e.matches)}),()=>{e.removeEventListener(`change`,()=>{l(e.matches)})}},[]),(0,P.jsxs)(`div`,{style:{backgroundColor:`var(--color-landingpage-bg)`,minHeight:`100%`},children:[(0,P.jsx)(D,{children:(0,P.jsxs)(T,{$gap:12,children:[(0,P.jsx)(T,{$gap:2,children:(0,P.jsx)(a,{onLoad:s})}),(0,P.jsx)(r,{})]})}),(0,P.jsxs)(ie,{children:[(0,P.jsxs)(oe,{style:{zIndex:1},children:[(0,P.jsx)(`video`,{autoPlay:c,loop:!0,muted:!0,children:(0,P.jsx)(`source`,{src:N,type:`video/mp4`})}),(0,P.jsx)(`div`,{})]}),(0,P.jsxs)(ae,{style:{zIndex:1},children:[(0,P.jsxs)(p,{children:[(0,P.jsx)(`h1`,{children:`Vol-E`}),(0,P.jsx)(`h2`,{children:`An interactive, web-based viewer for 3D volume data`})]}),(0,P.jsx)(`p`,{children:`Vol-E (Volume Explorer) is an open-use online tool designed to visualize, analyze, and interpret multi-channel 3D microscopy data. Ideal for researchers, educators, and students, the viewer offers powerful interactive tools to extract key insights from imaging data.`})]})]}),(0,P.jsx)(Q,{children:(0,P.jsxs)(se,{children:[(0,P.jsxs)($,{children:[(0,P.jsx)(`h3`,{children:`Multiresolution OME-Zarr support`}),(0,P.jsx)(`p`,{children:`Load your cloud-hosted OME-Zarr v0.4 and v0.5 images via http(s).`})]}),(0,P.jsxs)($,{children:[(0,P.jsx)(`h3`,{children:`Multiple viewing modes`}),(0,P.jsx)(`p`,{children:`Rotate and examine the volume in 3D, or focus on single Z slices in 2D at higher resolution.`})]}),(0,P.jsxs)($,{children:[(0,P.jsx)(`h3`,{children:`Time-series playthrough`}),(0,P.jsx)(`p`,{children:`Interactively explore dynamics and manipulate timelapse videos realtime in 2D or 3D.`})]}),(0,P.jsxs)($,{children:[(0,P.jsx)(`h3`,{children:`Customizable settings`}),(0,P.jsx)(`p`,{children:`Switch colors, toggle channels, and apply thresholds to reveal interesting features in data.`})]})]})}),(0,P.jsx)(ce,{children:(0,P.jsx)(`h2`,{style:{margin:0},children:`Load a dataset below or your own data to get started.`})}),(0,P.jsx)(Q,{style:{paddingBottom:`400px`},children:(0,P.jsx)(X,{projects:I,onClickLoad:s})}),(0,P.jsxs)(Q,{style:{padding:`0 30px 40px 30px`,display:`block`},children:[(0,P.jsx)(M,{}),(0,P.jsx)(p,{style:{paddingTop:`20px`},children:(0,P.jsxs)(le,{type:`text`,className:`ot-sdk-show-settings`,children:[`Cookie settings`,(0,P.jsx)(h,{children:`(opens popup menu)`})]})})]})]})}export{ue as default};