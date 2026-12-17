import{c as e,d as t}from"./gh_route_utils-NXpBQIjN.js";import{S as n,Ut as r,Vt as i,Wt as a,Y as o,Yt as s,at as c,c as l,dt as ee,f as u,i as d,l as f,m as p,p as m,qt as te,r as ne,u as h,v as g,x as _,y as v}from"./main-DZLFFRkf.js";import{G as y,J as b,a as re,i as ie,n as ae,o as oe,q as se,r as ce,s as x,t as le,x as ue}from"./LoadModal-D1GxC1N6.js";var S,de=e((()=>{S=new URL(`banner-video-CC9MkvaF.mp4`,import.meta.url).href})),C=e((()=>{de()})),w,T,E,et=e((()=>{s(),x(),p(),w=g(),T={viewerChannelSettings:{maskChannelName:``,groups:[{name:`Channels`,channels:[{match:[0],enabled:!0,lut:[`autoij`,`autoij`],color:`C3C3C3`},{match:[1],enabled:!1},{match:[2],enabled:!0,colorizeEnabled:!0}]}]},viewerSettings:{viewMode:y.xy,density:2.5}},E=[{name:`hiPSC FOV-nuclei timelapse datasets`,inReview:!1,description:w.jsxs(`p`,{children:[`3D timelapses of nuclei in growing hiPS cell colonies of three different starting sizes. Timelapse datasets include 3D transmitted-light bright-field and lamin B1-mEGFP fluorescence 20x images and 3D nuclear segmentation images. These datasets are`,` `,w.jsx(l,{href:`https://open.quiltdata.com/b/allencell/tree/aics/nuc-morph-dataset/hipsc_fov_nuclei_timelapse_dataset/hipsc_fov_nuclei_timelapse_data_used_for_analysis/baseline_colonies_fov_timelapse_dataset/`,children:`available for download on Quilt`}),` `,`.`]}),publicationInfo:{url:new URL(`https://doi.org/10.1016/j.cels.2025.101265`),name:`Colony context and size-dependent compensation mechanisms give rise to variations in nuclear growth trajectories`,citation:`Cell Systems, May 2025`},datasets:[{name:`Small colony`,loadParams:{imageUrl:{scenes:[[`https://allencell.s3.amazonaws.com/aics/nuc-morph-dataset/hipsc_fov_nuclei_timelapse_dataset/hipsc_fov_nuclei_timelapse_data_used_for_analysis/baseline_colonies_fov_timelapse_dataset/20200323_09_small/raw.ome.zarr`,`https://allencell.s3.amazonaws.com/aics/nuc-morph-dataset/hipsc_fov_nuclei_timelapse_dataset/hipsc_fov_nuclei_timelapse_data_used_for_analysis/baseline_colonies_fov_timelapse_dataset/20200323_09_small/seg.ome.zarr`]]},cellId:``,imageDownloadHref:``,parentImageDownloadHref:``,...T},hideTitle:!0},{name:`Medium colony`,loadParams:{imageUrl:{scenes:[[`https://allencell.s3.amazonaws.com/aics/nuc-morph-dataset/hipsc_fov_nuclei_timelapse_dataset/hipsc_fov_nuclei_timelapse_data_used_for_analysis/baseline_colonies_fov_timelapse_dataset/20200323_06_medium/raw.ome.zarr`,`https://allencell.s3.amazonaws.com/aics/nuc-morph-dataset/hipsc_fov_nuclei_timelapse_dataset/hipsc_fov_nuclei_timelapse_data_used_for_analysis/baseline_colonies_fov_timelapse_dataset/20200323_06_medium/seg.ome.zarr`]]},cellId:``,imageDownloadHref:``,parentImageDownloadHref:``,...T},hideTitle:!0},{name:`Large colony`,loadParams:{imageUrl:{scenes:[[`https://allencell.s3.amazonaws.com/aics/nuc-morph-dataset/hipsc_fov_nuclei_timelapse_dataset/hipsc_fov_nuclei_timelapse_data_used_for_analysis/baseline_colonies_fov_timelapse_dataset/20200323_05_large/raw.ome.zarr`,`https://allencell.s3.amazonaws.com/aics/nuc-morph-dataset/hipsc_fov_nuclei_timelapse_dataset/hipsc_fov_nuclei_timelapse_data_used_for_analysis/baseline_colonies_fov_timelapse_dataset/20200323_05_large/seg.ome.zarr`]]},cellId:``,imageDownloadHref:``,parentImageDownloadHref:``,...T},hideTitle:!0}]}]}));function D(e){let t={name:`AICS-10_5_5`,sizeX:64,sizeY:64,sizeZ:64,sizeC:3,physicalPixelSize:[1,1,1],spatialUnit:``,channelNames:[`DRAQ5`,`EGFP`,`SEG_Memb`]},n=[b.createSphere(64,64,64,24,e),b.createTorus(64,64,64,24,8,e),b.createCone(64,64,64,24,24,e)],r=b.concatenateArrays(n,e);return{metadata:t,data:{dtype:e,shape:[n.length,64,64,64],buffer:new DataView(r.buffer)}}}var O,k,A,j,tt=e((()=>{se(),x(),O=D(`uint8`),k=D(`uint16`),A=D(`float32`),j={viewerChannelSettings:{maskChannelName:``,groups:[{name:`Channels`,channels:[{match:[0],enabled:!0,lut:[`autoij`,`autoij`]},{match:[1],enabled:!0,lut:[`autoij`,`autoij`]},{match:[2],enabled:!0,lut:[`autoij`,`autoij`]}]}]},viewerSettings:{viewMode:y.threeD,density:2.5}},O.data,O.metadata,{...j},k.data,k.metadata,{...j},A.data,A.metadata,{...j},{...j},{...j},{...j},{...j},{...j},{...j},{...j},{...j},{...j},{...j},{...j},{...j},{...j},{...j},{...j},{...j}}));function nt(e){let{dataset:t,index:n,onClickLoad:r}=e;return M.jsxs(P,{children:[M.jsx(`h3`,{children:t.name}),M.jsx(`p`,{children:t.description}),M.jsx(`div`,{children:M.jsxs(c,{type:`primary`,onClick:()=>r(t.loadParams,t.hideTitle),style:{paddingTop:5},children:[`Load`,M.jsxs(m,{children:[` dataset `,t.name]})]})})]},n)}function rt(e){let{datasets:t,onClickLoad:n}=e;return M.jsx(N,{children:t.map((e,t)=>M.jsx(nt,{dataset:e,index:t,onClickLoad:n},t))})}var M,N,P,F=e((()=>{n(),s(),_(),p(),M=g(),N=v.ul`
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
`,P=v.li`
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
`}));function I(e){let{project:t,index:n,onClickLoad:r}=e,i=t.inReview?L.jsxs(u,{$gap:10,children:[L.jsx(`h2`,{children:t.name}),L.jsx(ee,{title:`Final version of dataset will be released when associated paper is published`,children:L.jsx(z,{children:L.jsx(`p`,{children:`IN REVIEW`})})})]}):L.jsx(`h2`,{children:t.name}),a=t.publicationInfo,o=a?L.jsxs(`p`,{children:[`Related publication: `,L.jsx(l,{href:a.url.toString(),children:a.name}),` (`,a.citation,`)`]}):null,s=t.loadParams?L.jsx(`div`,{children:L.jsxs(c,{onClick:()=>r(t.loadParams,t.hideTitle),style:{paddingTop:5},children:[`Load`,L.jsxs(m,{children:[` dataset `,t.name]})]})}):null,d=t.datasets?L.jsx(rt,{datasets:t.datasets,onClickLoad:r}):null;return L.jsxs(R,{children:[i,L.jsx(`p`,{children:t.description}),o,s,d]},n)}var L,R,z,it=e((()=>{n(),s(),_(),p(),F(),L=g(),R=v.li`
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
`,z=v(u)`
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
`}));function at(e){return B.jsx(V,{children:e.projects.map((t,n)=>B.jsx(I,{project:t,index:n,onClickLoad:e.onClickLoad},n))})}var B,V,H=e((()=>{s(),_(),it(),B=g(),V=v.ul`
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
`}));function ot(e){let t=te(),[n]=a();U.useEffect(()=>{ue(window.location.search).then(({args:e})=>{Object.keys(e).length>0&&(console.log(`Detected URL parameters. Redirecting from landing page to viewer.`),t(`viewer?`+n.toString(),{state:e,replace:!0}))})},[t,n]);let r=(e,n)=>{let r=n?`&hideTitle=true`:``;t(`/viewer?url=${re(e.imageUrl)}${r}`,{state:e})},[i,s]=U.useState(window.matchMedia(`(prefers-reduced-motion: no-preference)`).matches);return U.useEffect(()=>{let e=window.matchMedia(`(prefers-reduced-motion: no-preference)`);return e.addEventListener(`change`,()=>{s(e.matches)}),()=>{e.removeEventListener(`change`,()=>{s(e.matches)})}},[]),W.jsxs(`div`,{style:{backgroundColor:`var(--color-landingpage-bg)`,minHeight:`100%`},children:[W.jsx(ne,{children:W.jsxs(u,{$gap:12,children:[W.jsx(u,{$gap:2,children:W.jsx(le,{onLoad:r})}),W.jsx(ce,{})]})}),W.jsxs(K,{children:[W.jsxs(J,{style:{zIndex:1},children:[W.jsx(`video`,{autoPlay:i,loop:!0,muted:!0,children:W.jsx(`source`,{src:S,type:`video/mp4`})}),W.jsx(`div`,{})]}),W.jsxs(q,{style:{zIndex:1},children:[W.jsxs(h,{children:[W.jsx(`h1`,{children:`Vol-E`}),W.jsx(`h2`,{children:`An interactive, web-based viewer for 3D volume data`})]}),W.jsx(`p`,{children:`Vol-E (Volume Explorer) is an open-use online tool designed to visualize, analyze, and interpret multi-channel 3D microscopy data. Ideal for researchers, educators, and students, the viewer offers powerful interactive tools to extract key insights from imaging data.`})]})]}),W.jsx(Y,{children:W.jsxs(X,{children:[W.jsxs(Z,{children:[W.jsx(`h3`,{children:`Multiresolution OME-Zarr support`}),W.jsx(`p`,{children:`Load your cloud-hosted OME-Zarr v0.4 and v0.5 images via http(s).`})]}),W.jsxs(Z,{children:[W.jsx(`h3`,{children:`Multiple viewing modes`}),W.jsx(`p`,{children:`Rotate and examine the volume in 3D, or focus on single Z slices in 2D at higher resolution.`})]}),W.jsxs(Z,{children:[W.jsx(`h3`,{children:`Time-series playthrough`}),W.jsx(`p`,{children:`Interactively explore dynamics and manipulate timelapse videos realtime in 2D or 3D.`})]}),W.jsxs(Z,{children:[W.jsx(`h3`,{children:`Customizable settings`}),W.jsx(`p`,{children:`Switch colors, toggle channels, and apply thresholds to reveal interesting features in data.`})]})]})}),W.jsx(Q,{children:W.jsx(`h2`,{style:{margin:0},children:`Load a dataset below or your own data to get started.`})}),W.jsx(Y,{style:{paddingBottom:`400px`},children:W.jsx(at,{projects:E,onClickLoad:r})}),W.jsxs(Y,{style:{padding:`0 30px 40px 30px`,display:`block`},children:[W.jsx(o,{}),W.jsx(h,{style:{paddingTop:`20px`},children:W.jsxs($,{type:`text`,className:`ot-sdk-show-settings`,children:[`Cookie settings`,W.jsx(m,{children:`(opens popup menu)`})]})})]})]})}var U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{n(),U=t(s()),r(),_(),x(),p(),C(),i(),oe(),et(),tt(),d(),ie(),ae(),H(),W=g(),G=1060,K=v(h)`
  position: relative;
  --container-padding-x: 20px;
  padding: 40px var(--container-padding-x);
  overflow: hidden;
  margin: 0;
`,q=v(h)`
  --padding-x: 30px;
  padding: 26px var(--padding-x);
  max-width: calc(${G}px - 2 * var(--padding-x));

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
`,J=v.div`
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
`,Y=v(f)`
  max-width: ${G}px;
  width: calc(90vw - 40px);
  margin: auto;
  padding: 0 20px;
  gap: 20px;

  h2 {
    color: var(--color-text-header);
  }
`,X=v.li`
  display: grid;
  width: 100%;
  grid-template-rows: repeat(2, auto);
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  padding: 0;
  justify-content: space-evenly;
  column-gap: 20px;
  margin: 30px 0 0 0;
`,Z=v(f)`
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
`,Q=v(h)`
  background-color: var(--color-landingpage-bg-alt);
  // The lower margin on the top is required because of the 20px margin after FeatureHighlightsItem
  margin: 10px 0 30px 0;
  padding: 30px;
  & h2 {
    color: var(--color-text-header);
  }
`,$=v(c)`
  color: var(--color-text-body);
  &:focus-visible > span,
  &:hover > span {
    text-decoration: underline;
  }
`}))();export{ot as default};