(() => {
  window.EV = window.EV || {};
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // KHO DỮ LIỆU ĐÃ DUYỆT CỦA 4 NPC NỮ PHỤ
  const NPC_MODELS = {
    khahan: {
      name:"Lâm Khả Hân", skin:"url(#skinFair)", eyeG:"url(#eyeDarkBrown)", cheek:"url(#cheekCoral)", lip:"#d96e62", scale:1.0,
      faceD:"M163 93 C163 65,177 54,200 54 C223 54,237 65,237 93 C237 113,233 128,223 139 C213 149,206 153,200 153 C194 153,187 149,177 139 C167 128,163 113,163 93 Z",
      earY:112, noseY:124, mouthY:136.5, browY:94.5,
      eyeL:"M166 111 C171 102.5,186 103.5,191 113 C186 120.5,171 120.5,166 111 Z", upL:"M164.5 111 C171 102,186 103,191.5 113",
      eyeR:"M209 113 C214 103.5,229 102.5,234 111 C229 120.5,214 120.5,209 113 Z", upR:"M208.5 113 C214 103,229 102,235.5 111",
      eyeCxL:178.5, eyeCxR:221.5, eyeCy:111.8, eyeRx:7.8, eyeRy:8.4,
      liner:"", mole:`<circle cx="212" cy="143" r="1.15" fill="#4f2c22"/>`,
      backHair:`<path d="M144 96 C122 142,138 190,118 238 C104 276,128 318,116 364 C112 384,122 406,138 418 C148 398,158 410,169 420 C180 400,192 414,200 412 C208 414,220 400,231 420 C242 410,252 398,262 418 C278 406,288 384,284 364 C272 318,296 276,282 238 C262 190,278 142,256 96 C248 48,224 38,200 38 C176 38,152 48,144 96 Z" fill="url(#hairChestBack)" stroke="#2b160e" stroke-width="1.5"/><path d="M132 182 C146 210,122 248,136 288 C148 320,124 358,134 396 M268 182 C254 210,278 248,264 288 C252 320,276 358,266 396" fill="none" stroke="#8f5b46" stroke-width="2.4" stroke-linecap="round" opacity=".52"/>`,
      frontHair:`<path d="M148 102 C145 60,168 39,200 39 C232 39,255 60,252 102 C255 138,244 176,252 216 C236 196,236 164,237 132 C239 108,236 86,204 72 C200 70,198 62,199 56 C198 62,195 70,192 73 C163 86,161 108,163 132 C164 164,164 196,148 216 C156 176,145 138,148 102 Z" fill="url(#hairChestnut)" stroke="#2b160e" stroke-width="1.45"/><path d="M199 56 C188 78,168 88,158 112 C154 128,162 152,155 170 M201 56 C212 78,232 88,242 112 C246 128,238 152,245 170" fill="none" stroke="#361c12" stroke-width="1.5" stroke-linecap="round"/><path d="M164 70 C176 62,188 62,196 68 M204 68 C212 62,224 62,236 70" fill="none" stroke="#b3785f" stroke-width="2.8" stroke-linecap="round" opacity=".68"/>`,
      bodyHtml:`<path d="M168 332 C164 378,167 416,173 446 C171 478,173 514,177 548 L190 548 C194 514,196 478,193 446 C196 416,197 378,196 336 Z" fill="url(#skinFair)" stroke="#9b7078" stroke-width="1.15"/><path d="M232 332 C236 378,233 416,227 446 C229 478,227 514,223 548 L210 548 C206 514,204 478,207 446 C204 416,203 378,204 336 Z" fill="url(#skinFair)" stroke="#9b7078" stroke-width="1.15"/><path d="M174 538 L192 538 L192 577 Q181 582 171 576 Z M208 538 L226 538 L229 576 Q219 582 208 577 Z" fill="#6e1d30" stroke="#360c16" stroke-width="1.25"/><path d="M191.5 142 L191.5 159 C179 161,163 166,156 174 C145 202,141 232,143 262 L149 306 C149 314,158 315,159 306 L156 256 C156 234,159 212,163 196 L165 228 L235 228 L237 196 C241 212,244 234,244 256 L241 306 C242 315,251 314,251 306 L257 262 C259 232,255 202,244 174 C237 166,221 161,208.5 159 L208.5 142 Z" fill="url(#skinFair)" stroke="#9b7078" stroke-width="1.15"/><path d="M191.5 145 Q200 156 208.5 145 L208.5 153 Q200 160 191.5 153 Z" fill="#dfb3a8" opacity=".68"/><path d="M174 172 Q187 176 196 173 M226 172 Q213 176 204 173" fill="none" stroke="#dcb3aa" stroke-width="1.1" stroke-linecap="round"/><path d="M161 190 Q200 206 239 190 L236 226 L226 254 L250 368 Q200 380 150 368 L174 254 L164 226 Z" fill="#fff7f0" stroke="#7d5c50" stroke-width="1.35"/><path d="M160 186 Q200 204 240 186 L240 197 Q200 215 160 197 Z" fill="#9c2944" stroke="#4d1220" stroke-width="1.2"/><path d="M186 164 L196 196 M214 164 L204 196" stroke="#9c2944" stroke-width="3.2" stroke-linecap="round"/><path d="M174 254 Q200 262 226 254" fill="none" stroke="#9c2944" stroke-width="3.5"/><circle cx="159" cy="134" r="2.6" fill="#fff6e0" stroke="#c99c54" stroke-width=".9"/><circle cx="241" cy="134" r="2.6" fill="#fff6e0" stroke="#c99c54" stroke-width=".9"/>`
    },
    baongoc: {
      name:"Trần Bảo Ngọc", skin:"url(#skinWarm)", eyeG:"url(#eyeEmerald)", cheek:"url(#cheekPink)", lip:"#ff7aa2", scale:0.89,
      faceD:"M156 102 C156 71,174 58,200 58 C226 58,244 71,244 102 C244 123,236 136,223 143 C213 148,206 149,200 149 C194 149,187 148,177 143 C164 136,156 123,156 102 Z",
      earY:116, noseY:126, mouthY:136.5, browY:98,
      eyeL:"M164 115 C167 101,187 101,191 115 C189 128,167 128,164 115 Z", upL:"M162.5 114.5 C167 100.5,187 100.5,191.5 114.5",
      eyeR:"M209 115 C213 101,233 101,236 115 C233 128,211 128,209 115 Z", upR:"M208.5 114.5 C213 100.5,233 100.5,237.5 114.5",
      eyeCxL:178, eyeCxR:222, eyeCy:115.5, eyeRx:8.8, eyeRy:9.6, liner:"", mole:"",
      backHair:`<path d="M143 98 C131 144,132 194,146 220 Q200 230 254 220 C268 194,269 144,257 98 C246 50,223 40,200 40 C177 40,154 50,143 98 Z" fill="url(#hairBlondeBack)" stroke="#8c5f2b" stroke-width="1.45"/><path d="M137 176 C127 198,131 226,143 238 M263 176 C273 198,269 226,257 238" fill="none" stroke="#c28e48" stroke-width="5" stroke-linecap="round"/>`,
      frontHair:`<path d="M146 102 C144 60,168 41,200 41 C232 41,256 60,254 102 C253 134,248 166,239 190 C237 158,239 124,236 98 Q220 92 212 99 Q200 86 188 99 Q180 92 164 98 C161 124,163 158,161 190 C152 166,147 134,146 102 Z" fill="url(#hairHoneyBlonde)" stroke="#8c5f2b" stroke-width="1.4"/><path d="M152 76 Q200 46 248 76" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round"/><g transform="translate(166,64) rotate(-22)"><path d="M0 0 L-12 -7 L-9 6 Z M0 0 L12 -7 L9 6 Z" fill="#ffffff" stroke="#d49eb3" stroke-width="1.2"/><circle r="3" fill="#ff9ebb"/></g><path d="M172 74 Q186 68 196 72 M205 72 Q216 68 230 74" fill="none" stroke="#fff3cf" stroke-width="2.6" stroke-linecap="round" opacity=".78"/>`,
      bodyHtml:`<path d="M168 332 C164 378,167 416,173 446 C171 478,173 514,177 554 L190 554 C194 514,196 478,193 446 C196 416,197 378,196 336 Z" fill="url(#skinWarm)" stroke="#9b7078" stroke-width="1.15"/><path d="M232 332 C236 378,233 416,227 446 C229 478,227 514,223 554 L210 554 C206 514,204 478,207 446 C204 416,203 378,204 336 Z" fill="url(#skinWarm)" stroke="#9b7078" stroke-width="1.15"/><path d="M174 550 Q183 556 191 550 L192 577 Q181 582 170 576 Z M226 550 Q217 556 209 550 L208 577 Q219 582 230 576 Z" fill="#ffffff" stroke="#b59ea8" stroke-width="1.25"/><path d="M191 142 L191 162 L166 172 L234 172 L209 162 L209 142 Z" fill="url(#skinWarm)" stroke="#9b7078" stroke-width="1.15"/><path d="M191 145 Q200 154 209 145 L209 152 Q200 159 191 152 Z" fill="#dfb3a8" opacity=".68"/><path d="M159 172 Q178 164 191 164 Q200 172 209 164 Q222 164 241 172 C243 196,240 220,232 238 L226 254 L258 362 Q200 376 142 362 L174 254 L168 238 C160 220,157 196,159 172 Z" fill="#ffffff" stroke="#b59ea8" stroke-width="1.4"/><path d="M182 165 Q190 183 200 174 Q210 183 218 165" fill="#fff8fa" stroke="#c9aeb9" stroke-width="1.2"/><path d="M200 176 L193 187 M200 176 L207 187" stroke="#ff9ebb" stroke-width="2.4" stroke-linecap="round"/><circle cx="200" cy="175" r="2.6" fill="#ff7aa8"/><path d="M173 253 Q200 260 227 253" fill="none" stroke="#ffd1e0" stroke-width="4.5" stroke-linecap="round"/><path d="M144 354 Q158 362 172 356 Q186 364 200 357 Q214 364 228 356 Q242 362 256 354" fill="none" stroke="#d4c0c9" stroke-width="1.5"/><path d="M150 202 C143 230,141 260,146 292 C146 304,155 307,157 296 L156 250 C156 230,158 214,161 204 Z" fill="url(#skinWarm)" stroke="#9b7078" stroke-width="1.15"/><path d="M159 172 C145 182,141 198,155 205 L163 184 Z" fill="#ffffff" stroke="#b59ea8" stroke-width="1.3"/><path d="M250 202 C257 230,259 260,254 292 C254 304,245 307,243 296 L244 250 C244 230,242 214,239 204 Z" fill="url(#skinWarm)" stroke="#9b7078" stroke-width="1.15"/><path d="M241 172 C255 182,259 198,245 205 L237 184 Z" fill="#ffffff" stroke="#b59ea8" stroke-width="1.3"/>`
    },
    thanhhang: {
      name:"Đỗ Thanh Hằng", skin:"url(#skinFair)", eyeG:"url(#eyeAmethyst)", cheek:"url(#cheekPink)", lip:"#c94b78", scale:1.03,
      faceD:"M163 91 C163 63,178 52,200 52 C222 52,237 63,237 91 C237 110,235 123,225 137 C216 149,207 154,200 154 C193 154,184 149,175 137 C165 123,163 110,163 91 Z",
      earY:110, noseY:125, mouthY:138, browY:94.5,
      eyeL:"M165 112 C171 104.5,186 105,191 113 C186 119.5,171 119.5,165 112 Z", upL:"M162.5 111.5 C170 103.8,186 104.2,191.5 113",
      eyeR:"M209 113 C214 105,229 104.5,235 112 C229 119.5,214 119.5,209 113 Z", upR:"M208.5 113 C214 104.2,230 103.8,237.5 111.5",
      eyeCxL:178.5, eyeCxR:221.5, eyeCy:112.5, eyeRx:7.4, eyeRy:7.8,
      liner:`<path d="M162.5 111.5 L157 108 M237.5 111.5 L243 108" stroke="#2c1d3d" stroke-width="1.8" stroke-linecap="round"/>`,
      mole:`<circle cx="167" cy="122" r="1.15" fill="#4f3654"/><line x1="158" y1="125" x2="158" y2="140" stroke="#f5d178" stroke-width="1.3"/><polygon points="158,139 161,144 158,149 155,144" fill="#d9c2ff" stroke="#7d5cb8" stroke-width=".7"/><line x1="242" y1="125" x2="242" y2="140" stroke="#f5d178" stroke-width="1.3"/><polygon points="242,139 245,144 242,149 239,144" fill="#d9c2ff" stroke="#7d5cb8" stroke-width=".7"/>`,
      backHair:`<ellipse cx="200" cy="36" rx="28" ry="22" fill="url(#hairSilverBack)" stroke="#625580" stroke-width="1.45"/><path d="M182 32 Q200 22 218 32" fill="none" stroke="#e5dcf5" stroke-width="2" opacity=".75"/><line x1="170" y1="42" x2="234" y2="26" stroke="#ffe680" stroke-width="2.4" stroke-linecap="round"/><circle cx="236" cy="25.5" r="4" fill="#b388ff" stroke="#ffe680" stroke-width="1.1"/><path d="M174 128 C168 148,166 168,172 178 M226 128 C232 148,234 168,228 178" fill="none" stroke="#8778a6" stroke-width="3" stroke-linecap="round" opacity=".65"/>`,
      frontHair:`<path d="M156 98 C154 60,174 42,200 42 C226 42,246 60,244 98 C243 110,241 116,238 122 C239 98,232 76,198 68 C184 74,174 86,164 114 C162 138,165 162,154 184 C146 166,154 126,156 98 Z" fill="url(#hairSilverLav)" stroke="#625580" stroke-width="1.4"/><path d="M198 68 C210 78,226 86,240 100 M170 64 C184 56,198 56,212 62" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".78"/>`,
      bodyHtml:`<path d="M168 332 C164 378,167 416,173 446 C171 478,173 514,177 548 L190 548 C194 514,196 478,193 446 C196 416,197 378,196 336 Z" fill="url(#skinFair)" stroke="#9b7078" stroke-width="1.15"/><path d="M232 332 C236 378,233 416,227 446 C229 478,227 514,223 548 L210 548 C206 514,204 478,207 446 C204 416,203 378,204 336 Z" fill="url(#skinFair)" stroke="#9b7078" stroke-width="1.15"/><path d="M174 538 L192 538 L192 577 Q181 582 171 576 Z M208 538 L226 538 L229 576 Q219 582 208 577 Z" fill="#1e1b24" stroke="#0d0b10" stroke-width="1.25"/><path d="M192 142 L208 142 L209 162 L191 162 Z" fill="url(#skinFair)" stroke="#9b7078" stroke-width="1.1"/><path d="M190 151 L210 151 L212 164 L188 164 Z" fill="#fff9f2" stroke="#b8a598" stroke-width="1.2"/><path d="M161 172 Q200 162 239 172 L234 254 L166 254 Z" fill="#fff9f2" stroke="#b8a598" stroke-width="1.3"/><path d="M172 254 L228 254 L244 374 Q200 383 156 374 Z" fill="#2c242e" stroke="#141016" stroke-width="1.4"/><line x1="214" y1="322" x2="218" y2="376" stroke="#141016" stroke-width="1.2"/><path d="M156 172 L182 168 L189 246 L160 250 C154 226,153 196,156 172 Z M244 172 L218 168 L211 246 L240 250 C246 226,247 196,244 172 Z" fill="#1d1b24" stroke="#0c0b10" stroke-width="1.35" stroke-linejoin="round"/><path d="M182 168 L190 202 L176 212 Z M218 168 L210 202 L224 212 Z" fill="#2b2836" stroke="#0c0b10" stroke-width="1.15"/><circle cx="182" cy="232" r="2.2" fill="#ebd197"/><circle cx="218" cy="232" r="2.2" fill="#ebd197"/><path d="M156 172 C144 200,140 234,142 272 L156 272 C156 240,159 208,164 186 Z" fill="#1d1b24" stroke="#0c0b10" stroke-width="1.35"/><path d="M144 272 L147 306 C147 315,156 315,157 305 L155 272 Z" fill="url(#skinFair)" stroke="#9b7078" stroke-width="1.15"/><path d="M244 172 C256 200,260 234,258 272 L244 272 C244 240,241 208,236 186 Z" fill="#1d1b24" stroke="#0c0b10" stroke-width="1.35"/><path d="M256 272 L253 306 C253 315,244 315,243 305 L245 272 Z" fill="url(#skinFair)" stroke="#9b7078" stroke-width="1.15"/>`
    },
    yennhi: {
      name:"Phạm Yến Nhi", skin:"url(#skinPorc)", eyeG:"url(#eyeGothTeal)", cheek:"url(#cheekPink)", lip:"#9e3552", scale:0.975,
      faceD:"M156 101 C156 70,174 58,200 58 C226 58,244 70,244 101 C244 122,236 135,223 142 C213 147,206 148.5,200 148.5 C194 148.5,187 147,177 142 C164 135,156 122,156 101 Z",
      earY:115, noseY:125, mouthY:136.5, browY:97.5,
      eyeL:"M164 114 C167 100.5,187 100.5,191 114 C189 127,167 127,164 114 Z", upL:"M161.5 113.5 C167 99.8,187 100,191.5 114",
      eyeR:"M209 114 C213 100.5,233 100.5,236 114 C233 127,211 127,209 114 Z", upR:"M208.5 114 C213 100,233 99.8,238.5 113.5",
      eyeCxL:178, eyeCxR:222, eyeCy:114.5, eyeRx:8.7, eyeRy:9.4,
      liner:`<path d="M161.5 113.5 L155 108.5 M164 117 L158.5 115.5 M238.5 113.5 L245 108.5 M236 117 L241.5 115.5" stroke="#0d0c12" stroke-width="2" stroke-linecap="round"/>`, mole:"",
      backHair:`<path d="M148 96 C135 128,136 164,144 188 L131 214 L145 206 L138 232 L156 218 L164 238 L178 222 L200 230 L222 222 L236 238 L244 218 L262 232 L255 206 L269 214 L256 188 C264 164,265 128,252 96 C244 48,222 39,200 39 C178 39,156 48,148 96 Z" fill="url(#hairJetBack)" stroke="#07060b" stroke-width="1.45"/><path d="M142 184 L136 220 M154 196 L152 226 M258 184 L264 220 M246 196 L248 226" fill="none" stroke="#36334a" stroke-width="1.7" stroke-linecap="round" opacity=".6"/>`,
      frontHair:`<path d="M147 102 C145 60,168 41,200 41 C232 41,255 60,253 102 C253 132,248 168,240 202 C236 180,237 154,238 130 C239 108,238 92,234 84 C226 90,222 98,217 105 C216 92,213 84,208 80 L204 104 L199 78 L193 105 L188 82 C183 86,181 94,179 105 C174 96,169 88,164 84 C162 92,162 108,163 130 C164 154,165 180,160 202 C152 168,147 132,147 102 Z" fill="url(#hairJetBlack)" stroke="#07060b" stroke-width="1.45"/><path d="M166 74 C178 66,189 66,197 71 M204 71 C212 66,223 66,234 74" fill="none" stroke="#535070" stroke-width="2.8" stroke-linecap="round" opacity=".76"/><g transform="translate(165,78) rotate(-14)"><rect x="-7" y="-1.6" width="14" height="3.2" rx="1" fill="#e6ecf7" stroke="#454a59" stroke-width=".7"/></g>`,
      bodyHtml:`<path d="M170 332 C166 378,169 418,174 448 C172 480,174 516,178 552 L190 552 C194 516,196 480,193 448 C196 418,197 378,196 336 Z" fill="url(#skinPorc)" stroke="#9b7078" stroke-width="1.1"/><path d="M230 332 C234 378,231 418,226 448 C228 480,226 516,222 552 L210 552 C206 516,204 480,207 448 C204 418,203 378,204 336 Z" fill="url(#skinPorc)" stroke="#9b7078" stroke-width="1.1"/><path d="M174 476 Q183 480 193 476 L190 554 L176 554 Z M207 476 Q217 480 226 476 L224 554 L210 554 Z" fill="#181621"/><path d="M173 534 L193 534 L192 577 Q181 582 171 576 Z M207 534 L227 534 L229 576 Q219 582 208 577 Z" fill="#121018" stroke="#050408" stroke-width="1.3"/><path d="M192.5 142 L192.5 159 C179 161,165 166,158 174 C153 190,155 206,162 224 L238 224 C245 206,247 190,242 174 C235 166,221 161,207.5 159 L207.5 142 Z" fill="url(#skinPorc)" stroke="#9b7078" stroke-width="1.15"/><path d="M192.5 145 Q200 154 207.5 145 L207.5 151 Q200 158 192.5 151 Z" fill="#d9c0ca" opacity=".7"/><path d="M175 172 Q187 176 196 173 M225 172 Q213 175 204 173" fill="none" stroke="#cfb6c0" stroke-width="1.1" stroke-linecap="round"/><path d="M192.5 154 Q200 157.2 207.5 154 L207.5 158 Q200 161.2 192.5 158 Z" fill="#14121c" stroke="#9aa4b8" stroke-width=".65"/><line x1="200" y1="158.5" x2="200" y2="161" stroke="#dce4f2" stroke-width=".9"/><g transform="translate(200,163.5)"><path d="M-2.8 -1 L-3.2 -3.8 L-.8 -2 L.8 -2 L3.2 -3.8 L2.8 -1 A3.2 2.8 0 1 1 -2.8 -1 Z" fill="#eef3fc" stroke="#2c303d" stroke-width=".65"/></g><path d="M185 166 Q200 183 215 166" fill="none" stroke="#dce4f2" stroke-width="1.05" stroke-linecap="round"/><circle cx="200" cy="175.5" r="1.7" fill="#b388ff" stroke="#eef3fc" stroke-width=".5"/><path d="M157 188 Q200 198 243 188 C244 206,240 226,232 242 L226 254 L174 254 L168 242 C160 226,156 206,157 188 Z" fill="#181621" stroke="#07060b" stroke-width="1.4"/><path d="M192 198 L208 212 M208 198 L192 212 M192 216 L208 230 M208 216 L192 230" stroke="#9b7bb8" stroke-width="1.2" opacity=".82"/><path d="M174 254 L226 254 L246 352 Q200 364 154 352 Z" fill="#261b2c" stroke="#0d0912" stroke-width="1.4"/><path d="M176 264 Q200 282 232 266" fill="none" stroke="#c8d2e6" stroke-width="1.6" stroke-dasharray="3 2"/><g transform="translate(218,208)"><circle r="5" fill="#fff" stroke="#181621" stroke-width="1"/><path d="M-4 -3 L-4.5 -7 L-1 -4.5 M4 -3 L4.5 -7 L1 -4.5" fill="#fff" stroke="#181621" stroke-width="1"/><circle cx="-1.6" cy="-.5" r=".7" fill="#181621"/><circle cx="1.6" cy="-.5" r=".7" fill="#181621"/></g><path d="M157 188 C144 208,140 232,143 262 L147 298 C144 304,144 312,148 317 C152 321,158 319,159 313 L156 262 C156 240,159 216,163 196 Z" fill="url(#skinPorc)" stroke="#9b7078" stroke-width="1.15"/><path d="M154 187 C148 200,143 214,141 232 L156 232 C158 216,160 202,163 194 Z" fill="#181621" stroke="#07060b" stroke-width="1.3"/><path d="M243 188 C256 206,260 222,254 242 C249 258,238 272,226 276 C220 278,216 272,220 266 C230 256,240 242,243 228 C244 216,241 204,237 194 Z" fill="url(#skinPorc)" stroke="#9b7078" stroke-width="1.15"/><path d="M246 187 C252 200,257 214,259 232 L244 232 C242 216,240 202,237 194 Z" fill="#181621" stroke="#07060b" stroke-width="1.3"/><g fill="#0e0d14"><ellipse cx="147.5" cy="316" rx="1.6" ry="2.4"/><ellipse cx="152.5" cy="317" rx="1.6" ry="2.4"/><ellipse cx="157.5" cy="315" rx="1.5" ry="2.2"/><ellipse cx="218" cy="272" rx="1.8" ry="2.2"/><ellipse cx="222" cy="276" rx="1.8" ry="2.2"/><ellipse cx="226" cy="275" rx="1.7" ry="2.1"/></g>`
    }
  ];

  function showNpcScene(npcId, scenario = "default", onDone) {
    const npc = NPC_MODELS[npcId]; if (!npc) return;
    const fb = $("fadeBlack"); if (!fb) return;
    const isGoth = npcId === "yennhi";
    
    // Tùy theo scenario mà chỉnh màu nền và biểu cảm (0 = bình thường, 1 = nháy mắt/nhếch mép)
    let bC = isGoth ? "radial-gradient(circle at 50% 30%,#2d2138 0%,#191221 65%,#0d0912 100%)" : "radial-gradient(circle at 50% 30%,#fff7fa 0%,#f5e3ec 65%,#e4cad7 100%)";
    let svg = buildNpcSvg(npc, (scenario==="smile"||scenario==="smug") ? 1 : 0);

    fb.innerHTML = `
      <div style="max-width:345px;width:100%;background:${isGoth?"rgba(20,15,30,.94)":"rgba(255,248,252,.96)"};color:${isGoth?"#e6c8da":"#3d1828"};padding:14px;border-radius:20px;border:1.5px solid rgba(255,130,175,.5);box-shadow:0 12px 30px rgba(0,0,0,.4)">
        <div style="font-size:.68rem;letter-spacing:1px;color:#ff85ad;font-weight:900;margin-bottom:8px">GẶP GỠ: ${npc.name.toUpperCase()}</div>
        <svg viewBox="0 0 320 230" width="100%" height="215" style="border-radius:16px;border:1.5px solid rgba(255,150,190,.45);background:${bC};margin-bottom:12px;overflow:hidden">
          <g transform="translate(160,250) scale(${npc.scale * 0.95}) translate(-200,-582)">${svg}</g>
        </svg>
        <div id="npcDlgBox" style="font-size:.82rem;line-height:1.55;font-weight:600;margin-bottom:16px"></div>
        <div class="choice-col" id="npcOpts"></div>
      </div>`;
    fb.classList.add("show");

    const dlg = $("npcDlgBox"), optsBox = $("npcOpts");
    
    // Kịch bản rẽ nhánh theo từng cô & scenario
    if (npcId === "khahan") {
      if (scenario === "cafe") {
        dlg.innerHTML = "<i>Khả Hân mỉm cười vén tóc, đưa ly nước về phía bạn:</i><br>\"Cậu tốt thật đấy, bình thường ở khoa mình chẳng có ai chịu khó ngồi nghe mình tâm sự thế này đâu. Bông có cậu chắc hạnh phúc lắm nhỉ?\"";
        optsBox.innerHTML = `
          <button class="choice-btn">Lịch sự: "Bông là người mình thương nhất mà, tất nhiên phải chiều rồi."</button>
          <button class="choice-btn">Thả thính: "Khả Hân xinh đẹp thế này thiếu gì người muốn nghe cậu nói chứ."</button>
        `;
        optsBox.children[0].onclick = () => finishNpc("khahan", 10, -5, "Tránh xa cám dỗ, về với Bông nào!", false);
        optsBox.children[1].onclick = () => finishNpc("khahan", -15, 30, "Bạn đã thả thính hoa khôi. Về phòng cẩn thận Bông ngửi thấy mùi nước hoa đấy!", true);
      }
    } else if (npcId === "baongoc") {
      if (scenario === "street") {
        dlg.innerHTML = "<i>Bảo Ngọc lon ton chạy tới khoác vai bạn cực kỳ tự nhiên:</i><br>\"Êi!! Đi mua kem không anh? Hôm nay em bao! Lâu rồi anh em mình không đi chung!\"";
        optsBox.innerHTML = `
          <button class="choice-btn">Gỡ tay Ngọc ra: "Thôi đi Ngọc, Bông thấy lại hiểu lầm bây giờ."</button>
          <button class="choice-btn">Để yên: "Ok đi luôn, có người khao dại gì không đi!"</button>
        `;
        optsBox.children[0].onclick = () => finishNpc("baongoc", 8, -4, "Ranh giới quá chuẩn mực!", false);
        optsBox.children[1].onclick = () => finishNpc("baongoc", -10, 25, "Ngọc khoác vai bạn đi ăn kem. Bạn có thấy ánh mắt ai đó từ xa không?", true);
      }
    } else if (npcId === "thanhhang") {
      dlg.innerHTML = "<i>Đàn chị Thanh Hằng đẩy gọng kính, đưa ra một tập hồ sơ:</i><br>\"Dự án này làm gấp trong Tối nay, xong chị gửi em 220 Xu luôn. Nhưng em phải ở lại quán làm với chị tới khuya đấy. Nhận không?\"";
      optsBox.innerHTML = `
        <button class="choice-btn">Từ chối: "Xin lỗi chị, tối nay em hứa ở bên Bông rồi ạ."</button>
        <button class="choice-btn">Nhận làm (+220 🪙): "Vâng chị đưa em làm luôn, kiếm chút xu mua quà cho Bông!"</button>
      `;
      optsBox.children[0].onclick = () => finishNpc("thanhhang", 15, -5, "Chọn Bông thay vì tiền bạc!", false);
      optsBox.children[1].onclick = () => { EV.State.G.coins += 220; EV.Audio.coin(); finishNpc("thanhhang", -8, 15, "Làm thêm tới khuya... bỏ Bông một mình ở phòng.", true, "late"); };
    } else if (npcId === "yennhi") {
      dlg.innerHTML = "<i>Yến Nhi gõ nhịp móng tay đen lên bàn, nhếch mép nhìn bạn:</i><br>\"Này, tôi nghe nói dạo này cậu hay đi sớm về khuya lắm nhé. Có làm con Vi nhà tôi khóc không đấy? Cần tôi mách cho vài mẹo dỗ nó không?\"";
      optsBox.innerHTML = `
        <button class="choice-btn">Gật đầu: "Có, Nhi chỉ mình cách dỗ Bông với, mình không muốn cô ấy buồn."</button>
        <button class="choice-btn">Lắc đầu: "Tự mình lo được, Nhi không cần bận tâm đâu."</button>
      `;
      optsBox.children[0].onclick = () => finishNpc("yennhi", 10, -5, "Yến Nhi mách: 'Nó ghét đồ đắng, thích Tiramisu. Nhớ đấy!'", false);
      optsBox.children[1].onclick = () => finishNpc("yennhi", -5, 5, "Yến Nhi lườm bạn: 'Cứng đầu thế thì tự mà chịu hậu quả!'", false);
    }

    function finishNpc(id, affChange, jeaChange, toastMsg, isCheat, cause = "other_girl") {
      fb.classList.remove("show");
      if (isCheat) {
        EV.Engine.applyDelta({aff: affChange, jea: jeaChange, obs: 15, hrt: 10, ang: 20}, {cause: cause});
        EV.UI.toast(`🖤 ${toastMsg}`);
        setTimeout(() => EV.UI.say("Anh vừa đi đâu về đấy? Trên áo có mùi gì lạ thế này?!"), 500);
      } else {
        EV.Engine.applyDelta({aff: affChange, tru: 5, jea: jeaChange});
        EV.UI.toast(`✨ ${toastMsg}`);
        setTimeout(() => EV.UI.say("Anh về rồi à? Đi đâu mà lâu thế~"), 500);
      }
      if (onDone) onDone();
    }
  }

  function buildNpcSvg(npc, mood) {
    const isAlt = mood === 1;
    const gx = (isAlt && npc.id === "khahan") ? 2.4 : 0;
    const browL = (isAlt && npc.id === "yennhi") ? `M167 ${npc.browY-1.5} Q178 ${npc.browY-5} 189 ${npc.browY-1}` : `M167 ${npc.browY} Q178 ${npc.browY-3.5} 189 ${npc.browY}`;
    const browR = (isAlt && npc.id === "yennhi") ? `M211 ${npc.browY+1} Q222 ${npc.browY-2} 233 ${npc.browY-1}` : `M211 ${npc.browY} Q222 ${npc.browY-3.5} 233 ${npc.browY}`;

    let mouth = `<path d="M193.5 ${npc.mouthY} Q200 ${npc.mouthY+4.5} 206.5 ${npc.mouthY}" fill="none" stroke="${npc.lip}" stroke-width="1.6" stroke-linecap="round"/>`;
    if (npc.id === "khahan" && isAlt) mouth = `<path d="M193 ${npc.mouthY+.5} Q200 ${npc.mouthY+3.5} 208 ${npc.mouthY-1.5}" fill="none" stroke="${npc.lip}" stroke-width="1.6" stroke-linecap="round"/>`;
    else if (npc.id === "baongoc") mouth = isAlt
      ? `<path d="M195 ${npc.mouthY+.5} Q200 ${npc.mouthY-1.5} 205 ${npc.mouthY+.5} Q200 ${npc.mouthY+4} 195 ${npc.mouthY+.5} Z" fill="${npc.lip}" opacity=".75"/>`
      : `<path d="M192.5 ${npc.mouthY-.5} Q200 ${npc.mouthY+7.5} 207.5 ${npc.mouthY-.5} Z" fill="#b53b56" stroke="#85263a" stroke-width="1.1"/>`;
    else if (npc.id === "thanhhang") mouth = isAlt
      ? `<path d="M193.5 ${npc.mouthY+.5} Q200 ${npc.mouthY+4.5} 207.5 ${npc.mouthY-1}" fill="none" stroke="${npc.lip}" stroke-width="1.65" stroke-linecap="round"/>`
      : `<path d="M193 ${npc.mouthY} Q200 ${npc.mouthY+5} 207 ${npc.mouthY}" fill="none" stroke="${npc.lip}" stroke-width="1.65" stroke-linecap="round"/>`;
    else if (npc.id === "yennhi") mouth = isAlt
      ? `<path d="M194 ${npc.mouthY} Q200 ${npc.mouthY+5} 206 ${npc.mouthY} Z" fill="#d94e72" stroke="#8a2842" stroke-width="1.1"/>`
      : `<path d="M194 ${npc.mouthY} Q200 ${npc.mouthY+3.8} 206 ${npc.mouthY}" fill="none" stroke="${npc.lip}" stroke-width="1.6" stroke-linecap="round"/>`;

    const cid = npc.id + "_" + Math.random().toString(36).slice(2, 6);
    return `
      <g class="nhairb">${npc.backHair}</g>
      <g class="nbody">${npc.bodyHtml}</g>
      <g class="nhead">
        <defs><clipPath id="cl_${cid}"><path d="${npc.eyeL}"/></clipPath><clipPath id="cr_${cid}"><path d="${npc.eyeR}"/></clipPath></defs>
        <path d="M161 ${npc.earY} C155 ${npc.earY-1},155 ${npc.earY+13},161 ${npc.earY+15} Z M239 ${npc.earY} C245 ${npc.earY-1},245 ${npc.earY+13},239 ${npc.earY+15} Z" fill="${npc.skin}" stroke="#9b7078" stroke-width="1.1"/>
        <path d="${npc.faceD}" fill="${npc.skin}" stroke="#9b7078" stroke-width="1.15" stroke-linejoin="round"/>
        <ellipse cx="174" cy="127" rx="13" ry="7" fill="${npc.cheek}"/>
        <ellipse cx="226" cy="127" rx="13" ry="7" fill="${npc.cheek}"/>
        <path d="M199.5 ${npc.noseY} Q200.8 ${npc.noseY+2.5} 201 ${npc.noseY+3}" fill="none" stroke="#c4948b" stroke-width="1.05" stroke-linecap="round"/>

        <path d="${npc.eyeL}" fill="#fff"/>
        <g clip-path="url(#cl_${cid})"><g transform="translate(${gx},0)">
          <ellipse cx="${npc.eyeCxL}" cy="${npc.eyeCy}" rx="${npc.eyeRx}" ry="${npc.eyeRy}" fill="${npc.eyeG}" stroke="#1c1412" stroke-width=".7"/>
          <ellipse cx="${npc.eyeCxL}" cy="${npc.eyeCy+.3}" rx="${(npc.eyeRx*.45).toFixed(1)}" ry="${(npc.eyeRy*.48).toFixed(1)}" fill="#0d0808"/>
          <ellipse cx="${npc.eyeCxL-3.2}" cy="${npc.eyeCy-3.6}" rx="2.7" ry="2.3" fill="#fff"/><circle cx="${npc.eyeCxL+3.8}" cy="${npc.eyeCy+3.2}" r="1.35" fill="#fff" opacity=".9"/>
        </g></g>
        <path d="${npc.upL}" fill="none" stroke="#181216" stroke-width="2.7" stroke-linecap="round"/>

        <path d="${npc.eyeR}" fill="#fff"/>
        <g clip-path="url(#cr_${cid})"><g transform="translate(${gx},0)">
          <ellipse cx="${npc.eyeCxR}" cy="${npc.eyeCy}" rx="${npc.eyeRx}" ry="${npc.eyeRy}" fill="${npc.eyeG}" stroke="#1c1412" stroke-width=".7"/>
          <ellipse cx="${npc.eyeCxR}" cy="${npc.eyeCy+.3}" rx="${(npc.eyeRx*.45).toFixed(1)}" ry="${(npc.eyeRy*.48).toFixed(1)}" fill="#0d0808"/>
          <ellipse cx="${npc.eyeCxR-3.2}" cy="${npc.eyeCy-3.6}" rx="2.7" ry="2.3" fill="#fff"/><circle cx="${npc.eyeCxR+3.8}" cy="${npc.eyeCy+3.2}" r="1.35" fill="#fff" opacity=".9"/>
        </g></g>
        <path d="${npc.upR}" fill="none" stroke="#181216" stroke-width="2.7" stroke-linecap="round"/>

        ${npc.liner}
        <path d="${browL}" fill="none" stroke="#2d201c" stroke-width="1.45" stroke-linecap="round"/>
        <path d="${browR}" fill="none" stroke="#2d201c" stroke-width="1.45" stroke-linecap="round"/>
        ${mouth}
        ${npc.mole}
        ${npc.frontHair}
      </g>`;
  }

  // HÀM KIỂM TRA CHẠM MẶT Ở MAP (DÙNG ĐỂ GỌI TRONG MAP MODAL KHI CHUYỂN CẢNH)
  function checkMapEncounter(locId) {
    const G = EV.State.G;
    if (G.lv < 2 || Math.random() > 0.35) return false; // 35% cơ hội chạm mặt
    const n = Math.random();
    let npcId = null, scenario = "street";

    if (locId === "milktea" || locId === "petshop" || locId === "book") {
      if (n < 0.6) npcId = "yennhi";
      else if (G.lv >= 3) npcId = "thanhhang";
    } else if (locId === "park" || locId === "bakery" || locId === "mall") {
      npcId = "baongoc";
    } else if (locId === "cinema" || locId === "westlake" || locId === "mall") {
      if (G.lv >= 3) npcId = "khahan";
    }

    if (npcId) {
      setTimeout(() => {
        showNpcScene(npcId, scenario, () => {
          EV.UI.renderLocationScene();
        });
      }, 1900); // Mở sau khi hoạt họa đi bộ kết thúc
      return true;
    }
    return false;
  }

  EV.NPCs = { NPC_MODELS, showNpcScene, buildNpcSvg, checkMapEncounter };
})();
