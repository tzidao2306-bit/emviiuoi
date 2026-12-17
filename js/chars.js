### File `js/chars.js` (Bản đầy đủ 32 biểu cảm & toàn bộ nhân vật)
```javascript
(() => {
  window.EV = window.EV || {};
  const $ = id => document.getElementById(id);

  const BONG_SVG_INNER = `
    <defs>
      <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fffaf7"/><stop offset="68%" stop-color="#fff0e9"/><stop offset="100%" stop-color="#f9dfd4"/></linearGradient>
      <linearGradient id="bangShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e5bfb2"/><stop offset="100%" stop-color="#fff0e9" stop-opacity="0"/></linearGradient>
      <linearGradient id="scaryFaceGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#020004" stop-opacity=".97"/><stop offset="72%" stop-color="#080110" stop-opacity=".9"/><stop offset="92%" stop-color="#1a0324" stop-opacity=".62"/><stop offset="100%" stop-color="#280630" stop-opacity=".35"/></linearGradient>
      <linearGradient id="abyssMaskGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#020004" stop-opacity=".99"/><stop offset="76%" stop-color="#07000d" stop-opacity=".95"/><stop offset="100%" stop-color="#1c0222" stop-opacity=".65"/></linearGradient>
      <linearGradient id="hairMain" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0%" stop-color="#312f42"/><stop offset="46%" stop-color="#1a1826"/><stop offset="100%" stop-color="#0d0c14"/></linearGradient>
      <linearGradient id="hairBack" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#191724"/><stop offset="72%" stop-color="#13111c"/><stop offset="100%" stop-color="#27243a"/></linearGradient>
      <linearGradient id="irisBlueGray" x1="0" y1="0" x2="0" y2="1"><stop id="iStop0" offset="0%" stop-color="#121f2e"/><stop id="iStop1" offset="28%" stop-color="#2c496b"/><stop id="iStop2" offset="56%" stop-color="#5b88b8"/><stop id="iStop3" offset="82%" stop-color="#9bc9f2"/><stop id="iStop4" offset="100%" stop-color="#e9f8ff"/></linearGradient>
      <linearGradient id="irisObs" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#070104"/><stop offset="50%" stop-color="#2b0311"/><stop offset="100%" stop-color="#590620"/></linearGradient>
      <linearGradient id="scleraDepth" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#dae4f2"/><stop offset="30%" stop-color="#ffffff"/><stop offset="100%" stop-color="#ffffff"/></linearGradient>
      <radialGradient id="baseCheek" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ff96b4" stop-opacity=".28"/><stop offset="68%" stop-color="#ffb8cd" stop-opacity=".08"/><stop offset="100%" stop-color="#ffb8cd" stop-opacity="0"/></radialGradient>
      <radialGradient id="shyBlush" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ff6d98" stop-opacity=".64"/><stop offset="58%" stop-color="#ff9ebb" stop-opacity=".25"/><stop offset="100%" stop-color="#ff9ebb" stop-opacity="0"/></radialGradient>
      <radialGradient id="earSoft" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ff7ea5" stop-opacity=".55"/><stop offset="100%" stop-color="#ff7ea5" stop-opacity="0"/></radialGradient>
      <radialGradient id="redEyeGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ff1a4b" stop-opacity=".85"/><stop offset="50%" stop-color="#c9002f" stop-opacity=".35"/><stop offset="100%" stop-color="#80001c" stop-opacity="0"/></radialGradient>
      <clipPath id="clipL"><path id="eyeClipL" d="M165 113 C168 100.5,186 100.5,190 113 C188 125.5,168 126,165 113 Z"/></clipPath>
      <clipPath id="clipR"><path id="eyeClipR" d="M210 113 C214 100.5,232 100.5,235 113 C232 126,212 125.5,210 113 Z"/></clipPath>
      <clipPath id="clipFace"><path id="faceClipPath" d="M159 96 C159 66,175 54,200 54 C225 54,241 66,241 96 C241 116,238 129,229 138 C220 146,209 150,200 150 C191 150,180 146,171 138 C162 129,159 116,159 96 Z"/></clipPath>
    </defs>
    <g id="charRoot" transform="translate(0,112)">
      <ellipse cx="200" cy="582" rx="54" ry="8.5" fill="rgba(75,90,115,.16)"/>
      <g id="backHair"><g id="backHairInner"></g></g>
      <g id="bodyGroup">
        <g id="legs">
          <path d="M168 332 C164 378,167 416,173 446 C171 478,173 514,177 548 L190 548 C194 514,196 478,193 446 C196 416,197 378,196 336 Z" fill="url(#skin)" stroke="#9b7078" stroke-width="1.15" stroke-linejoin="round"/>
          <path d="M232 332 C236 378,233 416,227 446 C229 478,227 514,223 548 L210 548 C206 514,204 478,207 446 C204 416,203 378,204 336 Z" fill="url(#skin)" stroke="#9b7078" stroke-width="1.15" stroke-linejoin="round"/>
          <ellipse cx="182" cy="436" rx="6.5" ry="3.4" fill="#ffa3bf" opacity=".28"/><ellipse cx="218" cy="436" rx="6.5" ry="3.4" fill="#ffa3bf" opacity=".28"/>
          <path d="M176 546 C174 558,170 570,173 576 C177 580,188 579,191 573 C192 566,190 555,189 546 Z" fill="url(#skin)" stroke="#9b7078" stroke-width="1.15"/>
          <path d="M224 546 C226 558,230 570,227 576 C223 580,212 579,209 573 C208 566,210 555,211 546 Z" fill="url(#skin)" stroke="#9b7078" stroke-width="1.15"/>
        </g>
        <g id="stockingLayer"></g><g id="shoesLayer"></g>
        <g id="torsoSkin">
          <path d="M191.5 142 L191.5 159 C178 161,162 166,155 173 C152 191,154 214,163 233 C170 244,173 249,173 254 C165 274,158 294,160 326 L240 326 C242 294,235 274,227 254 C227 249,230 244,237 233 C246 214,248 191,245 173 C238 166,222 161,208.5 159 L208.5 142 Z" fill="url(#skin)" stroke="#9b7078" stroke-width="1.15" stroke-linejoin="round"/>
          <path d="M191.5 145 Q200 156 208.5 145 L208.5 153 Q200 160 191.5 153 Z" fill="#e6beb4" opacity=".72"/>
          <path d="M174 171 Q187 175 196 172 M226 171 Q213 175 204 172" fill="none" stroke="#dcb3aa" stroke-width="1.1" stroke-linecap="round"/>
          <ellipse id="neckBlush" cx="200" cy="157" rx="10" ry="6" fill="url(#shyBlush)" opacity="0"/>
          <g id="hickeyLayer"></g><g id="neckKissMarks"></g>
        </g>
        <g id="outfitLayer"></g>
        <g id="bathLayer" style="display:none">
          <path d="M159 194 Q200 204 241 194 L246 350 Q200 360 154 350 Z" fill="#ffffff" stroke="#b9d8ea" stroke-width="2" stroke-linejoin="round"/>
          <path d="M159 203 Q200 212 241 203" fill="none" stroke="#dceef8" stroke-width="3.5"/>
          <g fill="#ffffff" stroke="#c3e6fa" stroke-width="1.4" opacity=".94"><circle cx="164" cy="195" r="11"/><circle cx="182" cy="191" r="13"/><circle cx="200" cy="194" r="12"/><circle cx="218" cy="191" r="13"/><circle cx="236" cy="195" r="11"/></g>
        </g>
        <g id="armL">
          <path d="M158 173 C145 200,139 230,140 258 C140 272,143 285,147 297 C144 303,144 311,148 316 C152 320,157 319,159 315 C161 310,160 302,158 296 L154 250 C154 228,158 204,163 186 Z" fill="url(#skin)" stroke="#9b7078" stroke-width="1.15" stroke-linejoin="round"/>
          <g id="nailL" opacity=".88"><ellipse cx="148.5" cy="315.5" rx="1.4" ry="2" fill="#ff94b6"/><ellipse cx="154" cy="316" rx="1.4" ry="2" fill="#ff94b6"/><ellipse cx="158.5" cy="314" rx="1.3" ry="1.8" fill="#ff94b6"/></g>
          <g id="sleeveL"></g>
        </g>
        <g id="armR">
          <path d="M242 173 C255 198,261 218,257 236 C254 250,248 263,242 273 C243 279,241 287,236 290 C232 292,228 289,227 284 C227 279,230 272,233 268 C240 250,245 239,246 228 L237 186 Z" fill="url(#skin)" stroke="#9b7078" stroke-width="1.15" stroke-linejoin="round"/>
          <g id="nailR" opacity=".88"><ellipse cx="235.5" cy="288.5" rx="1.4" ry="1.9" fill="#ff94b6"/><ellipse cx="231" cy="287" rx="1.4" ry="1.9" fill="#ff94b6"/><ellipse cx="227.5" cy="283.5" rx="1.3" ry="1.8" fill="#ff94b6"/></g>
          <g id="sleeveR"></g>
        </g>
        <g id="armREat" style="display:none">
          <path d="M238 173 C248 198,255 218,252 232 C249 242,240 242,235 232 C233 224,231 202,229 186 Z" fill="url(#skin)" stroke="#9b7078" stroke-width="1.15" stroke-linejoin="round"/>
          <g id="eatForearm">
            <g id="heldFoodProp" transform="translate(205,146)"></g>
            <path d="M249 230 C240 206,230 182,222 166 C218 158,214 154,210 156 C206 159,207 166,213 174 C221 188,231 212,236 232 C239 239,247 238,249 230 Z" fill="url(#skin)" stroke="#9b7078" stroke-width="1.15" stroke-linejoin="round"/>
          </g>
        </g>
        <g id="collarLayer"></g><g id="neckAccLayer"></g><g id="bodyKissMarks"></g>
      </g>
      <g id="headGroup">
        <path d="M160 112 C152 111,152 127,159 131 C161 132,162 128,162 123 Z" fill="#fff0e9" stroke="#9b7078" stroke-width="1.15"/>
        <path d="M240 112 C248 111,248 127,241 131 C239 132,238 128,238 123 Z" fill="#fff0e9" stroke="#9b7078" stroke-width="1.15"/>
        <ellipse id="earBL" cx="157" cy="122" rx="5.5" ry="7" fill="url(#earSoft)" opacity="0"/><ellipse id="earBR" cx="243" cy="122" rx="5.5" ry="7" fill="url(#earSoft)" opacity="0"/>
        <path id="faceShape" d="M159 96 C159 66,175 54,200 54 C225 54,241 66,241 96 C241 116,238 129,229 138 C220 146,209 150,200 150 C191 150,180 146,171 138 C162 129,159 116,159 96 Z" fill="url(#skin)" stroke="#9b7078" stroke-width="1.15" stroke-linejoin="round"/>
        <path id="paleOverlay" d="M159 96 C159 66,175 54,200 54 C225 54,241 66,241 96 C241 116,238 129,229 138 C220 146,209 150,200 150 C191 150,180 146,171 138 C162 129,159 116,159 96 Z" fill="#cfd6e8" opacity="0" style="pointer-events:none"/>
        <path d="M160 93 Q200 103 240 93 L240 107 Q200 114 160 107 Z" fill="url(#bangShade)" opacity=".55"/>
        <ellipse id="mkBlushL" cx="174" cy="127.5" rx="12.5" ry="7" fill="url(#baseCheek)"/><ellipse id="mkBlushR" cx="226" cy="127.5" rx="12.5" ry="7" fill="url(#baseCheek)"/>
        <g id="mkDecorLayer"></g>
        <g id="puffMarks" opacity="0"><path d="M165 129 C163 134,167 139,172 138 M235 129 C237 134,233 139,228 138" fill="none" stroke="#e5a3b0" stroke-width="1.35" stroke-linecap="round"/><ellipse cx="171" cy="131" rx="8" ry="5.5" fill="#ff9ab6" opacity=".32"/><ellipse cx="229" cy="131" rx="8" ry="5.5" fill="#ff9ab6" opacity=".32"/></g>
        <!-- 6 MÀU MẶT NẠ THẬT -->
        <g id="faceMaskLayer" style="display:none" opacity=".9"><path id="faceMaskFill" d="M161 95 C161 68,176 57,200 57 C224 57,239 68,239 95 C239 116,235 129,227 137 C219 144,209 148,200 148 C191 148,181 144,173 137 C165 129,161 116,161 95 Z" fill="#fffafd" stroke="#ffd1e3" stroke-width="1.2"/></g>
        <g id="feverPatch" style="display:none"><rect x="181" y="75" width="38" height="14" rx="4" fill="#9de0ff" stroke="#5bb4e5" stroke-width="1.2" opacity=".92"/><path d="M188 80 L194 84 M198 79 L204 83" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".7"/></g>
        <g id="dynBlush" opacity="0" style="transition:opacity .35s"><ellipse cx="173.5" cy="127.5" rx="15" ry="8.5" fill="url(#shyBlush)"/><ellipse cx="226.5" cy="127.5" rx="15" ry="8.5" fill="url(#shyBlush)"/><g id="shyLines" stroke="#ff5c8d" stroke-width=".9" stroke-linecap="round" opacity=".55"><line x1="168" y1="129.5" x2="170.5" y2="125"/><line x1="172" y1="130" x2="174.5" y2="125.5"/><line x1="225.5" y1="130" x2="228" y2="125.5"/><line x1="229.5" y1="129.5" x2="232" y2="125"/></g></g>
        <path d="M199.4 124.2 Q200.6 126.8 200.9 127.2" fill="none" stroke="#c7978e" stroke-width="1.05" stroke-linecap="round"/>
        <ellipse cx="199.4" cy="127.2" rx="1.2" ry=".7" fill="#fffaf7" opacity=".72"/>
        <g id="eyes">
          <g id="eyesOpen">
            <path id="scleraL" d="M165 113 C168 100.5,186 100.5,190 113 C188 125.5,168 126,165 113 Z" fill="url(#scleraDepth)"/>
            <g clip-path="url(#clipL)"><g id="irisL"><ellipse id="lensL" cx="178" cy="114" rx="8.8" ry="9.6" fill="url(#irisBlueGray)" stroke="#1b2a3d" stroke-width=".75"/><g id="irisRaysL" stroke="#bce2ff" stroke-width=".65" opacity=".44"><line x1="178" y1="114.6" x2="172" y2="121"/><line x1="178" y1="114.6" x2="178" y2="122.5"/><line x1="178" y1="114.6" x2="184" y2="121"/></g><path d="M168 103 L188 103 L188 111.5 Q178 108.5 168 111.5 Z" fill="#0f1829" opacity=".35"/><ellipse id="pupilL" cx="178" cy="114.6" rx="4" ry="4.5" fill="#0e1724"/><circle id="yanRingL" cx="178" cy="114.6" r="6.2" fill="none" stroke="#ff245b" stroke-width="1.25" opacity="0"/><path id="eyeGlowL" d="M171.8 118.6 Q178 123.8 184.2 118.6" fill="none" stroke="#e4f6ff" stroke-width="2.2" stroke-linecap="round" opacity=".95"/><g id="eyeShineL"><ellipse cx="173.8" cy="109.6" rx="3.1" ry="2.7" transform="rotate(-14 173.8 109.6)" fill="#ffffff"/><circle cx="182.6" cy="110.2" r="1.25" fill="#ffffff" opacity=".92"/><circle cx="183.0" cy="118.4" r="1.6" fill="#f5fbff" opacity=".96"/></g><path id="starL" d="M178 109 L179.4 113 L183.4 114.4 L179.4 115.8 L178 119.8 L176.6 115.8 L172.6 114.4 L176.6 113 Z" fill="#fff7b8" opacity="0"/></g><g id="lidL"><path d="M160 80 L196 80 L196 102 Q178 99 160 102 Z" fill="#f7e2da"/><path d="M162 102 Q178 99 194 102" fill="none" stroke="#1e1620" stroke-width="2.2" stroke-linecap="round"/></g></g>
            <path id="upperLashL" d="M163.2 112.6 C167.8 100.2,186.2 100.2,191.2 112.5" fill="none" stroke="#1e1620" stroke-width="2.8" stroke-linecap="round"/>
            <path id="scleraR" d="M210 113 C214 100.5,232 100.5,235 113 C232 126,212 125.5,210 113 Z" fill="url(#scleraDepth)"/>
            <g clip-path="url(#clipR)"><g id="irisR"><ellipse id="lensR" cx="222" cy="114" rx="8.8" ry="9.6" fill="url(#irisBlueGray)" stroke="#1b2a3d" stroke-width=".75"/><g id="irisRaysR" stroke="#bce2ff" stroke-width=".65" opacity=".44"><line x1="222" y1="114.6" x2="216" y2="121"/><line x1="222" y1="114.6" x2="222" y2="122.5"/><line x1="222" y1="114.6" x2="228" y2="121"/></g><path d="M212 103 L232 103 L232 111.5 Q222 108.5 212 111.5 Z" fill="#0f1829" opacity=".35"/><ellipse id="pupilR" cx="222" cy="114.6" rx="4" ry="4.5" fill="#0e1724"/><circle id="yanRingR" cx="222" cy="114.6" r="6.2" fill="none" stroke="#ff245b" stroke-width="1.25" opacity="0"/><path id="eyeGlowR" d="M215.8 118.6 Q222 123.8 228.2 118.6" fill="none" stroke="#e4f6ff" stroke-width="2.2" stroke-linecap="round" opacity=".95"/><g id="eyeShineR"><ellipse cx="217.8" cy="109.6" rx="3.1" ry="2.7" transform="rotate(-14 217.8 109.6)" fill="#ffffff"/><circle cx="226.6" cy="110.2" r="1.25" fill="#ffffff" opacity=".92"/><circle cx="227.0" cy="118.4" r="1.6" fill="#f5fbff" opacity=".96"/></g><path id="starR" d="M222 109 L223.4 113 L227.4 114.4 L223.4 115.8 L222 119.8 L220.6 115.8 L216.6 114.4 L220.6 113 Z" fill="#fff7b8" opacity="0"/></g><g id="lidR"><path d="M204 80 L240 80 L240 102 Q222 99 204 102 Z" fill="#f7e2da"/><path d="M206 102 Q222 99 238 102" fill="none" stroke="#1e1620" stroke-width="2.2" stroke-linecap="round"/></g></g>
            <path id="upperLashR" d="M208.8 112.5 C213.8 100.2,232.2 100.2,236.8 112.6" fill="none" stroke="#1e1620" stroke-width="2.8" stroke-linecap="round"/>
            <g id="underEyeShadow" opacity="0" stroke="#7d5370" stroke-width="1.3" fill="none" stroke-linecap="round"><path d="M167 125.8 Q177 128.5 188 125.6"/><path d="M212 125.6 Q223 128.5 233 125.8"/></g>
          </g>
          <g id="eyesHappy" style="display:none" fill="none" stroke="#26171c" stroke-width="2.5" stroke-linecap="round"><path d="M165 115 Q178 105.5 190 115"/><path d="M210 115 Q222 105.5 235 115"/></g>
          <g id="eyesBlink" style="display:none" fill="none" stroke="#26171c" stroke-width="2.2" stroke-linecap="round"><path d="M165 114.5 Q178 119.5 190 114.5"/><path d="M210 114.5 Q222 119.5 235 114.5"/></g>
          <g id="eyesSquint" style="display:none" fill="none" stroke="#23161b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M167 108.5 Q178 113 187 115.2 Q177 117.6 167 121.2"/><path d="M233 108.5 Q222 113 213 115.2 Q223 117.6 233 121.2"/><g id="tickleTears"><path d="M164 117 C164 117,160 121.5,160 123.2 A2.3 2.3 0 1 0 164.6 123.2 C164.6 121.5,164 117,164 117 Z" fill="#9ce0ff" stroke="none"/><path d="M236 117 C236 117,240 121.5,240 123.2 A2.3 2.3 0 1 1 235.4 123.2 C235.4 121.5,236 117,236 117 Z" fill="#9ce0ff" stroke="none"/></g></g>
          <g id="tears" opacity="0"><ellipse cx="174" cy="123" rx="5.5" ry="2.3" fill="#daf3ff" opacity=".9"/><ellipse cx="226" cy="123" rx="5.5" ry="2.3" fill="#daf3ff" opacity=".9"/><path id="tearL" d="M171 125 C171 125,174 131,174 133.5 A3 3 0 1 1 168 133.5 C168 131,171 125,171 125 Z" fill="#9de0ff"/><path id="tearR" d="M229 125 C229 125,232 131,232 133.5 A3 3 0 1 1 226 133.5 C226 131,229 125,229 125 Z" fill="#9de0ff"/></g>
        </g>
        <circle cx="232.5" cy="125" r="1.25" fill="#523735"/>
        <rect id="scaryShadow" x="155" y="52" width="90" height="99" fill="url(#scaryFaceGrad)" clip-path="url(#clipFace)" opacity="0" style="transition:opacity .35s;pointer-events:none"/>
        <rect id="abyssShadow" x="155" y="52" width="90" height="99" fill="url(#abyssMaskGrad)" clip-path="url(#clipFace)" opacity="0" style="transition:opacity .35s;pointer-events:none"/>
        <g id="abyssRedEyes" opacity="0" style="pointer-events:none"><ellipse cx="177.5" cy="114.5" rx="14" ry="8" fill="url(#redEyeGlow)"/><ellipse cx="222.5" cy="114.5" rx="14" ry="8" fill="url(#redEyeGlow)"/><path d="M167 114 Q177.5 110.2 187.5 115.5 Q177.5 118.4 167 114 Z" fill="#3a000d" stroke="#ff1f53" stroke-width=".9"/><ellipse cx="177.5" cy="114.5" rx="1.6" ry="3.2" fill="#ff2a5f"/><path d="M233 114 Q222.5 110.2 212.5 115.5 Q222.5 118.4 233 114 Z" fill="#3a000d" stroke="#ff1f53" stroke-width=".9"/><ellipse cx="222.5" cy="114.5" rx="1.6" ry="3.2" fill="#ff2a5f"/></g>
        <path id="browL" d="M168 96.5 Q178 93.8 188 96.5" fill="none" stroke="#2d2630" stroke-width="1.5" stroke-linecap="round"/>
        <path id="browR" d="M212 96.5 Q222 93.8 232 96.5" fill="none" stroke="#2d2630" stroke-width="1.5" stroke-linecap="round"/>
        <g id="mouthG"><path id="mouthFill" d="" fill="#9e354f" opacity="0"/><path id="mouthTeeth" d="" fill="#ffffff" opacity="0"/><path id="lipBase" d="M194 136.2 Q197.2 134.8 200 135.8 Q202.8 134.8 206 136.2 Q200 141.6 194 136.2 Z" fill="#ff84a4" opacity=".58"/><path id="mouthLine" d="M194.5 136.2 Q200 139.8 205.5 136.2" fill="none" stroke="#964255" stroke-width="1.45" stroke-linecap="round"/><path id="poutUnder" d="M197 140.8 Q200 142.2 203 140.8" fill="none" stroke="#c98994" stroke-width="1.2" stroke-linecap="round" opacity="0"/><ellipse id="lipShine" cx="200" cy="138.8" rx="2.3" ry=".75" fill="#ffffff" opacity=".72"/></g>
        <g id="headKissMarks"></g>
        <g id="frontHair"></g>
        <g id="headAccLayer"></g>
      </g>
      <g id="eatOverlay" style="display:none">
        <path d="M238 173 C252 198,258 224,254 240 C249 250,238 248,234 236 C232 222,231 200,229 186 Z" fill="url(#skin)" stroke="#9b7078" stroke-width="1.15"/>
        <g id="eatMoveGrp" style="transition:transform .32s cubic-bezier(.22,1,.36,1)">
          <path d="M250 238 C242 214,234 196,225 182 C221 175,215 173,211 177 C208 181,210 188,216 196 C224 208,232 224,237 240 C240 247,248 246,250 238 Z" fill="url(#skin)" stroke="#9b7078" stroke-width="1.15"/>
          <g id="eatBigFood"></g>
          <ellipse cx="218" cy="186" rx="5.2" ry="4" fill="url(#skin)" stroke="#9b7078" stroke-width="1.1"/>
        </g>
      </g>
    </g>`;

  const NORMAL_FACE = "M159 96 C159 66,175 54,200 54 C225 54,241 66,241 96 C241 116,238 129,229 138 C220 146,209 150,200 150 C191 150,180 146,171 138 C162 129,159 116,159 96 Z";
  const PUFF_FACE   = "M159 96 C159 66,175 54,200 54 C225 54,241 66,241 96 C242 117,243 132,233 141 C223 149,210 151,200 151 C190 151,177 149,167 141 C157 132,158 117,159 96 Z";

  function renderBoySvg(outfit = {top:"#181720",neck:"tee",pants:"#21232e",shoe:"#f5f7fc"}, mood = 0) {
    const browL = mood === 1 ? "M166 31 Q178 27.5 190 31.5" : "M166 32 Q178 28.5 190 32.5";
    const browR = mood === 1 ? "M210 31.5 Q222 27.5 234 31" : "M210 32.5 Q222 28.5 234 32";
    const mouth = mood === 1 ? "M192 66.5 Q200 71.5 208 66.5" : "M193.5 67.5 Q200 69.5 206.5 67.5";
    const isHoodie = outfit.neck === "hoodie", isShirt = outfit.neck === "shirt", isTurtle = outfit.neck === "turtle";
    const longSlv = isHoodie || isShirt || isTurtle || outfit.neck === "blazer";
    const collarHtml = isTurtle ? `<rect x="190" y="86" width="20" height="14" rx="3" fill="${outfit.top}" stroke="#09080f" stroke-width="1.1"/>`
      : (isShirt ? `<path d="M184 94 L200 114 L216 94 M186 94 L196 112 L180 106 Z M214 94 L204 112 L220 106 Z" fill="#fff" stroke="#6d788c" stroke-width="1.1"/>`
      : (isHoodie ? `<path d="M180 94 Q200 114 220 94" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="3.2" stroke-linecap="round"/><line x1="194" y1="106" x2="194" y2="132" stroke="#fff" stroke-width="1.4"/><line x1="206" y1="106" x2="206" y2="132" stroke="#fff" stroke-width="1.4"/>`
      : `<path d="M184 95 Q200 118 216 95" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="2.2" stroke-linecap="round"/>`));
    const slvL = longSlv ? `<path d="M157 104 C146 134,144 172,150 214 L162 214 C157 178,158 144,164 118 Z" fill="${outfit.top}" stroke="#09080f" stroke-width="1.3"/>`
      : `<path d="M157 104 C148 120,144 138,144 157 L162 158 C162 142,163 128,166 118 Z" fill="${outfit.top}" stroke="#09080f" stroke-width="1.3"/>`;
    const slvR = longSlv ? `<path d="M243 104 C254 134,256 172,250 214 L238 214 C243 178,242 144,236 118 Z" fill="${outfit.top}" stroke="#09080f" stroke-width="1.3"/>`
      : `<path d="M243 104 C252 120,256 138,256 157 L238 158 C238 142,237 128,234 118 Z" fill="${outfit.top}" stroke="#09080f" stroke-width="1.3"/>`;

    return `
      <ellipse cx="200" cy="582" rx="46" ry="7.5" fill="rgba(55,65,90,.16)"/>
      <path d="M150 28 C146 -4,162 -38,200 -40 C238 -38,254 -4,250 28 L242 46 L158 46 Z" fill="#12111a" stroke="#09080f" stroke-width="1.3"/>
      <g class="bbody">
        <path d="M174 270 L199 270 L195 548 L179 548 C174 466,173 370,174 270 Z" fill="${outfit.pants}" stroke="#0c0d14" stroke-width="1.3"/>
        <path d="M201 270 L226 270 C227 370,226 466,221 548 L205 548 Z" fill="${outfit.pants}" stroke="#0c0d14" stroke-width="1.3"/>
        <path d="M178 408 Q186 412 194 408 M206 408 Q214 412 222 408" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="1.2"/>
        <path d="M178 546 L195 546 L197 577 Q185 583 172 576 Z M205 546 L222 546 L228 576 Q215 583 203 577 Z" fill="${outfit.shoe}" stroke="#2c303d" stroke-width="1.25"/>
        <path d="M191 74 L191 93 C178 95,166 98,160 103 L172 136 L228 136 L240 103 C234 98,222 95,209 93 L209 74 Z" fill="#fff3ed" stroke="#946e78" stroke-width="1.15"/>
        <path d="M191 76 Q200 88 209 76 L209 82 Q200 91 191 82 Z" fill="#ebd0c6" opacity=".82"/>
        <path d="M157 104 C164 98,175 95,185 94 Q200 116 215 94 C225 95,236 98,243 104 L235 144 C232 168,227 194,226 214 L226 270 L174 270 L174 214 C173 194,168 168,165 144 Z" fill="${outfit.top}" stroke="#09080f" stroke-width="1.35"/>
        ${collarHtml}
        <rect x="173" y="266" width="54" height="8" rx="2" fill="#111017"/><rect x="195.5" y="265.5" width="9" height="9" rx="1.5" fill="#d0d8e8"/>
        <path d="M158 106 C148 134,145 170,151 210 L166 270 C168 277,175 275,174 267 L160 208 C156 178,158 144,164 122 Z" fill="#fff3ed" stroke="#946e78" stroke-width="1.15"/>
        ${slvL}
        <path d="M242 106 C252 134,255 170,250 212 L247 262 C249 270,249 280,244 286 C240 291,234 288,233 282 C231 276,233 266,236 260 C237 230,238 188,236 122 Z" fill="#fff3ed" stroke="#946e78" stroke-width="1.15"/>
        ${slvR}
      </g>
      <g class="bhead">
        <path d="M165 40 C160.5 40,160.5 51,164.5 53 Z M235 40 C239.5 40,239.5 51,235.5 53 Z" fill="#fff3ed" stroke="#946e78" stroke-width="1.1"/>
        <path d="M165 26 C165 -2,179 -13,200 -13 C221 -13,235 -2,235 26 C235 45,231 59,221 69 C213 77,206 81,200 81 C194 81,187 77,179 69 C169 59,165 45,165 26 Z" fill="#fff3ed" stroke="#946e78" stroke-width="1.15"/>
        <path d="M200 45 L199.3 56.5 L201.4 57.2" fill="none" stroke="#c2958c" stroke-width="1.05" stroke-linecap="round"/>
        <path d="M167 40 C173 35.5,184 37.5,189.5 43.5 C183 48,173 47,167 40 Z" fill="#fff"/>
        <ellipse cx="179" cy="41.8" rx="5.5" ry="5.8" fill="#1d263b"/><circle cx="179" cy="42" r="2.6" fill="#080b12"/><circle cx="176.5" cy="39.8" r="1.5" fill="#fff"/>
        <path d="M165.5 39.5 C172 35,184 37,190 43.8" fill="none" stroke="#181520" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M210.5 43.5 C216 37.5,227 35.5,233 40 C227 47,217 48,210.5 43.5 Z" fill="#fff"/>
        <ellipse cx="221" cy="41.8" rx="5.5" ry="5.8" fill="#1d263b"/><circle cx="221" cy="42" r="2.6" fill="#080b12"/><circle cx="218.5" cy="39.8" r="1.5" fill="#fff"/>
        <path d="M210 43.8 C216 37,228 35,234.5 39.5" fill="none" stroke="#181520" stroke-width="2.4" stroke-linecap="round"/>
        <path d="${browL}" fill="none" stroke="#1e1b26" stroke-width="1.7" stroke-linecap="round"/><path d="${browR}" fill="none" stroke="#1e1b26" stroke-width="1.7" stroke-linecap="round"/>
        <path d="${mouth}" fill="none" stroke="#9e5a65" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M151 28 C144 5,153 -27,178 -38 C189 -43,196 -40,202 -42 C210 -44,220 -40,228 -34 C248 -21,255 5,249 28 C247 34,243 39,237 42 C239 30,237 20,233 14 L230 34 L225 16 L219 35 L215 13 L208 36 L203 11 L197 38 L191 13 L184 36 L179 14 L173 34 L168 16 C164 22,162 31,163 42 C157 39,153 34,151 28 Z" fill="#181722" stroke="#09080f" stroke-width="1.35" stroke-linejoin="round"/>
        <path d="M148 11 L140 7 L150 4 M252 11 L260 7 L250 4 M170 -34 L162 -41 L178 -38 M232 -32 L242 -38 L226 -36" fill="#181722" stroke="#09080f" stroke-width="1.15" stroke-linejoin="round"/>
        <path d="M166 -10 C179 -21,193 -21,202 -16 M207 -16 C217 -21,228 -19,238 -8" fill="none" stroke="#57567d" stroke-width="2.6" stroke-linecap="round" opacity=".76"/>
      </g>`;
  }

  function chibiCoupleSvg(boyTop = "#181720", walk = true) {
    return `
      <g transform="translate(154,288) scale(1.42)" id="cBoy">
        <ellipse cx="0" cy="74" rx="22" ry="4.5" fill="rgba(50,60,85,.18)"/>
        <g class="c-b-body">
          <g id="cbLegL"><path d="M-12 38 C-13 48,-12 58,-10 66 L-2 66 C-1 58,-1 48,-2 38 Z" fill="#21232e"/><path d="M-12 65 L-1 65 L0 74 Q-7 77 -15 73 Z" fill="#f5f7fc" stroke="#2c303d" stroke-width="1.2"/></g>
          <g id="cbLegR"><path d="M2 38 C1 48,1 58,2 66 L10 66 C12 58,13 48,12 38 Z" fill="#21232e"/><path d="M1 65 L12 65 L15 73 Q7 77 0 74 Z" fill="#f5f7fc" stroke="#2c303d" stroke-width="1.2"/></g>
          <rect x="-6" y="0" width="12" height="15" fill="#fff3ed" stroke="#946e78" stroke-width="1.1"/>
          <path d="M-15 8 Q0 17 15 8 L12 24 L11 40 L-11 40 L-12 24 Z" fill="${boyTop}" stroke="#09080f" stroke-width="1.45"/>
          <g id="cbArmL"><path d="M-15 8 C-21 15,-21 25,-17 34 C-15 38,-11 37,-11 31 L-12 15 Z" fill="#fff3ed" stroke="#946e78" stroke-width="1.1"/><path d="M-15 8 C-19 13,-21 18,-20 23 L-12 23 L-12 15 Z" fill="${boyTop}"/></g>
          <g id="cbArmR">${walk ? `<path d="M15 8 C24 14,29 24,30 33 C29 37,24 37,23 32 L13 15 Z" fill="#fff3ed" stroke="#946e78" stroke-width="1.1"/><path d="M15 8 C20 13,24 18,26 22 L17 23 L13 15 Z" fill="${boyTop}"/>` : `<path d="M15 8 C21 15,21 25,17 34 L12 15 Z" fill="#fff3ed" stroke="#946e78" stroke-width="1.1"/>`}</g>
        </g>
        <g class="c-b-head">
          <path d="M-34 -24 C-38 -52,-20 -72,0 -73 C20 -72,38 -52,34 -24 L29 -10 L-29 -10 Z" fill="#12111a"/>
          <path d="M-29 -26 C-29 -50,-16 -60,0 -60 C16 -60,29 -50,29 -26 C29 -6,18 7,0 7 C-18 7,-29 -6,-29 -26 Z" fill="#fff3ed" stroke="#946e78" stroke-width="1.4"/>
          <path d="M-24 -23 C-17 -28,-7 -26,-3 -19 C-8 -13,-18 -14,-24 -23 Z M3 -19 C7 -26,17 -28,24 -23 C18 -14,8 -13,3 -19 Z" fill="#fff" stroke="#181520" stroke-width="1.8"/>
          <circle cx="-13" cy="-21" r="4" fill="#1d263b"/><circle cx="-14.5" cy="-22.5" r="1.5" fill="#fff"/>
          <circle cx="13" cy="-21" r="4" fill="#1d263b"/><circle cx="11.5" cy="-22.5" r="1.5" fill="#fff"/>
          <path d="M-4 -1 Q0 2.5 4 -1" fill="none" stroke="#9e5a65" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M-34 -24 C-38 -42,-30 -64,-12 -71 C-4 -74,0 -72,4 -74 C12 -75,20 -72,26 -66 C38 -56,40 -38,34 -24 C32 -18,28 -14,26 -14 C27 -24,25 -33,21 -37 L18 -20 L14 -36 L8 -19 L3 -38 L-2 -18 L-7 -36 L-13 -19 L-17 -35 L-21 -21 C-24 -30,-27 -24,-26 -14 C-28 -14,-32 -18,-34 -24 Z" fill="#181722" stroke="#09080f" stroke-width="1.4"/>
          <path d="M-35 -34 L-42 -37 L-33 -40 M35 -34 L42 -37 L33 -40" fill="#181722" stroke="#09080f" stroke-width="1.1"/>
        </g>
      </g>
      <g transform="translate(242,296) scale(1.3)" id="cBong">
        <ellipse cx="0" cy="74" rx="22" ry="4.5" fill="rgba(75,60,85,.18)"/>
        <path d="M-33 -22 C-42 6,-44 36,-38 56 Q0 64 38 56 C44 36,42 6,33 -22 C26 -58,-26 -58,-33 -22 Z" fill="#181622" stroke="#12101a" stroke-width="1.5"/>
        <g class="c-g-body">
          <g id="cgLegL"><rect x="-11" y="38" width="8" height="28" rx="4" fill="#fff0e9" stroke="#9b7078" stroke-width="1.1"/><rect x="-11" y="47" width="8" height="19" fill="#1b1a22"/><rect x="-13" y="65" width="12" height="9" rx="4" fill="#1b1a22"/></g>
          <g id="cgLegR"><rect x="3" y="38" width="8" height="28" rx="4" fill="#fff0e9" stroke="#9b7078" stroke-width="1.1"/><rect x="3" y="47" width="8" height="19" fill="#1b1a22"/><rect x="1" y="65" width="12" height="9" rx="4" fill="#1b1a22"/></g>
          <rect x="-5" y="0" width="10" height="14" fill="#fff0e9" stroke="#9b7078" stroke-width="1"/>
          <path d="M-12 22 L12 22 L23 50 Q0 56 -23 50 Z" fill="#3a3d4d" stroke="#1b1c24" stroke-width="1.4"/>
          <path d="M-16 8 Q0 14 16 8 L13 24 L-13 24 Z" fill="#1e1d26" stroke="#0d0c12" stroke-width="1.4"/>
          <path d="M-15 8 Q-8 13 0 9 Q8 13 15 8" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/>
          <g id="cgArmL">${walk ? `<path d="M-15 9 C-23 16,-28 25,-29 33 C-28 37,-23 37,-22 32 L-13 15 Z" fill="#fff0e9" stroke="#9b7078" stroke-width="1.1"/><path d="M-15 9 C-20 14,-23 19,-24 23 L-16 24 L-13 15 Z" fill="#1e1d26"/>` : `<path d="M-15 9 C-21 17,-21 26,-17 34 L-12 15 Z" fill="#fff0e9" stroke="#9b7078" stroke-width="1.1"/>`}</g>
          <g id="cgArmR"><path d="M15 9 C21 17,21 26,17 34 C15 38,11 37,11 31 L12 15 Z" fill="#fff0e9" stroke="#9b7078" stroke-width="1.1"/><path d="M15 9 C19 14,20 19,20 23 L12 23 L12 15 Z" fill="#1e1d26"/></g>
        </g>
        <g class="c-g-head">
          <path d="M-30 -26 C-30 -52,-16 -62,0 -62 C16 -62,30 -52,30 -26 C30 -4,18 7,0 7 C-18 7,-30 -4,-30 -26 Z" fill="#fff0e9" stroke="#9b7078" stroke-width="1.45"/>
          <ellipse cx="-18" cy="-10" rx="7" ry="4" fill="#ff7ea5" opacity=".48"/><ellipse cx="18" cy="-10" rx="7" ry="4" fill="#ff7ea5" opacity=".48"/>
          <circle cx="-14" cy="-20" r="7" fill="#fff" stroke="#1e1620" stroke-width="2"/><circle cx="-14" cy="-19.5" r="4.8" fill="#4671a0"/><circle cx="-14" cy="-19.5" r="2.3" fill="#0e1724"/><circle cx="-16" cy="-22" r="1.8" fill="#fff"/>
          <circle cx="14" cy="-20" r="7" fill="#fff" stroke="#1e1620" stroke-width="2"/><circle cx="14" cy="-19.5" r="4.8" fill="#4671a0"/><circle cx="14" cy="-19.5" r="2.3" fill="#0e1724"/><circle cx="12" cy="-22" r="1.8" fill="#fff"/>
          <circle cx="22" cy="-12" r="1.15" fill="#523735"/>
          <path d="M-4 -2 Q0 3 4 -2" fill="none" stroke="#964255" stroke-width="1.45" stroke-linecap="round"/>
          <path d="M-33 -24 C-35 -54,-18 -68,0 -68 C18 -68,35 -54,33 -24 C34 -4,30 12,26 19 L19 17 C22 6,24 -10,24 -26 Q0 -30 -24 -26 C-24 -10,-22 6,-19 17 L-26 19 C-30 12,-34 -4,-33 -24 Z" fill="#1a1826" stroke="#12101a" stroke-width="1.45"/>
          <path d="M-26 -25 L-14 -24 L-12 -33 L-10 -23 L3 -23 L5 -32 L7 -23 L18 -24 L20 -32 L22 -24 L26 -26 C26 -46,-26 -46,-26 -25 Z" fill="#1a1826" stroke="#12101a" stroke-width="1.25"/>
          <path d="M-1 -67 Q-4 -80 8 -77 Q1 -73 2 -67" fill="#1a1826" stroke="#12101a" stroke-width="1.25" stroke-linecap="round"/>
          <g transform="translate(-26,-44) rotate(-20)"><path d="M0 0 L-8 -4 L-6 4 Z M0 0 L8 -4 L6 4 Z" fill="#1b1924" stroke="#f5d9e6" stroke-width=".9"/><circle r="2" fill="#fff"/></g>
          <g transform="translate(26,-44) rotate(20)"><path d="M0 0 L-8 -4 L-6 4 Z M0 0 L8 -4 L6 4 Z" fill="#1b1924" stroke="#f5d9e6" stroke-width=".9"/><circle r="2" fill="#fff"/></g>
        </g>
      </g>`;
  }

  function npcPortraitSvg(id) {
    const map = {
      khahan:`<rect width="100" height="100" rx="16" fill="#fff0eb"/><path d="M22 44 C15 62,18 88,16 100 L84 100 C82 88,85 62,78 44 C72 22,28 22,22 44 Z" fill="#4f2d20"/><path d="M32 45 C32 25,68 25,68 45 C68 64,60 76,50 76 C40 76,32 64,32 45 Z" fill="#ffefe9" stroke="#9b7078" stroke-width="1.2"/><ellipse cx="40" cy="50" rx="4" ry="3.2" fill="#422117"/><ellipse cx="60" cy="50" rx="4" ry="3.2" fill="#422117"/><path d="M46 64 Q50 67 54 64" fill="none" stroke="#d96e62" stroke-width="1.5"/><path d="M28 45 C26 24,74 24,72 45 L66 64 C68 44,64 32,50 28 C36 32,32 44,34 64 Z" fill="#6b3e2c"/>`,
      baongoc:`<rect width="100" height="100" rx="16" fill="#eefaf5"/><path d="M22 44 C18 65,20 84,26 94 L74 94 C80 84,82 65,78 44 C72 22,28 22,22 44 Z" fill="#c9934c"/><path d="M30 47 C30 27,70 27,70 47 C70 65,61 75,50 75 C39 75,30 65,30 47 Z" fill="#ffede4" stroke="#9b7078" stroke-width="1.2"/><circle cx="40" cy="52" r="4.2" fill="#28755f"/><circle cx="60" cy="52" r="4.2" fill="#28755f"/><path d="M46 64 Q50 68 54 64" fill="none" stroke="#ff7aa2" stroke-width="1.6"/><path d="M27 45 C26 23,74 23,73 45 L65 44 L50 36 L35 44 Z" fill="#f0c378"/><path d="M28 32 Q50 18 72 32" fill="none" stroke="#fff" stroke-width="3.5"/>`,
      thanhhang:`<rect width="100" height="100" rx="16" fill="#f7eef2"/><path d="M24 46 C22 68,26 84,32 88 L68 88 C74 84,78 68,76 46 C72 22,28 22,24 46 Z" fill="#3a0f1d"/><path d="M32 45 C32 24,68 24,68 45 C68 65,60 76,50 76 C40 76,32 65,32 45 Z" fill="#fff0eb" stroke="#9b7078" stroke-width="1.2"/><ellipse cx="40" cy="50" rx="4" ry="3" fill="#a86820"/><ellipse cx="60" cy="50" rx="4" ry="3" fill="#a86820"/><path d="M46 65 Q50 68 54 64" fill="none" stroke="#a8324e" stroke-width="1.5"/><path d="M26 46 C25 22,75 22,74 46 L68 78 L65 44 Q50 32 35 44 L34 78 Z" fill="#5e1b30"/>`,
      yennhi:`<rect width="100" height="100" rx="16" fill="#23192b"/><path d="M22 44 C17 65,18 86,20 98 L80 98 C82 86,83 65,78 44 C72 22,28 22,22 44 Z" fill="#14131c"/><path d="M30 47 C30 27,70 27,70 47 C70 65,61 75,50 75 C39 75,30 65,30 47 Z" fill="#fcf2f5" stroke="#9b7078" stroke-width="1.2"/><circle cx="40" cy="52" r="4.2" fill="#2b7385"/><circle cx="60" cy="52" r="4.2" fill="#2b7385"/><path d="M35 51 L31 48 M65 51 L69 48" stroke="#0d0c12" stroke-width="1.5"/><path d="M46 64 Q50 67 54 64" fill="none" stroke="#c24c6d" stroke-width="1.5"/><path d="M27 46 C26 23,74 23,73 46 L65 46 L60 35 L54 46 L50 34 L45 46 L39 35 L34 46 Z" fill="#1a1826"/>`
    };
    return `<svg viewBox="0 0 100 100" width="38" height="38">${map[id]||map.khahan}</svg>`;
  }

  const RT = {
    mode:"view", expr:"normal", tempExpr:null, tempTimer:0, earFlare:0, autoTilt:0, autoTiltT:7,
    lipCol:"#ff84a4", lipOp:.58, camera:"face", lid:0, tLid:0, gazeX:0, tGazeX:0,
    hA:0, hVA:0, hX:0, hVX:0, hY:0, hVY:0, tremble:0, blinkN:2.4, blinkP:0,
    holding:false, holdStart:0, holdPt:null, holdAcc:0, holdDone:false, rubDist:0, lastRub:null, combo:0, lastTap:0,
    eating:false, dryProg:0, bathProg:0, bathSub:"rub", bathTemp:"warm", brushProg:0, washProg:0, shampProg:0,
    intimateHeat:0, spontChatPending:null, spontTimer:24, yanWhisperTimer:32, lastTouchAt:performance.now(), walkingCouple:false
  };

  const Char = {
    init() {
      const svg = $("bongSvg");
      if (svg && !svg.children.length) svg.innerHTML = BONG_SVG_INNER;
      this.setCamera("face");
    },
    updateMouth(e) {
      const lb=$("lipBase"),mf=$("mouthFill"),mt=$("mouthTeeth"),ml=$("mouthLine"),ls=$("lipShine"),pu=$("poutUnder");
      if(!lb)return;
      const sc=["jealous","yandere","yan_wide","yan_abyss","yan_hollow","furious","blank","cold","disgust"].includes(e);
      lb.setAttribute("fill",RT.lipCol);lb.setAttribute("opacity",sc?RT.lipOp*.42:RT.lipOp);
      mf.setAttribute("opacity","0");mt.setAttribute("opacity","0");pu.setAttribute("opacity","0");
      ls.setAttribute("opacity",sc?".2":".72");ls.setAttribute("cy","138.8");

      if(["happy","tickle","smile_closed","starry"].includes(e)){
        mf.setAttribute("d","M191.8 135.4 Q200 133.8 208.2 135.4 Q205.8 144 200 144 Q194.2 144 191.8 135.4 Z");mf.setAttribute("opacity",".96");
        mt.setAttribute("d","M192.8 135.6 Q200 134.4 207.2 135.6 L206.4 137.5 Q200 137.9 193.6 137.5 Z");mt.setAttribute("opacity",".94");
        lb.setAttribute("opacity",".35");ml.setAttribute("d","M191.8 135.4 Q200 144 208.2 135.4");ls.setAttribute("cy","141.6");
      } else if(e==="openHappy"||e==="smile_soft"){
        lb.setAttribute("d","M193 135.8 Q200 134.4 207 135.8 Q200 142.8 193 135.8 Z");
        ml.setAttribute("d","M193.5 136 Q200 141.5 206.5 136");
      } else if(e==="lightKiss"||e==="chewOpen"||e==="surprised"||e==="yan_wide"||e==="yan_hollow"){
        mf.setAttribute("d","M195.8 137.2 A4.2 3.5 0 1 0 204.2 137.2 A4.2 3.5 0 1 0 195.8 137.2 Z");mf.setAttribute("opacity",".84");
        ml.setAttribute("d","M195.8 137.2 A4.2 3.5 0 1 0 204.2 137.2 A4.2 3.5 0 1 0 195.8 137.2 Z");ls.setAttribute("cy","139.8");
      } else if(e==="yandere"||e==="yan_abyss"||e==="yan_mania"){
        if(e==="yan_mania"||e==="yan_abyss"){
          mf.setAttribute("d","M190.8 136 Q200 135.2 209.2 136 Q206.8 144.6 200 144.4 Q193.2 144.6 190.8 136 Z");mf.setAttribute("opacity",".98");
          mt.setAttribute("d","M192 136.2 Q200 135.6 208 136.2 L207 138.8 Q200 139.4 193 138.8 Z");mt.setAttribute("opacity",".92");
        }
        lb.setAttribute("d","M191 136 Q200 135 209 136 Q200 144.2 191 136 Z");
        ml.setAttribute("d","M191 136.2 Q200 143.8 209 136.2");ls.setAttribute("cy","140.4");
      } else if(e==="cry"||e==="cry_sob"||e==="teary"||e==="angry"||e==="furious"||e==="disgust"){
        if(e==="cry_sob"){mf.setAttribute("d","M193 136 Q200 134.5 207 136 Q206 143.5 200 143 Q194 143.5 193 136 Z");mf.setAttribute("opacity",".94");}
        lb.setAttribute("d","M194.5 138 Q200 135.2 205.5 138 Q200 141 194.5 138 Z");
        ml.setAttribute("d","M194.8 138.4 Q200 135.6 205.2 138.4");
      } else if(e==="puff"||e==="chewPuff"||e==="angry_puff"){
        lb.setAttribute("d","M196.4 137.4 Q200 135.2 203.6 137.4 Q200 140.2 196.4 137.4 Z");
        ml.setAttribute("d","M197 137.4 Q198.5 136 200 137.4 Q201.5 136 203 137.4");
      } else if(e==="poutLip"){
        lb.setAttribute("d","M195.4 137.2 Q200 134.6 204.6 137.2 Q200 140.4 195.4 137.2 Z");
        ml.setAttribute("d","M195.8 137.4 Q200 135.2 204.2 137.4");pu.setAttribute("opacity",".9");
      } else if(e==="jealous"||e==="blank"||e==="cold"||e==="hurt_numb"){
        lb.setAttribute("d","M194 138.2 Q200 136.6 206 138.2 Q200 140.2 194 138.2 Z");
        ml.setAttribute("d","M194.2 138.3 Q200 137.8 205.8 138.3");
      } else {
        lb.setAttribute("d","M194 136.2 Q197.2 134.8 200 135.8 Q202.8 134.8 206 136.2 Q200 141.6 194 136.2 Z");
        ml.setAttribute("d","M194.5 136.2 Q200 139.8 205.5 136.2");
      }
    },
    applyBlush() {
      if (!$("dynBlush")) return;
      const e = RT.tempTimer > 0 ? RT.tempExpr : RT.expr;
      const base = (e === "blush" || e === "squint" || e === "tickle") ? .75 : (e === "lightKiss" ? .55 : (e === "yandere" ? .38 : (EV.State.G.sick ? .48 : (e === "poutLip" || e === "puff" || e === "cry" ? .32 : 0))));
      const b = Math.max(base, (EV.State.G.blush / 100) * .85);
      $("dynBlush").setAttribute("opacity", b.toFixed(2));
      $("shyLines").setAttribute("opacity", b > .48 ? ".56" : "0");
      $("earBL").setAttribute("opacity", Math.min(1, b * .7 + RT.earFlare * .75).toFixed(2));
      $("earBR").setAttribute("opacity", Math.min(1, b * .7 + RT.earFlare * .75).toFixed(2));
      $("neckBlush").setAttribute("opacity", (b * .45).toFixed(2));
      $("blushAura").style.opacity = (b * .85).toFixed(2);
    },
    setYandereOverlay(on) {
      const ov = $("yandereOverlay"); if (!ov) return;
      if (on && !ov.children.length) {
        const lines = ["Yêu anh yêu anh yêu anh","Của em của em của em của em","Thuộc về mỗi em","Muốn chiếm hữu anh cho em","Chỉ được nhìn mỗi em","EM YÊU ANH EM YÊU ANH"];
        ov.innerHTML = lines.map((t,i)=>`<div class="yan-txt" style="top:${10+i*15}%;font-size:${1.05+(i%2)*.26}rem;animation-delay:${-i*1.1}s">${t}</div>`).join("")
          + `<div class="yan-v" style="left:2%;font-size:1rem;animation-delay:0s">Yêu anh yêu anh yêu anh</div><div class="yan-v" style="right:2%;font-size:1.05rem;animation-delay:-1.7s">EM YÊU ANH EM YÊU ANH</div>`;
      }
      ov.classList.toggle("active", !!on);
    },
    flashRed() { const fl = $("flashOverlay"); if (fl) { fl.style.opacity = ".38"; setTimeout(() => fl.style.opacity = "0", 140); } },
    renderExpr(e, sfx = false) {
      const stg = $("stage"); if (!stg || !$("scaryShadow")) return;
      const sc = ["jealous","yandere","yan_wide","yan_abyss","yan_mania","yan_hollow","furious","blank","hurt_numb","disgust"].includes(e);
      const yan = ["yandere","yan_wide","yan_abyss","yan_mania","yan_hollow"].includes(e);
      const abyss = e === "yan_abyss" || e === "yan_hollow";
      stg.classList.toggle("mood-dark", sc && !yan);
      stg.classList.toggle("mood-yandere", yan);
      this.setYandereOverlay(yan);
      if ($("vignetteOverlay")) $("vignetteOverlay").style.opacity = yan ? "0.92" : (sc ? "0.45" : "0");

      if (sfx) {
        if (yan) { EV.Audio.yandereSting(); EV.Audio.startHeartbeat(); setTimeout(() => EV.Audio.voice("yanLaugh"), 320); stg.classList.remove("shake"); void stg.offsetWidth; stg.classList.add("shake"); this.flashRed(); }
        else { EV.Audio.stopHeartbeat(); if (e === "jealous" || e === "furious") { EV.Audio.horrorBoom(); stg.classList.remove("shake"); void stg.offsetWidth; stg.classList.add("shake"); } else if (e === "cry" || e === "cry_sob") EV.Audio.voice("sniff"); else if (e === "sleepy") EV.Audio.voice("yawn"); }
      } else if (!yan) EV.Audio.stopHeartbeat();

      $("paleOverlay").setAttribute("opacity", e === "yan_hollow" ? ".55" : "0");
      $("scaryShadow").setAttribute("opacity", sc ? "1" : (e === "cold" ? ".46" : "0"));
      $("abyssShadow").setAttribute("opacity", abyss ? "1" : "0");
      $("abyssRedEyes").setAttribute("opacity", e === "yan_abyss" ? "1" : "0");
      $("underEyeShadow").setAttribute("opacity", ["yan_wide","yan_mania","yan_hollow","hurt_numb"].includes(e) ? "1" : "0");
      $("lensL").setAttribute("fill", yan ? "url(#irisObs)" : "url(#irisBlueGray)");
      $("lensR").setAttribute("fill", yan ? "url(#irisObs)" : "url(#irisBlueGray)");
      $("eyeShineL").setAttribute("opacity", sc ? "0" : (e === "cold" ? ".35" : "1"));
      $("eyeShineR").setAttribute("opacity", sc ? "0" : (e === "cold" ? ".35" : "1"));
      $("starL").setAttribute("opacity", e === "starry" ? ".95" : "0");
      $("starR").setAttribute("opacity", e === "starry" ? ".95" : "0");
      $("irisRaysL").setAttribute("opacity", sc ? "0" : ".44"); $("irisRaysR").setAttribute("opacity", sc ? "0" : ".44");
      $("eyeGlowL").setAttribute("opacity", sc ? ".08" : ".95"); $("eyeGlowR").setAttribute("opacity", sc ? ".08" : ".95");
      $("yanRingL").setAttribute("opacity", (yan && !abyss) ? "1" : "0");
      $("yanRingR").setAttribute("opacity", (yan && !abyss) ? "1" : "0");
      const pr = e === "yan_wide" ? "1.5" : (["jealous","yandere","yan_mania","furious","surprised"].includes(e) ? "2.0" : (e === "starry" ? "4.5" : "4.0"));
      $("pupilL").setAttribute("rx", pr); $("pupilL").setAttribute("ry", (parseFloat(pr) * 1.1).toFixed(1));
      $("pupilR").setAttribute("rx", pr); $("pupilR").setAttribute("ry", (parseFloat(pr) * 1.1).toFixed(1));

      const isWide = e === "yan_wide" || e === "surprised";
      const nL="M165 113 C168 100.5,186 100.5,190 113 C188 125.5,168 126,165 113 Z", wL="M164 113 C166 96.5,188 96.5,191 113 C189 128,166 128,164 113 Z";
      const nR="M210 113 C214 100.5,232 100.5,235 113 C232 126,212 125.5,210 113 Z", wR="M209 113 C212 96.5,234 96.5,236 113 C234 128,211 128,209 113 Z";
      $("scleraL").setAttribute("d", isWide ? wL : nL); $("eyeClipL").setAttribute("d", isWide ? wL : nL);
      $("scleraR").setAttribute("d", isWide ? wR : nR); $("eyeClipR").setAttribute("d", isWide ? wR : nR);

      const pf = ["puff","chewPuff","angry_puff"].includes(e);
      $("faceShape").setAttribute("d", pf ? PUFF_FACE : NORMAL_FACE);
      $("faceClipPath").setAttribute("d", pf ? PUFF_FACE : NORMAL_FACE);
      $("puffMarks").setAttribute("opacity", pf ? "1" : "0");
      $("tears").setAttribute("opacity", ["cry","cry_sob","teary","yan_mania"].includes(e) ? "1" : "0");
      if ($("tickleTears")) $("tickleTears").style.display = (e === "tickle" || e === "cry_sob") ? "block" : "none";

      RT.tGazeX = 0; RT.tLid = 0;
      if (["normal","openHappy","happy","smile_soft","starry"].includes(e)){$("browL").setAttribute("d","M168 96.5 Q178 93.8 188 96.5");$("browR").setAttribute("d","M212 96.5 Q222 93.8 232 96.5");}
      else if (e === "lightKiss"){RT.tLid=.52;$("browL").setAttribute("d","M168 99 Q178 96 188 97.4");$("browR").setAttribute("d","M212 97.4 Q222 96 232 99");}
      else if (["squint","tickle"].includes(e)){$("browL").setAttribute("d","M168 100 Q178 95.5 188 97.5");$("browR").setAttribute("d","M212 97.5 Q222 95.5 232 100");}
      else if (e === "blush"){RT.tGazeX=2.4;RT.tLid=.14;$("browL").setAttribute("d","M168 99.5 Q178 96.2 188 97.8");$("browR").setAttribute("d","M212 97.8 Q222 96.2 232 99.5");}
      else if (e === "poutLip"){RT.tGazeX=-1.8;RT.tLid=.16;$("browL").setAttribute("d","M168 96.5 Q178 97.5 188 99.2");$("browR").setAttribute("d","M212 99.2 Q222 97.5 232 96.5");}
      else if (e === "puff"){RT.tGazeX=2.6;RT.tLid=.14;$("browL").setAttribute("d","M168 95.5 Q178 98 188 100");$("browR").setAttribute("d","M212 100 Q222 98 232 95.5");}
      else if (e === "pout"){RT.tGazeX=3.6;RT.tLid=.2;$("browL").setAttribute("d","M168 95.5 Q178 98 188 100");$("browR").setAttribute("d","M212 100 Q222 98 232 95.5");}
      else if (["angry","furious","angry_puff"].includes(e)){RT.tGazeX=e==="angry_puff"?2.6:0;RT.tLid=.25;$("browL").setAttribute("d","M168 94.2 Q179 98.5 189 102");$("browR").setAttribute("d","M211 102 Q221 98.5 232 94.2");}
      else if (e === "jealous"){RT.tLid=-.05;$("browL").setAttribute("d","M168 95 Q179 98.5 189 101.5");$("browR").setAttribute("d","M211 101.5 Q221 98.5 232 95");}
      else if (yan){RT.tLid=e==="yan_wide"?-0.2:-0.05;$("browL").setAttribute("d","M168 98 Q178 94 188 96");$("browR").setAttribute("d","M212 96 Q222 94 232 98");}
      else if (["cry","cry_sob","teary","hurt_numb"].includes(e)){RT.tLid=.18;$("browL").setAttribute("d","M168 100.5 Q178 96.8 188 94.4");$("browR").setAttribute("d","M212 94.4 Q222 96.8 232 100.5");}
      else if (e === "sleepy"){RT.tLid=.58;$("browL").setAttribute("d","M168 99 Q178 97 188 98");$("browR").setAttribute("d","M212 98 Q222 97 232 99");}
      else if (e === "cold" || e === "disgust"){RT.tLid=.42;RT.tGazeX=-2.6;$("browL").setAttribute("d","M168 96 Q178 97 188 98.5");$("browR").setAttribute("d","M212 98.5 Q222 97 232 96");}
      else {RT.tLid=.28;$("browL").setAttribute("d","M168 97.5 Q178 97.5 188 97.5");$("browR").setAttribute("d","M212 97.5 Q222 97.5 232 97.5");}
      this.updateMouth(e); this.applyBlush();
    },
    setExpr(e, sfx = false) { RT.expr = e; RT.tempTimer = 0; this.renderExpr(e, sfx); },
    setTempExpr(e, sec = 1, sfx = false) { RT.tempExpr = e; RT.tempTimer = sec; this.renderExpr(e, sfx); },
    setCamera(c) {
      RT.camera = c;
      if ($("charWrap")) $("charWrap").className = "char-wrap cam-" + c;
      document.querySelectorAll(".cam-btn").forEach(b => b.classList.toggle("active", b.dataset.cam === c));
      const pb = $("petStageBox"); if (pb) pb.classList.toggle("hide-zoom", c !== "full");
    },
    nudge(dx = 0, dy = 0, da = 0, tr = 0) { RT.hVX += dx; RT.hVY += dy; RT.hVA += da; RT.tremble = Math.max(RT.tremble, tr); },
    setBathing(on) {
      if ($("bathLayer")) $("bathLayer").style.display = on ? "block" : "none";
      ["outfitLayer","sleeveL","sleeveR","collarLayer","shoesLayer","stockingLayer"].forEach(id => { if ($(id)) $(id).style.display = on ? "none" : "block"; });
    },
    hitTest(cx, cy) {
      const fEl = $("faceShape"), tEl = $("torsoSkin");
      if (!fEl || !tEl) return {z:"air",lb:"không khí",g:null,pt:{x:0,y:0},s:0};
      const fr = fEl.getBoundingClientRect(), tr = tEl.getBoundingClientRect();
      if (fr.width < 5 || tr.width < 5) return {z:"air",lb:"không khí",g:null,pt:{x:0,y:0},s:0};
      const px = 159 + ((cx - fr.left) / fr.width) * 82, py = 54 + ((cy - fr.top) / fr.height) * 96;
      const bx = 158 + ((cx - tr.left) / tr.width) * 84, by = 142 + ((cy - tr.top) / tr.height) * 184;
      const ps = px < 200 ? -1 : 1, bs = bx < 200 ? -1 : 1;
      if (px >= 146 && px <= 254 && py >= 34 && py <= 151) {
        const pt = {x:px,y:py};
        if (px >= 186 && px <= 214 && py >= 129 && py <= 146) return {z:"lips",lb:"môi",g:"head",pt,s:0};
        if (px >= 192 && px <= 208 && py >= 120 && py < 129) return {z:"nose",lb:"mũi",g:"head",pt,s:0};
        if (px >= 161 && px <= 239 && py >= 101 && py <= 122) return {z:"eye",lb:"mắt",g:"head",pt,s:ps};
        if (px >= 162 && px <= 238 && py >= 90 && py < 101) return {z:"brow",lb:"lông mày",g:"head",pt,s:ps};
        if (((px >= 146 && px < 162) || (px > 238 && px <= 254)) && py >= 106 && py <= 136) return {z:"ear",lb:"tai",g:"head",pt,s:ps};
        if (px >= 156 && px <= 244 && py >= 70 && py < 90) return {z:"bangs",lb:"mái tóc",g:"head",pt,s:ps};
        if (py >= 34 && py < 70) return {z:"crown",lb:"tóc",g:"head",pt,s:ps};
        if (px >= 182 && px <= 218 && py > 144 && py <= 151) return {z:"chin",lb:"cằm",g:"head",pt,s:0};
        return {z:"cheek",lb:"má",g:"head",pt,s:ps};
      }
      const bpt = {x:bx,y:by};
      if (bx >= 182 && bx <= 218 && by >= 144 && by <= 169) return {z:"neck",lb:"cổ",g:"neck",pt:bpt,s:bs};
      if (bx >= 152 && bx <= 248 && by >= 166 && by <= 189) return {z:"shoulder",lb:"vai",g:"body",pt:bpt,s:bs};
      if (((bx >= 134 && bx <= 170) || (bx >= 230 && bx <= 266)) && by >= 280 && by <= 332) return {z:"hand",lb:"bàn tay",g:"body",pt:bpt,s:bs};
      if (((bx >= 134 && bx <= 164) || (bx >= 236 && bx <= 266)) && by >= 188 && by < 280) return {z:"arm",lb:"cánh tay",g:"body",pt:bpt,s:bs};
      if (bx >= 158 && bx <= 242 && by >= 188 && by <= 239) return {z:"chest",lb:"ngực",g:"body",pt:bpt,s:bs};
      if (bx >= 162 && bx <= 238 && by > 239 && by <= 276) return {z:"waist",lb:"eo",g:"body",pt:bpt,s:bs};
      if (bx >= 146 && bx <= 254 && by > 276 && by <= 428) return {z:"thigh",lb:"đùi",g:"body",pt:bpt,s:bs};
      if (bx >= 158 && bx <= 242 && by > 428 && by <= 586) return {z:"leg",lb:"chân",g:"body",pt:bpt,s:bs};
      return {z:"air",lb:"không khí",g:null,pt:{x:px,y:py},s:ps};
    },
    stampKiss(hit) {
      if (!hit || !hit.g || !hit.pt) return;
      const g = hit.g === "head" ? $("headKissMarks") : (hit.g === "neck" ? $("neckKissMarks") : $("bodyKissMarks"));
      if (!g) return;
      const el = document.createElementNS("http://www.w3.org/2000/svg", "g");
      el.setAttribute("transform", `translate(${hit.pt.x.toFixed(1)},${hit.pt.y.toFixed(1)}) rotate(${(Math.random()*28-14).toFixed(1)}) scale(.6)`);
      el.style.opacity = ".82"; el.style.transition = "opacity 1.6s";
      el.innerHTML = `<path d="M-8 -1 Q-4 -6 0 -2 Q4 -6 8 -1 Q3 1 0 0 Q-3 1 -8 -1 Z" fill="#ff3366"/><path d="M-7 1 Q0 7 7 1 Q2 2 0 2 Q-2 2 -7 1 Z" fill="#e61e52"/>`;
      g.appendChild(el); while (g.children.length > 7) g.firstChild.remove();
      setTimeout(() => el.style.opacity = "0", 6500); setTimeout(() => el.remove(), 8200);
    },
    renderHickeys() {
      const g = $("hickeyLayer"), G = EV.State.G; if (!g) return;
      if (G.concealed || !G.hickeys.length) { g.innerHTML = ""; return; }
      g.innerHTML = G.hickeys.map(h => `<ellipse cx="${h.x}" cy="${h.y}" rx="4.2" ry="2.6" transform="rotate(${h.r} ${h.x} ${h.y})" fill="#d92b5a" opacity="${(.32 + h.life * .08).toFixed(2)}"/>`).join("");
    },
    showCoupleWalk(on, boyTop = "#181720") {
      RT.walkingCouple = !!on;
      const box = $("coupleWalkBox"); if (!box) return;
      box.classList.toggle("show", !!on);
      if ($("charWrap")) $("charWrap").style.opacity = on ? "0.18" : "1";
      if (on) {
        $("coupleWalkSvg").innerHTML = `<rect x="0" y="348" width="400" height="48" fill="rgba(40,35,55,.28)"/><g id="cwRoad" stroke="rgba(255,255,255,.35)" stroke-width="2"><line x1="0" y1="370" x2="400" y2="370" stroke-dasharray="28 22"/></g>${chibiCoupleSvg(boyTop, true)}`;
      }
    }
  };

  EV.Chars = { RT, Char, renderBoySvg, chibiCoupleSvg, npcPortraitSvg };
})();

File js/data-world.js (136 món tách Bánh & Kem · 30 đồ Nam · Đồ Nữ · 6 Mặt nạ · 15 Địa điểm hoạt họa · 20 Thú cưng)

(() => {
  window.EV = window.EV || {};

  // ICON ĐỒ ĂN ĐÃ TÁCH RÕ BÁNH NGỌT (cake/macaron) VS KEM (ice/bingsu)
  function svgFoodArt(kind, c1, c2) {
    const s = {
      boba:`<rect x="13" y="13" width="16" height="22" rx="3" fill="${c1}" stroke="#593a42" stroke-width="1.3"/><rect x="11" y="11" width="20" height="4" rx="2" fill="${c2}" stroke="#593a42" stroke-width="1.2"/><line x1="21" y1="4" x2="21" y2="12" stroke="#593a42" stroke-width="2.4" stroke-linecap="round"/><circle cx="17" cy="31" r="1.8" fill="#2e1b18"/><circle cx="21" cy="32" r="1.8" fill="#2e1b18"/><circle cx="25" cy="31" r="1.8" fill="#2e1b18"/>`,
      milk:`<path d="M14 14 L17 8 L25 8 L28 14 L28 35 L14 35 Z" fill="${c1}" stroke="#593a42" stroke-width="1.3"/><rect x="14" y="18" width="14" height="9" fill="${c2}" opacity=".85"/><circle cx="21" cy="22.5" r="2.6" fill="#fff"/>`,
      juice:`<path d="M13 13 L29 13 L26 35 L16 35 Z" fill="${c1}" stroke="#593a42" stroke-width="1.3"/><circle cx="27" cy="12" r="5" fill="${c2}" stroke="#593a42" stroke-width="1"/><line x1="19" y1="6" x2="21" y2="14" stroke="#ff5c8d" stroke-width="2" stroke-linecap="round"/>`,
      cake:`<path d="M8 29 L34 29 L34 19 L14 14 L8 19 Z" fill="${c1}" stroke="#593a42" stroke-width="1.3" stroke-linejoin="round"/><path d="M8 23 L34 23" stroke="${c2}" stroke-width="2.8"/><circle cx="21" cy="12" r="3.4" fill="#ff3b6b" stroke="#593a42" stroke-width="1"/><ellipse cx="21" cy="32" rx="15" ry="3" fill="#e6edf5"/>`,
      macaron:`<rect x="9" y="14" width="24" height="7" rx="3.5" fill="${c1}" stroke="#593a42" stroke-width="1.2"/><rect x="10" y="21" width="22" height="4" rx="1.5" fill="#fff"/><rect x="9" y="25" width="24" height="7" rx="3.5" fill="${c2}" stroke="#593a42" stroke-width="1.2"/>`,
      ice:`<path d="M15 21 L27 21 L21 36 Z" fill="#e6b87d" stroke="#6e4b2a" stroke-width="1.2"/><circle cx="21" cy="17" r="7" fill="${c1}" stroke="#593a42" stroke-width="1.2"/><circle cx="21" cy="10" r="4.5" fill="${c2}" stroke="#593a42" stroke-width="1.1"/>`,
      bingsu:`<path d="M9 24 C9 33,33 33,33 24 Z" fill="#fff" stroke="#593a42" stroke-width="1.2"/><path d="M11 24 Q21 8 31 24 Z" fill="${c1}" stroke="#593a42" stroke-width="1.2"/><circle cx="21" cy="12" r="3.5" fill="${c2}"/>`,
      bowl:`<path d="M8 20 C8 31,14 35,21 35 C28 35,34 31,34 20 Z" fill="${c2}" stroke="#4a333b" stroke-width="1.3"/><ellipse cx="21" cy="20" rx="13" ry="4.2" fill="${c1}" stroke="#4a333b" stroke-width="1.2"/><circle cx="17" cy="19.5" r="2.2" fill="#fff5d6"/><circle cx="25" cy="20" r="2" fill="#ff6b6b"/><line x1="25" y1="8" x2="34" y2="14" stroke="#593a42" stroke-width="1.5"/>`,
      sushi:`<rect x="9" y="18" width="24" height="12" rx="5" fill="#fff" stroke="#4a333b" stroke-width="1.3"/><path d="M9 21 Q21 12 33 21 Q21 25 9 21 Z" fill="${c1}" stroke="#4a333b" stroke-width="1.2"/><rect x="18" y="15" width="6" height="15" fill="${c2}"/>`,
      fast:`<path d="M9 22 C9 13,33 13,33 22 Z" fill="${c1}" stroke="#593a42" stroke-width="1.3"/><rect x="8" y="22" width="26" height="4" rx="2" fill="${c2}"/><rect x="10" y="26" width="22" height="5" rx="2" fill="${c1}" stroke="#593a42" stroke-width="1.2"/>`,
      snack:`<rect x="11" y="10" width="20" height="24" rx="4" fill="${c1}" stroke="#593a42" stroke-width="1.3"/><circle cx="21" cy="22" r="5.5" fill="${c2}"/><path d="M11 14 L31 14 M11 30 L31 30" stroke="rgba(255,255,255,.55)" stroke-width="1.5"/>`
    };
    return `<svg viewBox="0 0 42 42" width="38" height="38">${s[kind]||s.cake}</svg>`;
  }

  function svgWearArt(cat, c1, c2) {
    const m = {
      set:`<path d="M14 9 Q21 13 28 9 L26 20 L33 35 Q21 38 9 35 L16 20 Z" fill="${c1}" stroke="#3c2f38" stroke-width="1.3"/><path d="M15 20 Q21 23 27 20" stroke="${c2}" stroke-width="3" fill="none"/>`,
      top:`<path d="M13 10 Q21 15 29 10 L35 19 L30 22 L28 17 L28 33 L14 33 L14 17 L12 22 L7 19 Z" fill="${c1}" stroke="#3c2f38" stroke-width="1.3"/>`,
      bottom:`<path d="M13 10 L29 10 L33 34 L23 34 L21 21 L19 34 L9 34 Z" fill="${c1}" stroke="#3c2f38" stroke-width="1.3"/>`,
      shoes:`<path d="M11 14 L21 14 L22 25 L32 27 C34 28,34 33,30 33 L10 33 Z" fill="${c1}" stroke="#3c2f38" stroke-width="1.3"/>`,
      acc:`<path d="M21 21 L10 13 L12 29 Z M21 21 L32 13 L30 29 Z" fill="${c1}" stroke="#3c2f38" stroke-width="1.3"/><circle cx="21" cy="21" r="4" fill="${c2}"/>`,
      lip:`<rect x="16" y="21" width="10" height="15" rx="2" fill="#2c2430"/><path d="M18 16 L18 10 Q21 6 24 11 L24 16 Z" fill="${c1}" stroke="#4a2832" stroke-width="1"/>`,
      blush:`<circle cx="21" cy="21" r="13" fill="#ffeaf0" stroke="#7a5666" stroke-width="1.3"/><circle cx="21" cy="21" r="9.5" fill="${c1}"/>`,
      eye:`<ellipse cx="21" cy="21" rx="13" ry="9" fill="#fff" stroke="#3c2f38" stroke-width="1.3"/><circle cx="21" cy="21" r="6.5" fill="${c1}"/><circle cx="21" cy="21" r="3" fill="#14141d"/>`,
      nail:`<rect x="14" y="18" width="14" height="16" rx="3" fill="${c1}" stroke="#4a323b" stroke-width="1.3"/><rect x="17" y="9" width="8" height="9" rx="1.5" fill="#2d2430"/>`,
      hair:`<path d="M11 22 C10 10,16 6,21 6 C26 6,32 10,31 22 L33 35 L9 35 Z" fill="${c1}" stroke="#12101a" stroke-width="1.3"/>`,
      mask:`<path d="M10 13 C10 8,32 8,32 13 L30 30 Q21 36 12 30 Z" fill="${c1}" stroke="#594a52" stroke-width="1.2"/><circle cx="16" cy="18" r="2.2" fill="#fff"/><circle cx="26" cy="18" r="2.2" fill="#fff"/>`,
      gift:`<rect x="10" y="16" width="22" height="18" rx="3" fill="${c1}" stroke="#4a2e38" stroke-width="1.3"/><rect x="8" y="13" width="26" height="5" rx="2" fill="${c1}" stroke="#4a2e38" stroke-width="1.2"/><line x1="21" y1="13" x2="21" y2="34" stroke="${c2}" stroke-width="3"/>`
    };
    return `<svg viewBox="0 0 42 42" width="38" height="38">${m[cat]||m.set}</svg>`;
  }

  // 136 MÓN ĂN (BÁNH NGỌT DÙNG cake/macaron, KEM DÙNG ice/bingsu, KHÔNG CẢNH BÁO MÓN GHÉT!)
  const FOOD_CATS = ["Trà sữa","Sữa tươi","Sinh tố/Ép","Bánh ngọt","Kem lạnh","Món Nhật","Món Hàn","Món Việt","Ăn nhanh & Vặt"];
  function mkF(cat, defKind, raw) {
    return raw.trim().split("\n").map((l, i) => {
      const p = l.split("|");
      return { id:`fd_${cat}_${i}`, cat, kind:p[7]||defKind, name:p[0], price:+p[1], hun:+p[2], moo:+p[3], aff:+p[4], c1:p[5]||"#ff9ebb", c2:p[6]||"#fff", fav:!!p[8], slots:p[9]?p[9].split(",").map(Number):[0,1,2,3] };
    });
  }
  const FOODS = [
    ...mkF(0,"boba",`Sữa tươi trân châu đường đen|45|24|28|18|#f5e6d3|#6b3e26||1
Trà sữa trân châu trắng|40|18|15|8|#e8caa8|#fff
Trà sữa Matcha kem cheese|48|18|17|9|#8cc785|#fff6e0
Trà sữa Ô long nướng|44|18|16|8|#c99968|#fff0db
Trà sữa Khoai môn tươi|44|20|16|8|#cbb0e8|#f4ebff
Trà sữa Socola bạc hà|46|18|15|8|#78513c|#a8f0dc
Trà sữa Hồng trà kem trứng|46|20|17|9|#d98e54|#ffe49e
Trà đào cam sả|38|14|18|11|#ffb88c|#ff704d||1
Trà vải hoa hồng|40|14|18|11|#ffc2d4|#ff6b9d||1
Trà dâu tằm tươi|42|14|16|8|#d44a7a|#ff9ebb
Trà sen vàng củ năng|44|16|15|8|#e3c178|#fff4d4
Cacao nóng Marshmallow|45|18|20|12|#7a4932|#fff||1|0,2,3
Matcha Latte đá|46|16|16|8|#7ec47a|#fff
Hồng trà sữa Thái xanh|38|18|15|7|#72c496|#e8fff2`),
    ...mkF(1,"milk",`Sữa dâu tươi Hàn Quốc|34|16|20|12|#ffd6e5|#ff7aa8||1
Sữa chuối béo ngọt|32|16|15|7|#fff2a6|#f2d252
Sữa dừa tươi béo ngậy|34|16|15|7|#ffffff|#d9f2e6
Sữa tươi Socola đậm|32|16|15|7|#7d503a|#d4a88e
Sữa đào mật ngọt dịu|35|16|20|12|#ffd6c4|#ff8c75||1
Sữa việt quất thanh mát|36|16|16|8|#cbb8f2|#7f63c9
Sữa dưa lưới Nhật Bản|36|16|17|8|#c8f5c4|#7ed977
Sữa hạt óc chó hạnh nhân|38|18|13|6|#e6d4be|#b59472
Sữa chua uống Yakult đào|28|12|16|8|#ffe0eb|#ff85ad
Sữa tươi trân châu khoai dẻo|42|20|18|9|#fff5eb|#b886d9
Sữa tươi đường nâu nóng|36|18|17|9|#f5e6d3|#8c5332
Sữa bắp non thơm bùi|28|18|14|6|#fff0a8|#e8c958|milk||0,1
Sữa mè đen bổ dưỡng|34|18|13|6|#9e9ca6|#4a4854|milk||0,1
Sữa đậu nành lá dứa|26|16|13|6|#e8f5d6|#9ed477|milk||0,1`),
    ...mkF(2,"juice",`Sinh tố dâu tây sữa đặc|42|18|20|11|#ff85a8|#ffe0eb||1
Sinh tố bơ sáp béo mịn|46|22|16|8|#94cf72|#d8f5c4
Sinh tố xoài kem tươi|42|18|16|8|#ffcc4d|#fff3c4
Sinh tố việt quất sữa chua|46|16|17|8|#9e7be6|#e5d9ff
Sinh tố đào sữa chua|42|16|18|9|#ffb89e|#ffe8df
Nước ép đào hồng tươi|38|12|20|11|#ffb3c4|#ff7597||1
Nước ép dưa hấu mát lạnh|30|12|13|6|#ff6b7a|#82cc72
Nước ép cam mật ong|34|12|14|7|#ffae42|#ffe09e
Nước ép táo xanh bạc hà|34|12|13|6|#b8e882|#72b852
Nước ép ổi hồng tươi|32|12|14|7|#ff94a8|#d9f2b8
Nước ép lựu đỏ đẹp da|40|12|16|8|#e04868|#ffb8c6
Soda đào chanh vàng|34|10|15|7|#ffb38a|#fff09e`),
    // BÁNH NGỌT RIÊNG (DÙNG ICON cake / macaron!)
    ...mkF(3,"cake",`Bánh Tiramisu mềm mịn|56|24|24|14|#d9b28c|#5c3724|cake|1
Bánh su kem nhân vani|36|20|22|12|#f5d298|#fff8e0|cake|1
Hộp Macaron pastel|66|18|25|14|#ffb8d2|#a8e0ff|macaron|1
Bánh Mochi kem dâu|42|20|22|12|#ffe0eb|#ff5c8d|macaron|1
Bông lan trứng muối|48|26|19|9|#f5cc7a|#ff8533|cake
Crepe ngàn lớp matcha|56|24|20|10|#8cc785|#fff7e6|cake
Pudding caramel mềm|32|16|17|8|#ffe699|#8c4a20|cake
Waffle dâu tây mật ong|54|25|23|13|#e6b575|#ff7597|cake|1
Red Velvet phô mai|56|22|21|11|#c9324e|#fff|cake
Socola Nama trà xanh|62|15|21|11|#6cb368|#3c703a|macaron
Bánh quy bơ hình mèo|32|16|18|9|#e8c28c|#784e30|macaron`),
    // KEM LẠNH RIÊNG (DÙNG ICON ice / bingsu!)
    ...mkF(4,"ice",`Kem đào tươi viên tròn|38|16|24|14|#ffb8c8|#ff7597|ice|1|0,1,2
Kem ốc quế vani dâu|28|14|18|8|#ffd6e5|#fff8eb|ice||0,1,2
Bingsu xoài sữa đá bào|72|26|24|13|#ffd452|#fff9eb|bingsu||1,2,3
Kem Gelato Ý hạt dẻ|52|16|20|10|#b8e094|#78a852|ice||1,2
Bingsu dâu phô mai tuyết|76|24|24|13|#ff94b8|#fff|bingsu|1|1,2,3
Kem Matcha đậu đỏ Nhật|44|16|19|9|#82bf78|#7a2e2e|ice||1,2`),
    ...mkF(5,"sushi",`Set Sushi cá hồi tươi|86|36|24|13|#ff8a66|#242026|sushi|1|1,2,3
Ramen Tonkotsu trứng đào|78|42|20|10|#f2d29b|#8c3232|bowl||1,2,3
Takoyaki bạch tuộc béo|48|28|20|9|#d4965c|#5c3420|snack||1,2,3
Cơm cà ri heo Katsu|72|44|18|9|#a6682e|#f0c475|bowl||1,2,3
Sashimi bụng cá hồi béo|118|34|25|13|#ff7a52|#fff|sushi||1,2,3
Mì Udon thịt bò nóng|68|40|17|8|#f5ead6|#6e4228|bowl
Bánh cá Taiyaki đậu đỏ|35|22|19|9|#d9a062|#783636|cake
Tempura tôm chiên xù|64|30|18|8|#f0c46c|#ff8a66|snack||1,2,3
Cơm lươn nướng Unagi|122|45|24|13|#8c4620|#f5ebd6|bowl||1,2,3
Gyoza áp chảo giòn|46|28|16|7|#f0cf95|#8c5228|snack||1,2,3
Cơm trứng cuộn Omurice|62|38|21|10|#ffd966|#e63b4e|bowl||1,2,3
Lẩu Sukiyaki bò Mỹ|132|52|26|14|#9c4030|#d98052|bowl||2,3
Dorayaki nhân kem dâu|38|20|22|12|#c98648|#ffb8cc|macaron|1
Thạch giọt nước anh đào|44|14|22|11|#ffd6e5|#ff85ad|cake`),
    ...mkF(6,"bowl",`Tokbokki phô mai kéo sợi|56|34|22|12|#ff5c42|#ffe08a||1|1,2,3
Gà rán sốt mật ong Hàn|68|38|23|12|#e69c42|#fff0c4|snack|1|1,2,3
Gà sốt cay phủ phô mai|72|38|19|9|#d93b32|#ffe680|snack||1,2,3
Kimbap cá ngừ mayo|45|32|16|7|#29262e|#f5ebd6|sushi
Mì tương đen Jajangmyeon|58|38|17|8|#3b2b26|#ffe099||1,2,3
Mì cay hải sản cấp 1|56|36|17|8|#e04836|#ff9f43||1,2,3
Cơm trộn Bibimbap bò|66|42|18|8|#e68a4c|#72b85c||1,2
Lẩu kim chi xúc xích|96|48|23|12|#e04832|#ffd475||2,3
Ba chỉ nướng Samgyeopsal|112|50|24|13|#c9624c|#72b85c||2,3
Chả cá xiên Odeng nóng|36|24|16|7|#e8c68c|#b88848|snack||2,3
Bánh gạo lắc phô mai|40|24|17|8|#ffe080|#f5a642|snack
Hotdog phô mai khoai tây|38|28|18|8|#e6a84c|#ffe066|fast
Gà hầm sâm bổ dưỡng|98|46|20|10|#f0d6a8|#e0c292||1,2,3`),
    ...mkF(7,"bowl",`Phở bò tái chín Hà Nội|52|42|18|9|#f2dfc2|#8c5234|||0,1,3
Bún chả nem cua bể|54|44|19|9|#d99b5c|#72b85c|||1,2
Bún đậu mắm tôm đầy đủ|58|44|18|8|#f0d08a|#6e4c6b|||1,2
Cơm tấm sườn bì chả|54|46|17|8|#c9783e|#f7f2e8|||0,1,2
Bánh mì pate trứng|28|30|15|6|#e0b068|#ff6b6b|fast||0,1
Bún bò Huế giò heo|54|44|17|8|#e06238|#8c4628|||0,1,3
Gỏi cuốn tôm thịt|36|26|17|8|#f5f2eb|#ff7a5c|sushi||1,2
Bánh cuốn nóng chả quế|38|32|16|7|#ffffff|#d98e52|sushi||0,1
Xôi xéo hành phi thịt kho|34|36|15|6|#ffe066|#9e5a28|||0
Cháo sườn sụn quẩy giòn|36|30|18|8|#f5ebd6|#d9a45c|||0,2,3
Cơm gà xối mỡ giòn da|52|44|17|8|#d98836|#fff0d6|||1,2
Lẩu Thái hải sản chua cay|122|52|24|13|#e65232|#ff9f43|||2,3`),
    ...mkF(8,"fast",`Gà rán giòn rụm 2 miếng|52|36|18|8|#d98e3b|#fff0c4|snack||1,2,3
Burger bò phô mai 2 tầng|58|40|17|8|#e6a85c|#ffe052|fast||1,2,3
Pizza hải sản viền phô mai|90|46|22|11|#f0b85c|#e04836|fast||1,2,3
Khoai tây chiên lắc phô mai|32|22|17|7|#ffd452|#ff9f43|snack
Mì Ý sốt bò bằm Bolognese|56|38|18|8|#ffe08a|#d94232|bowl||1,2,3
Bít tết bò mềm khoai nghiền|126|48|25|14|#8c462e|#f5e6c4|bowl||2,3
Sandwich trứng thịt nguội|34|28|15|6|#f0cf95|#ff8597|fast||0,1
Bánh tráng trộn bò khô|26|18|21|11|#f0cf95|#e04832|snack|1|1,2
Nem chua rán phố cổ|34|22|18|8|#e69c4c|#ff5c42|snack||2,3
Kẹo dẻo đào Nhật Bản|24|10|17|8|#ffb8cc|#ff7597|snack
Bắp rang bơ Caramel|32|16|18|8|#f0c265|#c97e32|snack
Bánh đồng xu phô mai|38|24|19|9|#e6ad52|#ffe680|cake||1,2,3`),
    // 10 MÓN GHÉT (HOÀN TOÀN KHÔNG ĐÁNH DẤU CẢNH BÁO TRONG MENU!)
    {id:"fd_h1",cat:0,kind:"boba",name:"Cà phê đen không đường",price:25,hun:4,moo:-20,aff:-12,c1:"#241914",c2:"#3b2a22",hate:1,slots:[0,1,2,3],msg:"Ọe… đắng nghét như thuốc bắc thế này sao uống nổi?! Cố tình trêu {bSelf} à?!"},
    {id:"fd_h2",cat:2,kind:"juice",name:"Nước ép cần tây nguyên chất",price:28,hun:6,moo:-22,aff:-14,c1:"#629e4a",c2:"#9ed478",hate:1,slots:[0,1,2,3],msg:"Kinh quá!! Mùi hăng nồng xộc thẳng lên mũi luôn rồi nè, bỏ ra đi!!"},
    {id:"fd_h3",cat:2,kind:"juice",name:"Sinh tố rau diếp cá",price:26,hun:6,moo:-24,aff:-15,c1:"#4f823b",c2:"#80b868",hate:1,slots:[0,1,2,3],msg:"Áa mùi tanh lợm giọng quá đi mất!! Đừng ép {bSelf} uống cái này mà!!"},
    {id:"fd_h4",cat:6,kind:"bowl",name:"Mì siêu cay cấp độ 7",price:55,hun:18,moo:-22,aff:-14,c1:"#a61c14",c2:"#2b1210",hate:1,slots:[1,2,3],msg:"Áaa cay rát hết môi chảy nước mắt luôn rồi nè, đồ ác độc!!"},
    {id:"fd_h5",cat:7,kind:"bowl",name:"Canh khổ qua nhồi thịt",price:38,hun:16,moo:-18,aff:-11,c1:"#5f9448",c2:"#d9f0c2",hate:1,slots:[1,2,3],msg:"Đắng ngắt luôn á… {bSelf} ghét nhất mướp đắng mà sao lại gọi món này?!"},
    {id:"fd_h6",cat:7,kind:"bowl",name:"Bún mắm cá linh đậm mùi",price:48,hun:20,moo:-18,aff:-10,c1:"#78523e",c2:"#c9a482",hate:1,slots:[1,2,3],msg:"Ưm… mùi nồng quá chịu không nổi đâu, chóng mặt luôn rồi…"},
    {id:"fd_h7",cat:8,kind:"snack",name:"Sầu riêng tươi nguyên múi",price:60,hun:16,moo:-20,aff:-12,c1:"#ffe680",c2:"#a3b852",hate:1,slots:[0,1,2,3],msg:"Mang ra chỗ khác đi!! {bSelf} không ngửi nổi mùi sầu riêng đâu!!"},
    {id:"fd_h8",cat:8,kind:"snack",name:"Hành tây chiên giòn",price:28,hun:12,moo:-16,aff:-10,c1:"#e6c48a",c2:"#fff5d6",hate:1,slots:[0,1,2,3],msg:"Toàn mùi hành hăng rì, không thèm ăn đâu!"},
    {id:"fd_h9",cat:1,kind:"milk",name:"Sữa đậu nành không đường",price:22,hun:10,moo:-14,aff:-8,c1:"#f2ede4",c2:"#d9d2c5",hate:1,slots:[0,1],msg:"Nhạt thếch như nước lã pha bột ấy… chán òm!"},
    {id:"fd_h10",cat:5,kind:"sushi",name:"Natto đậu tương lên men",price:45,hun:14,moo:-22,aff:-14,c1:"#9c6d3e",c2:"#e6d4b5",hate:1,slots:[1,2,3],msg:"Nhớt nhát lại nồng nặc mùi lên men… nhìn thôi đã nổi da gà!!"}
  ];

  // 30 BỘ TRANG PHỤC CỦA CHÀNG TRAI (1m80)
  const BOY_OUTFITS = `m1|Áo thun đen & Quần tây (Mặc định)|0|1|#181720|tee|#21232e|#f5f7fc
m2|Áo thun trắng basic & Jean xanh|60|1|#f7f9fc|tee|#364d73|#f5f7fc
m3|Sơ mi trắng mở cổ & Quần tây đen|90|1|#ffffff|shirt|#1d1f29|#1b1c24
m4|Sơ mi đen quyến rũ & Quần âu|110|2|#1a1922|shirt|#242633|#14151c
m5|Hoodie xám tro & Quần jogger|105|1|#686d7a|hoodie|#262833|#f5f7fc
m6|Hoodie đen tối giản & Sneaker|115|2|#1b1a24|hoodie|#1c1d26|#f5f7fc
m7|Hoodie kem sữa ấm áp|120|2|#f2e6d5|hoodie|#36302b|#f5f7fc
m8|Áo len cổ lọ đen thanh lịch|135|3|#181720|turtle|#222430|#1b1c24
m9|Áo len cổ lọ kem sữa|140|3|#f5eadc|turtle|#38302b|#2b2420
m10|Sơ mi xanh pastel & Quần trắng|130|3|#cbe0f7|shirt|#eef2fa|#f5f7fc
m11|Áo thun xám than & Quần kaki|85|2|#3e434f|tee|#7d6852|#f5f7fc
m12|Sơ mi caro đỏ đen cá tính|125|3|#7a2135|shirt|#1e1f29|#1a1b22
m13|Hoodie xanh navy năng động|125|3|#233354|hoodie|#282e3d|#f5f7fc
m14|Áo thun tím than & Quần suông|95|2|#2b2542|tee|#1e1f29|#f5f7fc
m15|Sơ mi lụa trắng tiệc tối|160|4|#fffdf9|shirt|#181922|#181922
m16|Blazer đen & Áo cổ lọ đen|190|5|#16151e|blazer|#181922|#15161c
m17|Blazer xám khói sang trọng|195|5|#444857|blazer|#252833|#191b22
m18|Blazer xanh navy công tử|200|5|#1f2c4a|blazer|#1b2236|#161924
m19|Hoodie đôi hồng pastel (Match Bông)|180|6|#f2bfd1|hoodie|#242633|#ffffff
m20|Áo len cổ lọ đỏ rượu|165|6|#6b182e|turtle|#1c1d26|#181922
m21|Sơ mi đen tay xắn hẹn hò|155|6|#191821|shirt|#2a2c38|#1b1c24
m22|Áo thun xanh rêu & Quần đen|115|4|#334a3e|tee|#1b1c24|#f5f7fc
m23|Hoodie trắng kem mùa đông|145|4|#faf5ee|hoodie|#2c2e3b|#ffffff
m24|Sơ mi lụa xanh xám đồng điệu Bông|175|7|#5b7a9c|shirt|#212430|#f5f7fc
m25|Áo thun đen viền bạc Minimal|140|7|#14131a|tee|#1c1e29|#e6eaf5
m26|Blazer trắng kem hoàng tử|240|8|#f5eee4|blazer|#36302b|#2b2520
m27|Áo len cổ lọ xám tro mềm|170|8|#585d6b|turtle|#21232e|#1c1d26
m28|Bộ đồ ngủ lụa đen (Phòng riêng)|210|8|#1f1c29|shirt|#1f1c29|#f5f7fc
m29|Vest đen cà vạt dự tiệc|280|9|#14141c|blazer|#14141c|#121218
m30|Lễ phục Chú Rể Trắng Đen 💍|450|10|#161722|blazer|#161722|#12131a`.trim().split("\n").map(l => {
    const p = l.split("|");
    return { id:p[0], name:p[1], price:+p[2], lv:+p[3], top:p[4], neck:p[5], pants:p[6], shoe:p[7] };
  });

  // 6 LOẠI MẶT NẠ TỪ RẺ TỚI ĐẮT CÓ MÀU THẬT + TẨY TRANG
  const FACE_MASKS = [
    {id:"mk_cuc", name:"Mặt nạ Dưa leo mát (Xanh nhạt)", price:30, col:"#d9f7dc", stroke:"#7bc986", aff:8, hyg:10, moo:8},
    {id:"mk_rice",name:"Mặt nạ Sữa gạo (Trắng sữa)", price:45, col:"#fffdf5", stroke:"#e6d5b8", aff:10, hyg:12, moo:10},
    {id:"mk_mch", name:"Mặt nạ Trà xanh Matcha (Xanh đậm)", price:75, col:"#b8e09e", stroke:"#629e4a", aff:14, hyg:15, moo:12},
    {id:"mk_pch", name:"Mặt nạ Hoa đào hồng (Hồng phấn)", price:110, col:"#ffdbe8", stroke:"#ff85ad", aff:18, hyg:18, moo:16},
    {id:"mk_chr", name:"Mặt nạ Than hoạt tính (Xám đen)", price:145, col:"#585c66", stroke:"#2b2e36", aff:20, hyg:24, moo:15},
    {id:"mk_gld", name:"Mặt nạ Vàng 24K Hoàng gia (Vàng ánh)", price:210, col:"#ffe799", stroke:"#d49b2a", aff:28, hyg:28, moo:22}
  ];

  // ĐỒ NỮ (GIỮ ĐẦY ĐỦ + MẶC ĐỊNH HIME-CUT & TẤT ĐÙI REN ĐÃ FIX!)
  function buildFittedSvg(part,sty,c1,c2){
    if(part==="set"){
      if(sty==="offsh")return{cloth:`<path d="M155 190 Q200 198 245 190 C246 206,243 222,236 234 L227 256 Q200 262 173 256 L164 234 C157 222,154 206,155 190 Z" fill="${c1}" stroke="#1c1622" stroke-width="1.35"/><path d="M156 189 Q168 197 180 191 Q190 198 200 192 Q210 198 220 191 Q232 197 244 189" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".88"/><path d="M173 252 L227 252 L250 352 Q200 360 150 352 Z" fill="${c2}" stroke="#1c1622" stroke-width="1.4"/><rect x="173" y="250" width="54" height="5" rx="2" fill="${c1}"/>`,sL:`<path d="M152 186 C147 196,143 208,141 220 L156 221 C158 210,160 198,163 190 Z" fill="${c1}" stroke="#1c1622" stroke-width="1.3"/>`,sR:`<path d="M248 186 C254 196,258 208,260 220 L245 221 C243 210,240 198,237 190 Z" fill="${c1}" stroke="#1c1622" stroke-width="1.3"/>`,col:`<path d="M151 192 Q200 202 249 192" fill="none" stroke="${c2}" stroke-width="2" opacity=".7"/>`};
      if(sty==="sweet")return{cloth:`<path d="M168 172 L171 192 Q185 186 200 198 Q215 186 229 192 L232 172 L228 172 L226 190 Q214 184 200 195 Q186 184 174 190 L172 172 Z" fill="${c2}"/><path d="M159 194 Q179 186 200 200 Q221 186 241 194 C243 212,240 226,234 236 L226 254 L254 362 Q200 375 146 362 L174 254 L166 236 C160 226,157 212,159 194 Z" fill="${c1}" stroke="#3e2d38" stroke-width="1.4"/><path d="M173 253 Q200 260 227 253" fill="none" stroke="${c2}" stroke-width="4" stroke-linecap="round"/>`,sL:``,sR:``,col:``};
      if(sty==="bodycon")return{cloth:`<path d="M160 172 Q180 184 200 196 Q220 184 240 172 C244 192,242 216,235 234 L226 254 C238 278,242 316,236 372 Q200 381 164 372 C158 316,162 278,174 254 L165 234 C158 216,156 192,160 172 Z" fill="${c1}" stroke="#3d2d36" stroke-width="1.45"/>`,sL:`<path d="M162 171 C148 198,142 228,142 258 L158 260 C159 227,163 204,168 184 Z" fill="${c1}" stroke="#3d2d36" stroke-width="1.35"/>`,sR:`<path d="M238 171 C252 198,258 228,258 258 L242 260 C241 227,237 204,232 184 Z" fill="${c1}" stroke="#3d2d36" stroke-width="1.35"/>`,col:``};
      if(sty==="long"||sty==="bridal")return{cloth:`<path d="M159 192 Q180 185 200 198 Q220 185 241 192 C243 212,240 226,234 236 L226 254 L262 496 Q200 512 138 496 L174 254 L166 236 C160 226,157 212,159 192 Z" fill="${c1}" stroke="#4a3844" stroke-width="1.45"/><path d="M173 253 Q200 261 227 253" fill="none" stroke="${c2}" stroke-width="4.5"/>`,sL:`<path d="M156 188 C148 198,145 212,156 218 L165 194 Z" fill="${c1}" stroke="#4a3844" stroke-width="1.2"/>`,sR:`<path d="M244 188 C252 198,255 212,244 218 L235 194 Z" fill="${c1}" stroke="#4a3844" stroke-width="1.2"/>`,col:``};
      return{cloth:`<path d="M160 172 Q200 185 240 172 C243 196,241 218,234 234 L226 254 L254 360 Q200 372 146 360 L174 254 L166 234 C159 218,157 196,160 172 Z" fill="${c1}" stroke="#4a3844" stroke-width="1.45"/><path d="M173 253 Q200 261 227 253" fill="none" stroke="${c2}" stroke-width="4.2"/>`,sL:`<path d="M162 171 C149 184,144 202,159 208 L167 184 Z" fill="${c1}" stroke="#4a3844" stroke-width="1.3"/>`,sR:`<path d="M238 171 C251 184,256 202,241 208 L233 184 Z" fill="${c1}" stroke="#4a3844" stroke-width="1.3"/>`,col:``};
    }
    if(part==="top"){
      if(sty==="offsh")return{cloth:`<path d="M155 190 Q200 198 245 190 C246 206,243 222,236 234 L227 256 Q200 262 173 256 L164 234 C157 222,154 206,155 190 Z" fill="${c1}" stroke="#322833" stroke-width="1.35"/>`,sL:`<path d="M152 186 C147 196,143 208,141 220 L156 221 C158 210,160 198,163 190 Z" fill="${c1}" stroke="#322833" stroke-width="1.3"/>`,sR:`<path d="M248 186 C254 196,258 208,260 220 L245 221 C243 210,240 198,237 190 Z" fill="${c1}" stroke="#322833" stroke-width="1.3"/>`,col:`<path d="M151 192 Q200 202 249 192" fill="none" stroke="${c2}" stroke-width="2" opacity=".7"/>`};
      if(sty==="crop")return{cloth:`<path d="M160 171 Q200 184 240 171 C244 192,243 214,235 232 L226 242 Q200 247 174 242 L165 232 C157 214,156 192,160 171 Z" fill="${c1}" stroke="#443844" stroke-width="1.35"/>`,sL:`<path d="M162 171 C150 186,144 202,143 214 L159 216 C161 205,164 194,167 184 Z" fill="${c1}" stroke="#443844" stroke-width="1.3"/>`,sR:`<path d="M238 171 C250 186,256 202,257 214 L241 216 C239 205,236 194,233 184 Z" fill="${c1}" stroke="#443844" stroke-width="1.3"/>`,col:``};
      return{cloth:`<path d="M160 171 Q200 182 240 171 C244 192,243 216,235 234 L226 256 Q200 262 174 256 L165 234 C157 216,156 192,160 171 Z" fill="${c1}" stroke="#443844" stroke-width="1.35"/>`,sL:`<path d="M162 171 C148 198,142 228,142 258 L158 260 C159 227,163 204,168 184 Z" fill="${c1}" stroke="#443844" stroke-width="1.35"/>`,sR:`<path d="M238 171 C252 198,258 228,258 258 L242 260 C241 227,237 204,232 184 Z" fill="${c1}" stroke="#443844" stroke-width="1.35"/>`,col:``};
    }
    if(part==="bottom"){
      if(sty==="pants")return`<path d="M173 256 L227 256 C239 288,244 334,242 414 L236 556 L205 556 L201 348 L199 348 L195 556 L164 556 L158 414 C156 334,161 288,173 256 Z" fill="${c1}" stroke="#343848" stroke-width="1.45"/>`;
      if(sty==="shorts")return`<path d="M173 254 L227 254 C238 282,240 310,236 334 L205 334 L200 312 L195 334 L164 334 C160 310,162 282,173 254 Z" fill="${c1}" stroke="#343848" stroke-width="1.45"/>`;
      if(sty==="midi")return`<path d="M173 252 L227 252 L254 452 Q200 466 146 452 Z" fill="${c1}" stroke="#3d3340" stroke-width="1.45"/>`;
      return`<path d="M173 252 L227 252 L250 352 Q200 364 150 352 Z" fill="${c1}" stroke="#282330" stroke-width="1.45"/><path d="M182 254 L169 354 M194 254 L189 357 M206 254 L211 357 M218 254 L231 354" stroke="${c2}" stroke-width="1.3" opacity=".35"/>`;
    }
    if(part==="shoes"){
      // TẤT ĐÙI & TẤT BẮP CHÂN ĐÃ FIX KHÍT 100% ĐƯỜNG CONG CHÂN!
      const stockThigh=`<path d="M167.4 396 C168.5 416,170.5 432,173 446 C171 478,173 514,177 548 L190 548 C194 514,196 478,193 446 C195 432,196 416,195.8 396 Q181.6 401 167.4 396 Z M232.6 396 C231.5 416,229.5 432,227 446 C229 478,227 514,223 548 L210 548 C206 514,204 478,207 446 C205 432,204 416,204.2 396 Q218.4 401 232.6 396 Z" fill="${c2}" stroke="#0d0c12" stroke-width="1.1"/><path d="M167.4 396 Q181.6 401 195.8 396 M204.2 396 Q218.4 401 232.6 396" fill="none" stroke="#fff5f8" stroke-width="2" stroke-dasharray="2 2"/>`;
      if(sty==="mary")return{stock:stockThigh,shoe:`<path d="M175 552 Q183 557 191 552 L192 577 Q181 582 170 576 Z M225 552 Q217 557 209 552 L208 577 Q219 582 230 576 Z" fill="${c1}" stroke="#0a090e" stroke-width="1.25"/><path d="M175 558 L191 558 M209 558 L225 558" stroke="#e6dce3" stroke-width="1.6"/>`};
      if(sty==="boot")return{stock:stockThigh,shoe:`<path d="M174 538 L192 538 L192 577 Q181 582 171 576 Z M208 538 L226 538 L229 576 Q219 582 208 577 Z" fill="${c1}" stroke="#1c1620" stroke-width="1.3"/>`};
      if(sty==="tall")return{stock:"",shoe:`<path d="M172.5 470 L193.5 470 L192 577 Q181 582 171 576 Z M206.5 470 L227.5 470 L229 576 Q219 582 208 577 Z" fill="${c1}" stroke="#261f28" stroke-width="1.35"/>`};
      return{stock:"",shoe:`<path d="M174 550 Q183 556 191 550 L192 577 Q181 582 170 576 Z M226 550 Q217 556 209 550 L208 577 Q219 582 230 576 Z" fill="${c1}" stroke="#443b48" stroke-width="1.3"/>`};
    }
    if(sty==="none")return{h:"",n:"",hideDef:true};
    if(sty==="hime_bows")return{h:`<g transform="translate(154,74) rotate(-20)"><path d="M0 0 L-12 -6 L-9 6 Z M0 0 L12 -6 L9 6 Z" fill="#1b1924" stroke="#f5d9e6" stroke-width=".9"/><circle r="2.6" fill="#fff"/></g><g transform="translate(246,74) rotate(20)"><path d="M0 0 L-12 -6 L-9 6 Z M0 0 L12 -6 L9 6 Z" fill="#1b1924" stroke="#f5d9e6" stroke-width=".9"/><circle r="2.6" fill="#fff"/></g>`,n:`<rect x="190" y="153" width="20" height="4" rx="1.5" fill="#1b1924"/><circle cx="200" cy="158" r="2.6" fill="#ff7aa8"/>`,hideDef:true};
    if(sty==="bow")return{h:`<g transform="translate(166,64) rotate(-18)"><path d="M0 0 L-13 -7 L-10 7 Z M0 0 L13 -7 L10 7 Z" fill="${c1}" stroke="#4a2835" stroke-width="1.2"/><circle r="3.2" fill="${c2}"/></g>`,n:"",hideDef:true};
    if(sty==="catear")return{h:`<path d="M164 52 L158 24 L184 43 Z M236 52 L242 24 L216 43 Z" fill="${c1}" stroke="#121016" stroke-width="1.5"/><path d="M166 48 L163 32 L178 43 Z M234 48 L237 32 L222 43 Z" fill="${c2}"/>`,n:"",hideDef:true};
    if(sty==="bunny")return{h:`<ellipse cx="176" cy="24" rx="8" ry="22" transform="rotate(-12 176 24)" fill="${c1}" stroke="#7e727a" stroke-width="1.3"/><ellipse cx="176" cy="25" rx="4" ry="15" transform="rotate(-12 176 25)" fill="${c2}"/><ellipse cx="224" cy="24" rx="8" ry="22" transform="rotate(12 224 24)" fill="${c1}" stroke="#7e727a" stroke-width="1.3"/><ellipse cx="224" cy="25" rx="4" ry="15" transform="rotate(12 224 25)" fill="${c2}"/>`,n:"",hideDef:true};
    if(sty==="glass")return{h:`<circle cx="178" cy="114" r="13.5" fill="rgba(225,245,255,.18)" stroke="${c1}" stroke-width="1.8"/><circle cx="222" cy="114" r="13.5" fill="rgba(225,245,255,.18)" stroke="${c1}" stroke-width="1.8"/><line x1="191.5" y1="114" x2="208.5" y2="114" stroke="${c1}" stroke-width="1.8"/>`,n:"",hideDef:false};
    if(sty==="tiara")return{h:`<path d="M174 49 L182 32 L191 44 L200 26 L209 44 L218 32 L226 49 Z" fill="${c1}" stroke="#a87e22" stroke-width="1.3"/><circle cx="200" cy="39" r="2.8" fill="${c2}"/>`,n:"",hideDef:true};
    if(sty==="veil")return{h:`<path d="M166 48 Q200 36 234 48 L266 238 Q200 256 134 238 Z" fill="rgba(255,255,255,.45)" stroke="rgba(255,220,235,.85)" stroke-width="1.5"/>`,n:"",hideDef:true};
    if(sty==="choker")return{h:"",n:`<rect x="189" y="152" width="22" height="5" rx="2" fill="${c1}"/><circle cx="200" cy="157" r="2.6" fill="${c2}"/>`,hideDef:false};
    if(sty==="neck")return{h:"",n:`<path d="M184 162 Q200 178 216 162" fill="none" stroke="${c1}" stroke-width="2" stroke-dasharray="3 2"/><circle cx="200" cy="173" r="3.2" fill="${c2}"/>`,hideDef:false};
    return{h:"",n:`<path d="M176 154 Q200 168 224 154 L228 176 Q200 186 172 176 Z" fill="${c1}" stroke="#6e5a50" stroke-width="1.3"/><path d="M210 172 L224 224 L208 226 L198 176 Z" fill="${c2}" stroke="#6e5a50" stroke-width="1.2"/>`,hideDef:false};
  }
  function mkW(r){return r.trim().split("\n").map(l=>{const p=l.split("|");return{id:p[0],name:p[1],lv:+p[2],price:+p[3],sty:p[4],c1:p[5],c2:p[6]};});}
  const WARDROBE={
    set:mkW(`set_default|Hime-Cut Trễ vai ren mặc định ⭐|1|0|offsh|#1e1d26|#3a3d4d
s2|Váy trắng tiểu thư ren hồng|1|110|flare|#ffffff|#ffa8c4
s3|Đầm cúp tim hồng pastel|2|150|sweet|#ffd1e3|#ff7aa8
s4|Váy trễ vai kem sữa|2|140|offsh|#fff2e4|#d9b89c
s5|Váy body len đen ôm dáng|3|190|bodycon|#21202b|#4a485e
s6|Đầm cúp tim đỏ rượu quyến rũ|3|210|sweet|#8c1d38|#ffd4e0
s7|Đầm trễ vai xanh xám|4|220|offsh|#6b88a8|#2b3b4f
s8|Đầm maxi trắng đi biển|4|230|long|#fffaf5|#96d4ff
s9|Váy len ôm kem sữa|4|210|bodycon|#fbf2e6|#d9c2a8
s10|Đầm cúp tim đen viền ren|5|260|sweet|#1f1d26|#ffffff
s11|Váy lụa trễ vai hồng phấn|5|260|offsh|#ffc4db|#ffffff
s12|Đầm dạ hội sao đêm xanh|6|360|long|#22284a|#ffd966
s13|Váy body đỏ cherry tôn dáng|6|310|bodycon|#c92a4c|#ff9eb6
s14|Đầm cúp tim lụa trắng ngọc|7|350|sweet|#fff8fa|#ff94b6
s15|Váy tiệc rượu vang quý phái|8|420|long|#63162d|#f0bfd0
s16|Váy body lụa đen đêm|8|400|bodycon|#16151c|#ff5c8d
s17|Váy trễ vai ren đỏ đen|9|460|offsh|#24141c|#c92848
s18|Đầm cúp tim pha lê đêm|9|500|sweet|#242238|#bfe8ff
s19|Đầm lụa trắng ngủ quyến rũ|9|480|sweet|#ffffff|#ffe6f0
s20|Váy Cô Dâu Bông 💍|10|720|bridal|#ffffff|#ffe0ee`),
    top:mkW(`tp_offsh_blk|Áo trễ vai đen|1|0|offsh|#1e1d26|#3c3a4c
t2|Croptop trắng basic|1|85|crop|#ffffff|#dfe4f0
t3|Áo len dài tay kem sữa|1|95|longslv|#fff2e4|#e0c8b0
t4|Áo cổ tim trắng tinh|2|120|sweet|#ffffff|#ffc2d6
t5|Áo trễ vai hồng pastel|2|110|offsh|#ffd1e3|#ff85ad
t6|Croptop hồng baby|2|105|crop|#ffc4dc|#ff7aa8
t7|Áo cổ tim đen quyến rũ|3|145|sweet|#1f1e26|#ff7aa8
t8|Áo len xanh mint ấm|3|125|longslv|#c4f0e4|#7cc9b6
t9|Áo trễ vai trắng ren|4|140|offsh|#ffffff|#ffd1e3
t10|Áo cổ tim đỏ cherry|4|165|sweet|#c92c4e|#ffb8c8
t11|Áo trễ vai xanh xám|5|175|offsh|#7d9bbd|#c8dcf0
t12|Áo len dài tay đen ôm|5|170|longslv|#1e1d26|#454354
t13|Áo trễ vai đỏ rượu|6|195|offsh|#821c36|#f0b8c6
t14|Áo cổ tim lụa xanh biển|6|190|sweet|#b8e0ff|#ffffff
t15|Áo len bông cừu trắng|7|220|longslv|#fffdf9|#e8d8c8
t16|Áo trễ vai lụa đen viền hồng|7|230|offsh|#1b1a22|#ff6b9d
t25|Áo sơ mi trắng rộng của anh ⭐|8|260|longslv|#f7faff|#cbd8eb
t18|Croptop ren đen|8|250|crop|#1c1b24|#ff5c8d`),
    bottom:mkW(`bt_plaid_gry|Váy xếp ly xám đen|1|0|pleat|#3a3d4d|#ffffff
b2|Chân váy xếp ly đen|1|75|pleat|#22212b|#4a485c
b3|Váy tennis trắng tinh|1|80|pleat|#ffffff|#d4dae6
b4|Chân váy jean xanh|2|100|pleat|#5c82b0|#8fb2db
b5|Quần jean xanh ống rộng|2|115|pants|#7ba0c9|#4a6c94
b6|Quần short jean năng động|2|95|shorts|#668ec4|#3e5e8c
b7|Váy xếp ly caro đỏ|3|120|pleat|#b8354c|#f5dce0
b8|Váy midi voan hồng|3|135|midi|#ffd6e6|#ff94b8
b9|Quần suông đen tôn dáng|4|140|pants|#21202b|#424054
b10|Váy xếp ly xanh navy|4|125|pleat|#28385c|#ffffff
b12|Váy midi lụa tím nhạt|5|160|midi|#e0d1ff|#a686eb
b16|Quần short đen viền trắng|6|145|shorts|#22212b|#ffffff
b17|Váy xếp ly da đen cá tính|7|200|pleat|#1a1921|#524f63
b18|Váy midi trắng thiên thần|8|220|midi|#ffffff|#ffd6e5
b20|Váy midi lụa đen quyến rũ|9|270|midi|#191821|#ff5c8d`),
    shoes:mkW(`sh_boots_blk|Giày Mary Jane + Tất đùi ren ⭐|1|0|mary|#1d1a24|#1b1a22
sh2|Sneaker trắng basic|1|70|sneaker|#ffffff|#d4dae6
sh3|Giày búp bê hồng phấn|2|85|sneaker|#ffc2d9|#ff7aa8
sh4|Sneaker xanh xám|2|95|sneaker|#ffffff|#89a5c2
sh5|Boot cổ cao màu kem|3|135|tall|#e3ccb3|#bfa386
sh6|Boot cổ cao đen ngầu|3|145|tall|#1c1b24|#454354
sh7|Boot thấp + Tất đùi nâu|4|125|boot|#7a523c|#2b1e19
sh10|Boot thấp + Tất đùi trắng|6|160|boot|#ffffff|#fff5f8
sh12|Boot thấp đỏ đen + Tất đùi|8|200|boot|#6e182e|#1c1b24
sh14|Boot cao trắng thiên thần|9|250|tall|#ffffff|#bfe8ff
sh15|Giày cưới pha lê 💍|10|320|sneaker|#ffffff|#dff2ff`),
    acc:mkW(`acc_pearl|Bộ Nơ Ruy-băng Hime-Cut ⭐|1|0|hime_bows|#1b1924|#ff7aa8
a0|Tháo phụ kiện|1|0|none||
a2|Nơ kẹp tóc hồng pastel|1|60|bow|#ff85ad|#ffd1e3
a3|Nơ ruy băng đen|1|65|bow|#21202b|#ff7aa8
a4|Kính gọng tròn mảnh|2|90|glass|#362c34|#e8f6ff
a5|Bờm tai mèo đen cute|2|120|catear|#1f1d26|#ff9ebb
a6|Bờm tai thỏ trắng mềm|2|125|bunny|#ffffff|#ffb3cc
a7|Vòng cổ ngọc trai|3|130|neck|#ffffff|#ffe6f0
a8|Khăn quàng len kem (Ấm)|3|140|scarf|#f7e7d4|#d9bfa3
a12|Choker ren đen quyến rũ|4|160|choker|#1c1b24|#ff5c8d
a13|Vòng cổ mặt trái tim|5|170|neck|#ffd475|#ff5c8d
a18|Khăn len hồng phấn (Ấm)|6|185|scarf|#ffc4dc|#ff85ad
a26|Khăn lụa đen sang trọng (Ấm)|8|260|scarf|#21202b|#ff6b9d
a27|Vương miện công chúa 👑|9|350|tiara|#ffd966|#ff5c8d
a29|Khăn voan cô dâu trắng 💍|10|450|veil|#ffffff|#ffe6f2`)
  };

  const BEAUTY = {
    lip:[["lip_mlbb","Hồng MLBB tự nhiên",0,"#ff84a4",.58],["l2","Đào chín ngọt",55,"#ff7f6e",.62],["l3","Đỏ cherry tươi",70,"#e63963",.68],["l4","Cam san hô",70,"#ff7259",.64],["l5","Hồng baby kẹo",65,"#ff94c4",.65],["l6","Đỏ rượu quyến rũ",95,"#9e1c3b",.74],["l7","Đỏ đất trầm",90,"#b8453e",.7],["l8","Hồng dâu sữa",75,"#ff6f9c",.66],["l9","Son bóng pha lê",120,"#ff5c8d",.76]],
    blush:[["bl_soft","Phấn đào nhẹ tự nhiên",0,"#ff9ab6",.28,"none"],["mb2","Má hồng baby",60,"#ff8cb8",.38,"none"],["mb3","Má hồng say rượu",85,"#ff6e96",.46,"drunk"],["mb4","Tàn nhang kiểu Hàn",95,"#ff94b2",.36,"freckle"],["mb5","Sticker trái tim má",105,"#ff8cb0",.36,"heart"],["mb6","Nhũ sao lấp lánh",115,"#ff9cc0",.36,"star"]],
    lens:[["ln_bluegray","Xanh xám long lanh ⭐",0,["#121f2e","#2c496b","#5b88b8","#9bc9f2","#e9f8ff"]],["ln2","Nâu sẫm mật ong",85,["#21100c","#4f291e","#874c37","#c98967","#f5c9a8"]],["ln3","Xám khói pha lê",95,["#1c1f26","#454c59","#7d8799","#bcc6d9","#f0f5ff"]],["ln4","Xanh đại dương",110,["#0c1e3b","#1e4a80","#3d82cc","#80c2ff","#d6f0ff"]],["ln5","Tím oải hương",115,["#221438","#4e2e78","#865cc2","#c2a3f0","#f0e3ff"]],["ln6","Hồng anh đào ngọt",120,["#361424","#7a2e4f","#c45a85","#f2a3c2","#ffe3ef"]]],
    nail:[["nl_pink","Hồng thạch tự nhiên",0,"#ff94b6"],["nl2","Trắng sữa ngọc trai",60,"#fff5f8"],["nl3","Đỏ cherry nổi bật",75,"#e6355c"],["nl4","Đen cá tính",80,"#24222c"],["nl5","Xanh xám đồng điệu",75,"#6e96bd"],["nl6","Tím pastel mộng mơ",80,"#b99cff"],["nl7","Cam đào tươi tắn",70,"#ff9475"],["nl8","Đỏ rượu quyến rũ",90,"#8c1a36"],["nl9","Xanh mint mát mắt",75,"#8ce6cf"],["nl10","Vàng champagne lấp lánh",95,"#f0d47a"]]
  };

  // MẶC ĐỊNH MẪU 1 HIME-CUT + AHOGE!
  const SALON_HAIR = `hr_hime|Đen Hime-Cut Tiểu Thư + Ahoge ⭐|0|1|#312f42|#1a1826|#0d0c14|hime|ngo
hr2|Đen dài sóng lơi • Mái ngố|80|1|#2b2938|#181722|#0f0e17|long|ngo
hr3|Đen buộc hai bên cute • Mái ngố|110|2|#2b2938|#181722|#0f0e17|twin|ngo
hr4|Đen đuôi ngựa cao • Mái thưa|115|2|#2b2938|#181722|#0f0e17|pony|thua
hr5|Đen Bob ngắn ngang vai • Mái ngố|120|2|#2b2938|#181722|#0f0e17|bob|ngo
hr6|Đen búi củ tỏi đôi • Mái ngố|130|2|#2b2938|#181722|#0f0e17|bun|ngo
hr7|Đen tết hai bím • Mái thưa|135|3|#2b2938|#181722|#0f0e17|braid|thua
hr8|Đen dài sóng • Mái bay tiểu thư|125|3|#2b2938|#181722|#0f0e17|long|bay
hr10|Đen ánh xanh dài • Mái ngố|160|4|#1f2c42|#111a2b|#0a0f1a|long|ngo
hr11|Nâu hạt dẻ dài sóng • Mái ngố|155|3|#5c3c2e|#3d251b|#291811|long|ngo
hr12|Nâu hạt dẻ Bob ngắn • Mái thưa|160|4|#5c3c2e|#3d251b|#291811|bob|thua
hr13|Nâu trà sữa dài sóng • Mái thưa|185|5|#9e7b63|#7a5b47|#5c4232|long|thua
hr15|Hồng Sakura dài sóng • Mái ngố|230|6|#ff9ec2|#e87aa4|#c75c85|long|ngo
hr16|Tím khói mộng mơ • Mái bay|245|7|#806b9e|#5a4875|#3c2e52|long|bay
hr17|Xám khói tây dài • Mái bay|265|8|#737887|#4e5361|#343842|straight|bay
hr18|Bạch kim thiên thần • Mái thưa|310|9|#fff5eb|#e6d7c8|#c9b8a7|long|thua
hr19|Đen Hime-Cut Cô Dâu 💍|320|10|#312f42|#1a1826|#0d0c14|hime|ngo`.trim().split("\n").map(l=>{const p=l.split("|");return{id:p[0],name:p[1],price:+p[2],lv:+p[3],c0:p[4],c1:p[5],c2:p[6],bk:p[7],fg:p[8]};});

  const GIFTS=[
    {id:"gf_flower",name:"Bó hoa Tường Vi hồng",price:120,lv:1,aff:26,tru:5,moo:22,c1:"#ff7aa8",c2:"#9ee09e",msg:"Áaa hoa tường vi!! {bSelf} mê loài hoa này nhất luôn, cảm ơn {bCall} nha!"},
    {id:"gf_tulip",name:"Bó Tulip kem pastel",price:135,lv:2,aff:28,tru:6,moo:24,c1:"#ffd180",c2:"#7ec47a",msg:"Tulip đẹp muốn xỉu luôn á! Cắm ngay lên bàn phòng nha!"},
    {id:"gf_plush",name:"Gấu bông Thỏ Trắng",price:160,lv:2,aff:32,tru:6,moo:28,c1:"#ffffff",c2:"#ff9ebb",msg:"Mềm ơi là mềm!! Tối nay {bSelf} ôm bé thỏ này ngủ thay {bCall} nha~"},
    {id:"gf_perf",name:"Nước hoa Đào Nhài",price:210,lv:4,aff:36,tru:8,moo:28,c1:"#ffc2d4",c2:"#ffd966",msg:"Đúng mùi đào hoa nhài ruột của {bSelf} luôn!! Xịt lên tóc cho {bCall} ngửi nè!"},
    {id:"gf_scarf",name:"Khăn len đôi ấm áp",price:190,lv:4,aff:36,tru:9,moo:26,c1:"#f7e7d4",c2:"#ff7aa8",msg:"Mùa đông lạnh quàng khăn này ấm sực luôn… cảm ơn {bCall}!"},
    {id:"gf_shirt",name:"Áo sơ mi trắng rộng của anh",price:260,lv:7,aff:44,tru:10,moo:30,c1:"#f7faff",c2:"#cbd8eb",unlockItem:"t25",msg:"Cho em mặc áo của anh thật á?! Thơm mùi anh thích muốn xỉu luôn!"},
    {id:"gf_neck",name:"Dây chuyền mặt Trái tim",price:320,lv:6,aff:48,tru:12,moo:32,c1:"#ffd966",c2:"#ff5c8d",unlockItem:"a13",msg:"Lấp lánh quá đi mất… em đeo lên cổ rồi không tháo ra đâu nha!"},
    {id:"gf_ring",name:"Cặp Nhẫn Bạc Đính Ước",price:520,lv:8,aff:65,tru:15,moo:40,c1:"#e6f2ff",c2:"#ff7aa8",msg:"Anh đeo vào ngón tay cho em đi… từ nay em chính thức bị anh khóa chặt rồi nhé!"}
  ];

  // 20 THÚ CƯNG
  const PET_BREEDS=`cat_aln|Mèo Anh lông ngắn|cat|180|#9ea4b2|#d9dde6|#e6a535
cat_bt|Mèo Ba Tư bông xù|cat|260|#fff2e6|#e6cfba|#5ea361
cat_xm|Mèo Xiêm mặt đen|cat|210|#f0e2cc|#3d302c|#4ea3eb
cat_mc|Mèo Munchkin chân ngắn|cat|250|#f5d2b3|#fff7ee|#4a372f
cat_rd|Mèo Ragdoll xinh xắn|cat|270|#faf4ed|#705c53|#59b2f5
cat_mn|Mèo Maine Coon oai vệ|cat|290|#857870|#d9cfc8|#d6a03c
cat_tt|Mèo Tam thể may mắn|cat|160|#fff8f0|#e8863c|#548041
cat_mp|Mèo Mướp vàng cam|cat|140|#f0a454|#fff0dc|#4c8a47
cat_dn|Mèo Đen tuyền bí ẩn|cat|190|#262530|#424052|#f2c94c
cat_tr|Mèo Trắng mắt xanh|cat|200|#ffffff|#ffe0ec|#4ea8eb
dog_cg|Corgi mông đào|dog|240|#e89c4d|#ffffff|#36241c
dog_sb|Shiba Inu cười tươi|dog|260|#e8a254|#fff6eb|#2e1f18
dog_pd|Poodle nâu xoăn|dog|220|#b57348|#d99c71|#2b1c16
dog_pm|Pomeranian bông nhỏ|dog|240|#ffdcb0|#fff7eb|#2e1f19
dog_hk|Husky ngáo mắt xanh|dog|280|#6c7382|#ffffff|#5ebaff
dog_gd|Golden Retriever hiền|dog|250|#e8be72|#fff0cf|#3b281e
dog_sm|Samoyed tuyết trắng|dog|290|#ffffff|#eef5fc|#2b2220
dog_ch|Chihuahua bé xíu|dog|180|#e6c39c|#fff3e3|#2b1d17
dog_bg|Beagle tai dài|dog|220|#c7854c|#ffffff|#36241c
dog_dc|Dachshund xúc xích|dog|230|#8c5234|#d9a482|#2b1c16`.trim().split("\n").map(l=>{const p=l.split("|");return{id:p[0],name:p[1],type:p[2],price:+p[3],c1:p[4],c2:p[5],eye:p[6]};});
  const PET_ITEMS=[{id:"pi1",name:"Pate cá hồi tươi",type:"food",price:35,hun:32,hap:16,bond:4,c1:"#ff8c75",c2:"#e0e6ef"},{id:"pi2",name:"Hạt dinh dưỡng",type:"food",price:30,hun:28,hap:12,bond:3,c1:"#b57f50",c2:"#f5ebd6"},{id:"pi3",name:"Súp thưởng Churu",type:"food",price:25,hun:18,hap:24,bond:5,c1:"#ff9ebb",c2:"#fff0f5"},{id:"pi4",name:"Xương gặm sữa",type:"food",price:28,hun:22,hap:18,bond:4,c1:"#fff8eb",c2:"#e6d2b5"},{id:"pi5",name:"Cần câu lông vũ",type:"toy",price:45,hun:0,hap:28,bond:6,c1:"#ff6b9d",c2:"#ffd452"},{id:"pi6",name:"Bóng len sắc màu",type:"toy",price:35,hun:0,hap:24,bond:5,c1:"#8cb8ff",c2:"#ff9ebb"},{id:"pi7",name:"Chuột bông chít chít",type:"toy",price:40,hun:0,hap:26,bond:5,c1:"#b8bdc9",c2:"#ff9ebb"},{id:"pi8",name:"Sữa tắm bọt thơm",type:"bath",price:38,hun:0,hap:20,bond:5,c1:"#a8e6ff",c2:"#fff"}];
  function svgPetThumb(p){const isC=p.type==="cat",ea=isC?`<path d="M26 42 L22 18 L44 30 Z M74 42 L78 18 L56 30 Z" fill="${p.c1}" stroke="#2e2428" stroke-width="2.5"/><path d="M29 38 L27 25 L39 32 Z M71 38 L73 25 L61 32 Z" fill="#ffb8cc"/>`:`<ellipse cx="22" cy="44" rx="10" ry="18" transform="rotate(14 22 44)" fill="${p.c1}" stroke="#2e2428" stroke-width="2.5"/><ellipse cx="78" cy="44" rx="10" ry="18" transform="rotate(-14 78 44)" fill="${p.c1}" stroke="#2e2428" stroke-width="2.5"/>`;return`<ellipse cx="50" cy="89" rx="26" ry="6" fill="rgba(0,0,0,.15)"/><path d="M72 78 Q92 66 86 48" fill="none" stroke="${p.c1}" stroke-width="7" stroke-linecap="round"/><ellipse cx="50" cy="72" rx="22" ry="18" fill="${p.c1}" stroke="#2e2428" stroke-width="2.5"/><ellipse cx="50" cy="75" rx="12" ry="11" fill="${p.c2}" opacity=".85"/>${ea}<circle cx="50" cy="45" r="24" fill="${p.c1}" stroke="#2e2428" stroke-width="2.5"/><ellipse cx="50" cy="52" rx="13" ry="9" fill="${p.c2}" opacity=".75"/><circle cx="40" cy="43" r="4.2" fill="${p.eye}"/><circle cx="38.8" cy="41.6" r="1.4" fill="#fff"/><circle cx="60" cy="43" r="4.2" fill="${p.eye}"/><circle cx="58.8" cy="41.6" r="1.4" fill="#fff"/><ellipse cx="33" cy="50" rx="4" ry="2.2" fill="#ff8eb2" opacity=".6"/><ellipse cx="67" cy="50" rx="4" ry="2.2" fill="#ff8eb2" opacity=".6"/><polygon points="47,49 53,49 50,52" fill="#ff6b8b"/><path d="M44 54 Q47 58 50 54 Q53 58 56 54" fill="none" stroke="#36262a" stroke-width="2" stroke-linecap="round"/>`;}

  // 15 ĐỊA ĐIỂM CÓ HOẠT HỌA SVG ĐỘNG (MÂY TRÔI, SỨA BƠI, ĐÈN CHIẾU PHIM, SÓNG BIỂN, ÁNH SAO NHẤP NHÁY...)
  const LOCATIONS=[
    {id:"milktea",name:"Quán Trà Sữa",dist:"Ăn uống",lv:1,tru:0,aff:0,fee:15,slots:[0,1,2,3],bg:["#fff4e6","#f7dec0","#e8c19e"],sc:"cafe",spots:[{x:"7%",y:"44%",txt:"🧋 Quầy pha chế",fn:"mg_boba"},{x:"68%",y:"46%",txt:"🪟 Ngồi cửa sổ",fn:"spot"}],lines:["Quán này pha trân châu đường đen dẻo thơm ngon cực!","Ngồi góc cửa sổ ngắm phố thích ghê á~"]},
    {id:"bakery",name:"Tiệm Bánh Ngọt",dist:"Ăn uống",lv:2,tru:15,aff:80,fee:20,slots:[0,1,2],bg:["#fff0f5","#ffd9e8","#f2bad2"],sc:"bakery",spots:[{x:"66%",y:"44%",txt:"🍰 Tủ bánh kem",fn:"open_food"}],lines:["Mùi bơ nướng với vani trong tiệm làm {bSelf} đói bụng quá!"]},
    {id:"park",name:"Công Viên Xanh",dist:"Vui chơi",lv:2,tru:15,aff:80,fee:0,slots:[0,1,2],bg:["#dff4ff","#c2e8ff","#a3e0b8"],sc:"park",spots:[{x:"64%",y:"40%",txt:"🎡 Vòng quay",fn:"spot"},{x:"8%",y:"48%",txt:"🪑 Ghế đá",fn:"spot"}],lines:["Gió công viên mát rượi luôn! Đi dạo một vòng cho thoáng nha."]},
    {id:"salon",name:"Tiệm Cắt Tóc (Salon)",dist:"Làm đẹp",lv:2,tru:15,aff:80,fee:0,slots:[0,1,2],bg:["#fcf0fa","#f0d8f2","#dfb9e6"],sc:"salon",special:"salon",spots:[{x:"66%",y:"42%",txt:"💇‍♀️ Chọn kiểu tóc",fn:"open_salon"}],lines:["Đến Salon rồi! Hôm nay {bCall} muốn {bSelf} để kiểu tóc gì đây?"]},
    {id:"book",name:"Hiệu Sách Yên Tĩnh",dist:"Thư giãn",lv:2,tru:15,aff:80,fee:0,slots:[0,1,2],bg:["#f5eee0","#e6d7bd","#d4bfa0"],sc:"book",spots:[{x:"68%",y:"42%",txt:"📚 Kệ truyện",fn:"spot"}],lines:["Suỵt, nói nhỏ thôi nhé! Khu truyện tranh nằm ngay dãy này nè."]},
    {id:"petshop",name:"Cửa Hàng Thú Cưng",dist:"Đặc biệt",lv:2,tru:18,aff:90,fee:15,slots:[0,1,2],bg:["#fff4e6","#fde0c2","#efc8a0"],sc:"cafe",spots:[{x:"64%",y:"45%",txt:"🐾 Ngắm mèo cún",fn:"open_pets"}],lines:["Ôi nhìn mấy bé mèo chân ngắn trong tủ kính kìa, cưng muốn xỉu!"]},
    {id:"flower",name:"Vườn Hoa Tường Vi",dist:"Thư giãn",lv:2,tru:18,aff:100,fee:20,slots:[0,1,2],bg:["#eafbe4","#d0f0c4","#ffd6e8"],sc:"park",spots:[{x:"66%",y:"46%",txt:"🌷 Chụp ảnh hoa",fn:"do_snap"}],lines:["Hoa tulip với tường vi nở rực luôn nè! Chụp cho {bSelf} một tấm đi!"]},
    {id:"arcade",name:"Khu Trò Chơi Arcade",dist:"Vui chơi",lv:3,tru:24,aff:150,fee:30,slots:[1,2,3],bg:["#21173b","#35205c","#160f29"],sc:"arcade",spots:[{x:"64%",y:"42%",txt:"🧸 Máy gắp thú",fn:"mg_claw"}],lines:["Đèn màu nhấp nháy vui quá! Ra gắp con gấu trắng kia đi!!"]},
    {id:"cinema",name:"Rạp Chiếu Phim",dist:"Giải trí",lv:3,tru:26,aff:180,fee:50,slots:[1,2,3],bg:["#161326","#271f42","#100d1c"],sc:"cinema",special:"cinema",spots:[{x:"64%",y:"42%",txt:"🎬 Chọn phim xem",fn:"open_cinema"}],lines:["Mua thêm bắp rang caramel nha {bCall}~ Rạp sắp tắt đèn rồi!"]},
    {id:"aquarium",name:"Thủy Cung Đại Dương",dist:"Khám phá",lv:4,tru:35,aff:260,fee:65,slots:[0,1,2],bg:["#0d2a45","#154b75","#1c689c"],sc:"aqua",spots:[{x:"66%",y:"42%",txt:"🪼 Bể sứa phát sáng",fn:"spot"}],lines:["Ánh nước xanh phản chiếu lung linh như cổ tích vậy…"]},
    {id:"mall",name:"Trung Tâm Thương Mại",dist:"Mua sắm",lv:3,tru:28,aff:180,fee:0,slots:[0,1,2,3],bg:["#f3efff","#e0d6ff","#cec0fa"],sc:"arcade",spots:[{x:"66%",y:"42%",txt:"🧸 Gắp thú TTTM",fn:"mg_claw"},{x:"8%",y:"45%",txt:"🎁 Tiệm Quà",fn:"open_gifts"}],lines:["Điều hòa mát lạnh luôn! Vào tiệm quà hoặc gắp thú đi {bCall}!"]},
    {id:"westlake",name:"Hồ Tây Hoàng Hôn",dist:"Hẹn hò",lv:4,tru:42,aff:320,fee:0,slots:[2,3],bg:["#ffcbb0","#ff9482","#634385"],sc:"beach",spots:[{x:"66%",y:"44%",txt:"🌅 Ngắm mặt hồ",fn:"spot"}],lines:["Hoàng hôn Hồ Tây nhuộm tím đẹp quá trời… đứng sát chắn gió cho {bSelf} nha."]},
    {id:"beach",name:"Bãi Biển Xanh",dist:"Thư giãn",lv:5,tru:55,aff:480,fee:80,slots:[0,1,2,3],bg:["#9ce3ff","#6cccf7","#ffe8b8"],sc:"beach",spots:[{x:"68%",y:"46%",txt:"🐚 Dạo bờ cát",fn:"spot"}],lines:["Sóng biển mát lạnh luôn! Đừng té nước ướt tóc của {bSelf} nha!"]},
    {id:"rooftop",name:"Sân Thượng Đêm Sao",dist:"Hẹn hò",lv:6,tru:65,aff:700,fee:0,slots:[2,3],bg:["#121730","#202952","#363870"],sc:"night",spots:[{x:"66%",y:"40%",txt:"✨ Ngắm sao đêm",fn:"spot"}],lines:["Trên cao yên tĩnh chỉ có gió và hai đứa mình thôi…"]},
    {id:"bongroom",name:"Phòng Riêng Của Bông",dist:"Riêng tư",lv:7,tru:75,aff:1100,fee:0,slots:[0,1,2,3],bg:["#fff0f6","#ffd9e8","#f5bed5"],sc:"room",spots:[{x:"66%",y:"42%",txt:"🛏️ Góc giường êm",fn:"open_intimate"},{x:"8%",y:"46%",txt:"🎁 Kệ Quà & Tủ",fn:"open_gifts"}],lines:["Phòng riêng của em chỉ mở cho mình anh bước vào thôi đấy, anh yêu~"]}
  ];

  // HOẠT HỌA SVG ĐỘNG CHO TỪNG ĐỊA ĐIỂM
  function svgLocArt(loc) {
    const g = `<defs><linearGradient id="bg_${loc.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${loc.bg[0]}"/><stop offset="60%" stop-color="${loc.bg[1]}"/><stop offset="100%" stop-color="${loc.bg[2]}"/></linearGradient></defs><rect width="400" height="395" fill="url(#bg_${loc.id})"/>`;
    let d = "";
    if (loc.sc === "cafe" || loc.sc === "bakery") {
      d = `<rect x="0" y="255" width="400" height="140" fill="rgba(165,110,75,.18)"/><rect x="18" y="65" width="125" height="96" rx="8" fill="#d9f2ff" stroke="#8c6248" stroke-width="4"/><g opacity=".65"><circle cx="46" cy="95" r="14" fill="#fff"><animate attributeName="cx" values="42;95;42" dur="14s" repeatCount="indefinite"/></circle></g><line x1="80" y1="65" x2="80" y2="161" stroke="#8c6248" stroke-width="2.5"/><rect x="255" y="72" width="126" height="68" rx="6" fill="#3a2822" stroke="#c99c72" stroke-width="2"/><text x="270" y="100" font-size="11" fill="#ffd9a8" font-weight="bold">MENU QUÁN</text><text x="270" y="120" font-size="9.5" fill="#fff">• Trân châu đ.đen</text><rect x="0" y="248" width="400" height="12" fill="#b88258"/>`;
    } else if (loc.sc === "aqua") {
      d = `<path d="M0 110 Q200 20 400 110 L400 395 L0 395 Z" fill="rgba(12,65,110,.35)"/><g opacity=".72"><ellipse cx="75" cy="145" rx="14" ry="9" fill="rgba(255,180,235,.75)"><animate attributeName="cy" values="145;118;145" dur="4.5s" repeatCount="indefinite"/></ellipse><ellipse cx="325" cy="120" rx="16" ry="10" fill="rgba(150,230,255,.78)"><animate attributeName="cy" values="120;150;120" dur="5.2s" repeatCount="indefinite"/></ellipse><circle cx="130" cy="240" r="4" fill="rgba(255,255,255,.5)"><animate attributeName="cy" values="280;70" dur="4s" repeatCount="indefinite"/></circle><circle cx="290" cy="220" r="3" fill="rgba(255,255,255,.45)"><animate attributeName="cy" values="300;60" dur="3.4s" repeatCount="indefinite"/></circle></g>`;
    } else if (loc.sc === "cinema") {
      d = `<rect x="42" y="28" width="316" height="118" rx="6" fill="rgba(255,248,225,.14)" stroke="rgba(255,255,255,.22)" stroke-width="2"/><polygon points="200,395 42,146 358,146" fill="rgba(255,240,200,.08)"><animate attributeName="opacity" values="0.06;0.14;0.06" dur="2.8s" repeatCount="indefinite"/></polygon><g fill="#5c162b"><rect x="18" y="310" width="66" height="85" rx="12"/><rect x="96" y="310" width="66" height="85" rx="12"/><rect x="238" y="310" width="66" height="85" rx="12"/><rect x="316" y="310" width="66" height="85" rx="12"/></g>`;
    } else if (loc.sc === "room") {
      d = `<rect x="24" y="54" width="108" height="112" rx="10" fill="#eef8ff" stroke="#f5b8cf" stroke-width="3"/><line x1="78" y1="54" x2="78" y2="166" stroke="#f5b8cf" stroke-width="2"/><path d="M0 30 Q100 58 200 32 T400 30" fill="none" stroke="#ffd975" stroke-width="2"/><g fill="#fff3b0"><circle cx="70" cy="44" r="3.8"><animate attributeName="opacity" values=".4;1;.4" dur="2s" repeatCount="indefinite"/></circle><circle cx="200" cy="42" r="3.8"><animate attributeName="opacity" values="1;.4;1" dur="2.2s" repeatCount="indefinite"/></circle><circle cx="330" cy="44" r="3.8"><animate attributeName="opacity" values=".4;1;.4" dur="1.8s" repeatCount="indefinite"/></circle></g><rect x="20" y="295" width="360" height="100" rx="14" fill="#ffc4dc" opacity=".55"/>`;
    } else if (loc.sc === "park") {
      d = `<circle cx="330" cy="64" r="28" fill="#fff2a6" opacity=".88"/><g transform="translate(295,145)"><circle r="56" fill="none" stroke="rgba(255,120,165,.45)" stroke-width="3"/><line x1="-56" y1="0" x2="56" y2="0" stroke="rgba(255,120,165,.3)" stroke-width="2"/><line x1="0" y1="-56" x2="0" y2="56" stroke="rgba(255,120,165,.3)" stroke-width="2"/><animateTransform attributeName="transform" type="rotate" from="0 295 145" to="360 295 145" dur="26s" repeatCount="indefinite" additive="sum"/></g><rect x="0" y="290" width="400" height="105" fill="#9cd98e" opacity=".45"/>`;
    } else if (loc.sc === "beach") {
      d = `<circle cx="200" cy="175" r="46" fill="rgba(255,220,145,.78)"/><rect x="0" y="235" width="400" height="75" fill="rgba(75,165,225,.35)"/><path d="M0 245 Q50 238 100 245 T200 245 T300 245 T400 245" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2.5"><animateTransform attributeName="transform" type="translate" values="0,0; -30,2; 0,0" dur="3.6s" repeatCount="indefinite"/></path><rect x="0" y="305" width="400" height="90" fill="#f7dfa8" opacity=".62"/>`;
    } else if (loc.sc === "arcade") {
      d = `<rect x="26" y="88" width="94" height="150" rx="8" fill="#3a2861" stroke="#ff7aa8" stroke-width="2.5"><animate attributeName="stroke" values="#ff7aa8;#68d8ff;#ff7aa8" dur="2.2s" repeatCount="indefinite"/></rect><rect x="280" y="88" width="94" height="150" rx="8" fill="#3a2861" stroke="#68d8ff" stroke-width="2.5"><animate attributeName="stroke" values="#68d8ff;#ff7aa8;#68d8ff" dur="2.2s" repeatCount="indefinite"/></rect>`;
    } else if (loc.sc === "salon") {
      d = `<rect x="44" y="68" width="98" height="136" rx="14" fill="#e6f5ff" stroke="#d9a6c4" stroke-width="4"/><rect x="258" y="68" width="98" height="136" rx="14" fill="#e6f5ff" stroke="#d9a6c4" stroke-width="4"/>`;
    } else {
      d = `<g fill="#fff"><circle cx="64" cy="70" r="3"><animate attributeName="opacity" values=".3;1;.3" dur="2.1s" repeatCount="indefinite"/></circle><circle cx="270" cy="54" r="3.2"><animate attributeName="opacity" values="1;.3;1" dur="2.5s" repeatCount="indefinite"/></circle><circle cx="345" cy="96" r="2.6"><animate attributeName="opacity" values=".2;1;.2" dur="1.7s" repeatCount="indefinite"/></circle></g><rect x="0" y="275" width="400" height="120" fill="rgba(20,16,38,.38)"/>`;
    }
    return g + d;
  }

  EV.World = { svgFoodArt, svgWearArt, FOOD_CATS, FOODS, BOY_OUTFITS, FACE_MASKS, buildFittedSvg, WARDROBE, BEAUTY, SALON_HAIR, GIFTS, PET_BREEDS, PET_ITEMS, LOCATIONS, svgLocArt, svgPetThumb };
})();
