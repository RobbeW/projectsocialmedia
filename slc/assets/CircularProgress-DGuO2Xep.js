import{i as e,t}from"./jsx-runtime-Cx0BB4qO.js";import{n}from"./appUrl-DBl-Snks.js";import{A as r,D as i,E as a,H as o,I as s,L as c,M as l,N as u,O as d,S as f,T as p,b as m,d as h,g,j as _,l as v,n as y,o as b,r as x,t as S,u as ee,v as C}from"./useReducedMotion-C4iNjrmM.js";var w=e=>e,T=(()=>{let e=w;return{configure(t){e=t},generate(t){return e(t)},reset(){e=w}}})(),te={active:`active`,checked:`checked`,completed:`completed`,disabled:`disabled`,error:`error`,expanded:`expanded`,focused:`focused`,focusVisible:`focusVisible`,open:`open`,readOnly:`readOnly`,required:`required`,selected:`selected`};function E(e,t,n=`Mui`){let r=te[t];return r?`${n}-${r}`:`${T.generate(e)}-${t}`}function D(e,t,n=`Mui`){let r={};return t.forEach(t=>{r[t]=E(e,t,n)}),r}function ne(e){let{variants:t,...n}=e,r={variants:t,style:l(n),isProcessed:!0};return r.style===n||t&&t.forEach(e=>{typeof e.style!=`function`&&(e.style=l(e.style))}),r}var re=p();function O(e){return e!==`ownerState`&&e!==`theme`&&e!==`sx`&&e!==`as`}function k(e,t){return t&&e&&typeof e==`object`&&e.styles&&!e.styles.startsWith(`@layer`)&&(e.styles=`@layer ${t}{${String(e.styles)}}`),e}function ie(e){return e?(t,n)=>n[e]:null}function ae(e,t,n){e.theme=d(e.theme)?n:e.theme[t]||e.theme}function A(e,t,n){let r=typeof t==`function`?t(e):t;if(Array.isArray(r))return r.flatMap(t=>A(e,t,n));if(Array.isArray(r?.variants)){let t;if(r.isProcessed)t=n?k(r.style,n):r.style;else{let{variants:e,...i}=r;t=n?k(l(i),n):i}return j(e,r.variants,[t],n)}return r?.isProcessed?n?k(l(r.style),n):r.style:n?k(l(r),n):r}function j(e,t,n=[],r=void 0){let i;variantLoop:for(let a=0;a<t.length;a+=1){let o=t[a];if(typeof o.props==`function`){if(i??={...e,...e.ownerState,ownerState:e.ownerState},!o.props(i))continue}else for(let t in o.props)if(e[t]!==o.props[t]&&e.ownerState?.[t]!==o.props[t])continue variantLoop;typeof o.style==`function`?(i??={...e,...e.ownerState,ownerState:e.ownerState},n.push(r?k(l(o.style(i)),r):o.style(i))):n.push(r?k(l(o.style),r):o.style)}return n}function M(e={}){let{themeId:t,defaultTheme:n=re,rootShouldForwardProp:i=O,slotShouldForwardProp:o=O}=e;function s(e){ae(e,t,n)}return(e,t={})=>{_(e,e=>e.filter(e=>e!==a));let{name:n,slot:c,skipVariantsResolver:l,skipSx:d,overridesResolver:f=ie(oe(c)),...p}=t,m=n&&n.startsWith(`Mui`)||c?`components`:`custom`,h=l===void 0?c&&c!==`Root`&&c!==`root`||!1:l,g=d||!1,v=O;c===`Root`||c===`root`?v=i:c?v=o:N(e)&&(v=void 0);let y=u(e,{shouldForwardProp:v,label:void 0,...p}),b=e=>{if(e.__emotion_real===e)return e;if(typeof e==`function`)return function(t){return A(t,e,t.theme.modularCssLayers?m:void 0)};if(r(e)){let t=ne(e);return function(e){return t.variants?A(e,t,e.theme.modularCssLayers?m:void 0):e.theme.modularCssLayers?k(t.style,m):t.style}}return e},x=(...t)=>{let r=[],i=t.map(b),o=[];if(r.push(s),n&&f&&o.push(function(e){let t=e.theme.components?.[n]?.styleOverrides;if(!t)return null;let r={};for(let n in t)r[n]=A(e,t[n],e.theme.modularCssLayers?`theme`:void 0);return f(e,r)}),n&&!h&&o.push(function(e){let t=e.theme?.components?.[n]?.variants;return t?j(e,t,[],e.theme.modularCssLayers?`theme`:void 0):null}),g||o.push(a),Array.isArray(i[0])){let e=i.shift(),t=Array(r.length).fill(``),n=Array(o.length).fill(``),a;a=[...t,...e,...n],a.raw=[...t,...e.raw,...n],r.unshift(a)}let c=[...r,...i,...o],l=y(...c);return e.muiName&&(l.muiName=e.muiName),l};return y.withConfig&&(x.withConfig=y.withConfig),x}}function N(e){return typeof e==`string`&&e.charCodeAt(0)>96}function oe(e){return e&&e.charAt(0).toLowerCase()+e.slice(1)}var P={theme:void 0};function se(e){let t,n;return function(r){let i=t;return(i===void 0||r.theme!==n)&&(P.theme=r.theme,i=ne(e(P)),t=i,n=r.theme),i}}function F(e,t,n=void 0){let r={};for(let i in e){let a=e[i],o=``,s=!0;for(let e=0;e<a.length;e+=1){let r=a[e];r&&(o+=(s===!0?``:` `)+t(r),s=!1,n&&n[r]&&(o+=` `+n[r]))}r[i]=o}return r}var I=e(n(),1);function L(e){let t=I.useRef(e);return m(()=>{t.current=e}),I.useRef((...e)=>(0,t.current)(...e)).current}function ce(e){return e!==`ownerState`&&e!==`theme`&&e!==`sx`&&e!==`as`}var R=e=>ce(e)&&e!==`classes`,z=M({themeId:o,defaultTheme:h,rootShouldForwardProp:R}),B=t(),V=se;function H(e){return C(e)}var U=i,le=g,W=L;function ue(e){try{return e.matches(`:focus-visible`)}catch{}return!1}function G(e){let{focusableWhenDisabled:t,disabled:n,composite:r=!1,tabIndex:i=0,isNativeButton:a}=e,o=r&&t!==!1,s=r&&t===!1;return I.useMemo(()=>{let e={onKeyDown(e){n&&t&&e.key!==`Tab`&&e.preventDefault()}};return r||(e.tabIndex=i,!a&&n&&(e.tabIndex=t?i:-1)),(a&&(t||o)||!a&&n)&&(e[`aria-disabled`]=n),a&&(!t||s)&&(e.disabled=n),e},[r,n,t,o,s,a,i])}var de={};function fe(e){let{nativeButton:t,nativeButtonProp:n,internalNativeButton:r=t,allowInferredHostMismatch:i=!1,disabled:a,type:o,hasFormAction:s=!1,tabIndex:c=0,focusableWhenDisabled:l,stopEventPropagation:u=!1,onBeforeKeyDown:d,onBeforeKeyUp:f}=e,p=I.useRef(null),m=l===!0,h=G({focusableWhenDisabled:m,disabled:a,isNativeButton:t,tabIndex:c}),g=I.useCallback(()=>{let e=p.current;return e==null?t:e.tagName===`BUTTON`||!!(e.tagName===`A`&&e.href)},[t]),_=I.useMemo(()=>{let e=m?{}:{tabIndex:a?-1:c};return t?(e.type=o===void 0&&!s?`button`:o,m||(e.disabled=a)):(e.role=`button`,!m&&a&&(e[`aria-disabled`]=a)),m?{...e,...h}:e},[a,m,h,s,t,c,o]);return{getButtonProps:I.useCallback((e=de)=>{let{onClick:t,onKeyDown:n,onKeyUp:r,...i}=e,o=e=>{if(u&&e.stopPropagation(),a){e.preventDefault();return}t?.(e)},s=e=>{if(m&&h.onKeyDown(e),!a&&(d?.(e),n?.(e),!(e.target!==e.currentTarget||g()))){if(e.key===` `){e.preventDefault();return}e.key===`Enter`&&(e.preventDefault(),e.currentTarget.click())}},c=e=>{a||(f?.(e),r?.(e),e.target===e.currentTarget&&!g()&&e.key===` `&&!e.defaultPrevented&&e.currentTarget.click())};return{..._,...i,onClick:o,onKeyDown:s,onKeyUp:c}},[_,a,m,h,g,d,f,u]),rootRef:p}}var pe=class e{static create(){return new e}static use(){let t=y(e.create).current,[n,r]=I.useState(!1);return t.shouldMount=n,t.setShouldMount=r,I.useEffect(t.mountEffect,[n]),t}constructor(){this.ref={current:null},this.mounted=null,this.didMount=!1,this.shouldMount=!1,this.setShouldMount=null}mount(){return this.mounted||(this.mounted=he(),this.shouldMount=!0,this.setShouldMount(this.shouldMount)),this.mounted}mountEffect=()=>{this.shouldMount&&!this.didMount&&this.ref.current!==null&&(this.didMount=!0,this.mounted.resolve())};start(...e){this.mount().then(()=>this.ref.current?.start(...e))}stop(...e){this.mount().then(()=>this.ref.current?.stop(...e))}pulsate(...e){this.mount().then(()=>this.ref.current?.pulsate(...e))}};function me(){return pe.use()}function he(){let e,t,n=new Promise((n,r)=>{e=n,t=r});return n.resolve=e,n.reject=t,n}var ge=[];function _e(e){I.useEffect(e,ge)}var ve=class e{static create(){return new e}currentId=null;start(e,t){this.clear(),this.currentId=setTimeout(()=>{this.currentId=null,t()},e)}clear=()=>{this.currentId!==null&&(clearTimeout(this.currentId),this.currentId=null)};disposeEffect=()=>this.clear};function K(){let e=y(ve.create).current;return _e(e.disposeEffect),e}function ye(e){let{className:t,classes:n,pulsate:r=!1,rippleX:i,rippleY:a,rippleSize:o,in:s,onExited:c,timeout:l}=e,[u,d]=I.useState(!1),p=K(),m=I.useRef(!1),h=I.useRef(c);h.current=c;let g=c!=null,_=f(t,n.ripple,n.rippleVisible,r&&n.ripplePulsate),v={width:o,height:o,top:-(o/2)+a,left:-(o/2)+i},y=f(n.child,u&&n.childLeaving,r&&n.childPulsate);return!s&&!u&&d(!0),I.useEffect(()=>{!s&&g?m.current||(m.current=!0,p.start(l,()=>{m.current=!1,h.current?.()})):(m.current=!1,p.clear())},[p,g,s,l]),(0,B.jsx)(`span`,{className:_,style:v,children:(0,B.jsx)(`span`,{className:y})})}var q=D(`MuiTouchRipple`,[`root`,`ripple`,`rippleVisible`,`ripplePulsate`,`child`,`childLeaving`,`childPulsate`]),J=550,Y={},be=[],xe=()=>{};function X(e,t){let n=new Set(t),r=new Map,i=[];for(let t of e)n.has(t)?i.length>0&&(r.set(t,i),i=[]):i.push(t);let a=[];for(let e of t){let t=r.get(e);t&&a.push(...t),a.push(e)}return a.push(...i),a}function Se({event:e,element:t,center:n}){let r=t?t.getBoundingClientRect():{width:0,height:0,left:0,top:0},i,a;if(n||e===void 0||e.clientX===0&&e.clientY===0||!e.clientX&&!e.touches)i=Math.round(r.width/2),a=Math.round(r.height/2);else{let{clientX:t,clientY:n}=e.touches&&e.touches.length>0?e.touches[0]:e;i=Math.round(t-r.left),a=Math.round(n-r.top)}let o;if(n)o=Math.sqrt((2*r.width**2+r.height**2)/3),o%2==0&&(o+=1);else{let e=Math.max(Math.abs((t?t.clientWidth:0)-i),i)*2+2,n=Math.max(Math.abs((t?t.clientHeight:0)-a),a)*2+2;o=Math.sqrt(e**2+n**2)}return{rippleX:i,rippleY:a,rippleSize:o}}var Z=c`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`,Ce=c`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`,we=c`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`;function Te(e){if(e.motion.reducedMotion===`always`)return null;let t=s`
    &.${q.rippleVisible} {
      animation-name: ${Z};
      animation-duration: ${J}ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
    }

    &.${q.ripplePulsate} {
      animation-duration: ${e.transitions.duration.shorter}ms;
    }

    & .${q.childLeaving} {
      animation-name: ${Ce};
      animation-duration: ${J}ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
    }

    & .${q.childPulsate} {
      animation-name: ${we};
      animation-duration: 2500ms;
      animation-timing-function: ${e.transitions.easing.easeInOut};
      animation-iteration-count: infinite;
      animation-delay: 200ms;
    }
  `;return e.motion.reducedMotion===`system`?s`
      @media (prefers-reduced-motion: no-preference) {
        ${t}
      }
    `:t}var Ee=z(`span`,{name:`MuiTouchRipple`,slot:`Root`})({overflow:`hidden`,pointerEvents:`none`,position:`absolute`,zIndex:0,top:0,right:0,bottom:0,left:0,borderRadius:`inherit`}),De=z(ye,{name:`MuiTouchRipple`,slot:`Ripple`})`
  opacity: 0;
  position: absolute;

  &.${q.rippleVisible} {
    opacity: 0.3;
    transform: scale(1);
  }

  /*
   * Order matters: 'child', 'childLeaving' and 'childPulsate' apply to the same
   * element with equal specificity, so the later rule wins. 'child' must come
   * before 'childLeaving' so the leaving 'opacity: 0' takes precedence. A focus
   * (pulsate) ripple keeps 'pulsateKeyframe' (no opacity animation) on exit, so
   * it relies on this static 'opacity: 0' to disappear on blur instead of
   * lingering until removal.
   */
  & .${q.child} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${q.childLeaving} {
    opacity: 0;
  }

  & .${q.childPulsate} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
  }

  ${({theme:e})=>Te(e)}
`,Oe=I.forwardRef(function(e,t){let n=H({props:e,name:`MuiTouchRipple`}),r=ee(),i=S(r.motion.reducedMotion,!1),{center:a=!1,classes:o=Y,className:s,...c}=n,[l,u]=I.useState({items:be,order:be}),d=l.items,p=I.useRef(0),m=I.useRef(null),h=I.useRef(!1);_e(()=>(h.current=!0,()=>{h.current=!1})),I.useEffect(()=>{m.current&&=(m.current(),null)},[d]);let g=I.useRef(!1),_=K(),v=I.useRef(null),y=I.useRef(null),b=W(e=>{h.current&&u(t=>{let n=t.items.filter(t=>t.key!==e);return{items:n,order:X(t.order.filter(t=>t!==e),n.filter(e=>!e.exiting).map(e=>e.key))}})}),x=W(e=>{let{pulsate:t,rippleX:n,rippleY:r,rippleSize:i,cb:a}=e,o=p.current;p.current+=1,u(e=>{let a=[...e.items,{key:o,pulsate:t,rippleX:n,rippleY:r,rippleSize:i,exiting:!1}];return{items:a,order:X(e.order,a.filter(e=>!e.exiting).map(e=>e.key))}}),m.current=a}),C=W((e=Y,t=Y,n=xe)=>{let{pulsate:r=!1,center:i=a||t.pulsate,fakeElement:o=!1}=t;if(e?.type===`mousedown`&&g.current){g.current=!1;return}e?.type===`touchstart`&&(g.current=!0);let{rippleX:s,rippleY:c,rippleSize:l}=Se({event:e,element:o?null:y.current,center:i});e?.touches?v.current===null&&(v.current=()=>{x({pulsate:r,rippleX:s,rippleY:c,rippleSize:l,cb:n})},_.start(80,()=>{v.current&&=(v.current(),null)})):x({pulsate:r,rippleX:s,rippleY:c,rippleSize:l,cb:n})}),w=W(()=>{C(Y,{pulsate:!0})}),T=W((e,t)=>{if(_.clear(),e?.type===`touchend`&&v.current){v.current(),v.current=null,_.start(0,()=>{T(e,t)});return}v.current=null,u(e=>{let t=e.items.findIndex(e=>!e.exiting);if(t===-1)return e;let n=e.items.slice();return n[t]={...n[t],exiting:!0},{items:n,order:X(e.order,n.filter(e=>!e.exiting).map(e=>e.key))}}),m.current=t});I.useImperativeHandle(t,()=>({pulsate:w,start:C,stop:T}),[w,C,T]);let te=new Map(d.map(e=>[e.key,e])),E=l.order.map(e=>te.get(e)).filter(Boolean);return(0,B.jsx)(Ee,{className:f(q.root,o.root,s),ref:y,...c,children:E.map(e=>(0,B.jsx)(De,{classes:{ripple:f(o.ripple,q.ripple),rippleVisible:f(o.rippleVisible,q.rippleVisible),ripplePulsate:f(o.ripplePulsate,q.ripplePulsate),child:f(o.child,q.child),childLeaving:f(o.childLeaving,q.childLeaving),childPulsate:f(o.childPulsate,q.childPulsate)},timeout:i.shouldReduceMotion?0:J,pulsate:e.pulsate,rippleX:e.rippleX,rippleY:e.rippleY,rippleSize:e.rippleSize,in:!e.exiting,onExited:()=>b(e.key)},e.key))})});function ke(e){return E(`MuiButtonBase`,e)}var Ae=D(`MuiButtonBase`,[`root`,`disabled`,`focusVisible`]),je=e=>{let{disabled:t,focusVisible:n,focusVisibleClassName:r,suppressFocusVisible:i,classes:a}=e,o=F({root:[`root`,t&&`disabled`,n&&!i&&`focusVisible`]},ke,a);return n&&!i&&r&&(o.root+=` ${r}`),o},Me=z(`button`,{name:`MuiButtonBase`,slot:`Root`})({display:`inline-flex`,alignItems:`center`,justifyContent:`center`,position:`relative`,boxSizing:`border-box`,WebkitTapHighlightColor:`transparent`,backgroundColor:`transparent`,outline:0,border:0,margin:0,borderRadius:0,padding:0,cursor:`pointer`,userSelect:`none`,verticalAlign:`middle`,MozAppearance:`none`,WebkitAppearance:`none`,textDecoration:`none`,color:`inherit`,"&::-moz-focus-inner":{borderStyle:`none`},[`&.${Ae.disabled}`]:{pointerEvents:`none`,cursor:`default`},"@media print":{colorAdjust:`exact`}}),Ne=I.forwardRef(function(e,t){let n=H({props:e,name:`MuiButtonBase`}),{action:r,centerRipple:i=!1,children:a,className:o,component:s=`button`,disabled:c=!1,disableRipple:l=!1,disableTouchRipple:u=!1,focusRipple:d=!1,focusVisibleClassName:p,focusableWhenDisabled:m,suppressFocusVisible:h=!1,internalNativeButton:g,LinkComponent:_=`a`,nativeButton:y,onBlur:b,onClick:x,onContextMenu:S,onDragLeave:ee,onFocus:C,onFocusVisible:w,onKeyDown:T,onKeyUp:te,onMouseDown:E,onMouseLeave:D,onMouseUp:ne,onTouchEnd:re,onTouchMove:O,onTouchStart:k,tabIndex:ie=0,TouchRippleProps:ae,touchRippleRef:A,type:j,...M}=n,N=!!(M.href||M.to),oe=!!M.formAction,P=s;P===`button`&&N&&(P=_);let se=typeof P==`string`?P===`button`:g??!1,F=y??se,L=me(),ce=v(L.ref,A),[R,z]=I.useState(!1);(c||h)&&R&&z(!1);let V=W(e=>{d&&!e.repeat&&R&&e.key===` `&&L.stop(e,()=>{L.start(e)})}),U=W(e=>{d&&e.key===` `&&R&&!e.defaultPrevented&&L.stop(e,()=>{L.pulsate(e)})}),{getButtonProps:le,rootRef:G}=fe({nativeButton:F,nativeButtonProp:y,internalNativeButton:se,allowInferredHostMismatch:N||typeof P==`string`,disabled:c,type:j,hasFormAction:oe,tabIndex:ie,onBeforeKeyDown:V,onBeforeKeyUp:U}),{onClick:de,onKeyDown:pe,onKeyUp:he,...ge}=le({onClick:x,onKeyDown:T,onKeyUp:te});I.useImperativeHandle(r,()=>({focusVisible:()=>{z(!0),G.current.focus()}}),[G]);let _e=L.shouldMount&&!l&&!c;I.useEffect(()=>{R&&d&&!l&&L.pulsate()},[l,d,R,L]);let ve=Q(L,`start`,E,u),K=Q(L,`stop`,S,u),ye=Q(L,`stop`,ee,u),q=Q(L,`stop`,ne,u),J=Q(L,`stop`,e=>{R&&e.preventDefault(),D&&D(e)},u),Y=Q(L,`start`,k,u),be=Q(L,`stop`,re,u),xe=Q(L,`stop`,O,u),X=Q(L,`stop`,e=>{ue(e.target)||z(!1),b&&b(e)},!1),Se=W(e=>{G.current||=e.currentTarget,!h&&ue(e.target)&&(z(!0),w&&w(e)),C&&C(e)}),Z={};N&&(Z.tabIndex=c?-1:ie,c&&(Z[`aria-disabled`]=c),Z.type=j);let Ce=v(t,G),we={...n,centerRipple:i,component:s,disabled:c,disableRipple:l,disableTouchRipple:u,focusRipple:d,suppressFocusVisible:h,tabIndex:ie,focusVisible:R},Te=je(we);return(0,B.jsxs)(Me,{as:P,className:f(Te.root,o),ownerState:we,onBlur:X,onClick:de,onContextMenu:K,onFocus:Se,onKeyDown:pe,onKeyUp:he,onMouseDown:ve,onMouseLeave:J,onMouseUp:q,onDragLeave:ye,onTouchEnd:be,onTouchMove:xe,onTouchStart:Y,ref:Ce,...N?Z:ge,...M,children:[a,_e?(0,B.jsx)(Oe,{ref:ce,center:i,...ae}):null]})});function Q(e,t,n,r=!1){return W(i=>(n&&n(i),r||e[t](i),!0))}function Pe(e){return typeof e.main==`string`}function Fe(e,t=[]){if(!Pe(e))return!1;for(let n of t)if(!e.hasOwnProperty(n)||typeof e[n]!=`string`)return!1;return!0}function Ie(e=[]){return([,t])=>t&&Fe(t,e)}function Le(e){return E(`MuiCircularProgress`,e)}D(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`track`,`circle`,`circleDisableShrink`]);var $=44,Re=c`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`,ze=c`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: -126px;
  }
`,Be=typeof Re==`string`?null:s`
        animation: ${Re} 1.4s linear infinite;
      `,Ve=typeof ze==`string`?null:s`
        animation: ${ze} 1.4s ease-in-out infinite;
      `,He=e=>{let{classes:t,variant:n,color:r,disableShrink:i}=e;return F({root:[`root`,n,`color${U(r)}`],svg:[`svg`],track:[`track`],circle:[`circle`,i&&`circleDisableShrink`]},Le,t)},Ue=z(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${U(n.color)}`]]}})(V(({theme:e})=>{let t=x(e,{animation:`none`});return{display:`inline-block`,variants:[{props:{variant:`determinate`},style:{...b(e,`transform`)}},{props:{variant:`indeterminate`},style:Be||{animation:`${Re} 1.4s linear infinite`}},...t?[{props:{variant:`indeterminate`},style:t}]:[],...Object.entries(e.palette).filter(Ie()).map(([t])=>({props:{color:t},style:{color:(e.vars||e).palette[t].main}}))]}})),We=z(`svg`,{name:`MuiCircularProgress`,slot:`Svg`})({display:`block`}),Ge=z(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,n.disableShrink&&t.circleDisableShrink]}})(V(({theme:e})=>{let t=x(e,{animation:`none`});return{stroke:`currentColor`,variants:[{props:{variant:`determinate`},style:{...b(e,`stroke-dashoffset`)}},{props:{variant:`indeterminate`},style:{strokeDasharray:`80px, 200px`,strokeDashoffset:0}},{props:({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink,style:Ve||{animation:`${ze} 1.4s ease-in-out infinite`}},...t?[{props:({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink,style:t}]:[]]}})),Ke=z(`circle`,{name:`MuiCircularProgress`,slot:`Track`})(V(({theme:e})=>({stroke:`currentColor`,opacity:(e.vars||e).palette.action.activatedOpacity}))),qe=I.forwardRef(function(e,t){let n=H({props:e,name:`MuiCircularProgress`}),{className:r,color:i=`primary`,disableShrink:a=!1,enableTrackSlot:o=!1,min:s,max:c,size:l=40,style:u,thickness:d=3.6,value:p=n.min??0,variant:m=`indeterminate`,...h}=n,g=s??0,_=c??100,v={...n,color:i,disableShrink:a,size:l,thickness:d,value:p,variant:m,enableTrackSlot:o},y=He(v),b={},x={},S={};if(m===`determinate`){let e=2*Math.PI*(($-d)/2),t=_-g;b.strokeDasharray=e.toFixed(3),b.strokeDashoffset=t>0?`${((_-p)/t*e).toFixed(3)}px`:`${e.toFixed(3)}px`,x.transform=`rotate(-90deg)`,S[`aria-valuenow`]=p,S[`aria-valuemin`]=g,S[`aria-valuemax`]=_}return(0,B.jsx)(Ue,{className:f(y.root,r),style:{width:l,height:l,...x,...u},ownerState:v,ref:t,role:`progressbar`,...S,...h,children:(0,B.jsxs)(We,{className:y.svg,ownerState:v,viewBox:`${$/2} ${$/2} ${$} ${$}`,children:[o?(0,B.jsx)(Ke,{className:y.track,ownerState:v,cx:$,cy:$,r:($-d)/2,fill:`none`,strokeWidth:d,"aria-hidden":`true`}):null,(0,B.jsx)(Ge,{className:y.circle,style:b,ownerState:v,cx:$,cy:$,r:($-d)/2,fill:`none`,strokeWidth:d})]})})});export{W as a,H as c,R as d,ce as f,E as g,D as h,K as i,V as l,F as m,Ie as n,le as o,L as p,Ne as r,U as s,qe as t,z as u};