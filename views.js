(function () { var t = document.createElement('template'); t.id = 'view-home'; t.dataset.title = "Pool Equipment Manufacturer in China | Poolmax"; t.innerHTML = String.raw`
<div class="home">
<header class="top">
<a class="logo" href="./" aria-label="Poolmax home"><img src="img/logo.webp" alt="" width="102" height="36"></a>
<nav aria-label="Products"><a href="covers.html">Pool covers</a><a href="solar.html">Solar heating</a><a href="salt.html">Salt chlorinators</a><a class="all" href="./#more">More products</a><button type="button" class="btn press" onClick="{{toQuote}}">Get a quote</button></nav>
</header>
<section class="scene" aria-label="Products around a pool">
<h1><span>Poolmax makes pool equipment in Shenzhen, China, for builders, dealers and importers</span>Pool covers, solar heating, salt chlorinators and more</h1>
<div><img src="img/hero.webp" alt="Pool with a half-closed slatted cover beside a house with solar panels on the roof and pool equipment along the wall" width="2000" height="1000">
<sc-for list="{{places}}" as="p"><a class="{{p.cls}}" href="{{p.href}}" style="{{p.css}}"><b>{{p.name}}</b></a></sc-for></div>
</section>
<section class="intro" aria-label="About Poolmax"><p>Poolmax also supplies:</p>
<ul><sc-for list="{{also}}" as="a"><li><a href="{{a.href}}">{{a.name}}</a></li></sc-for></ul>
<p class="terms">No minimum order for pool covers, solar heating and salt chlorinators.</p>
<a class="btn press" href="#quote">Get a quote</a></section>
<section class="line" id="main-covers">
<img src="img/italy.webp" alt="Blue slatted cover half open on a pool in Italy, rolled into a timber bench">
<div><h2>Automatic pool covers</h2>
<p>Floating slats unroll over the pool at the push of a button and keep the heat in. Each one is made to the size of the pool.</p>
<dl><div><dt>Pool size</dt><dd>Up to 7 × 20 m with the roll on the deck</dd></div><div><dt>Warranty</dt><dd>Three years</dd></div><div><dt>Production time</dt><dd>15 days, plus shipping</dd></div></dl>
<p class="go"><a class="btn press" href="covers.html">See pool covers</a></p></div>
</section>
<section class="line flip" id="main-solar">
<img src="img/solar.webp" alt="Black solar panels on the roof of a brick house beside a pool">
<div><h2>Solar heating</h2>
<p>Black panels on the roof warm the pool water. They do not make electricity.</p>
<dl><div><dt>Panel types</dt><dd>Light plastic, glass-covered or flexible rubber</dd></div><div><dt>Warranty</dt><dd>Five years</dd></div><div><dt>Production time</dt><dd>15 days, plus shipping</dd></div></dl>
<p class="go"><a class="btn press" href="solar.html">See solar heating</a></p></div>
</section>
<section class="line" id="main-salt">
<img src="img/chlor.webp" alt="Rows of chlorinator control units, with blue screens">
<div><h2>Salt chlorinators</h2>
<p>A little salt in the pool water becomes chlorine, so nobody has to add it by hand every day.</p>
<dl><div><dt>Pool volume</dt><dd>Up to 100 m³ of water</dd></div><div><dt>Warranty</dt><dd>Five years on the main unit, two years on the cell</dd></div><div><dt>Production time</dt><dd>3 days, plus shipping</dd></div></dl>
<p class="go"><a class="btn press" href="salt.html">See salt chlorinators</a></p></div>
</section>
<section class="more" id="more"><h2>Other pool equipment</h2>
<div class="grid"><sc-for list="{{more}}" as="m"><div id="{{m.id}}"><span><img src="{{m.img}}" alt="{{m.alt}}" loading="lazy"></span><h3>{{m.name}}</h3><p>{{m.text}}</p><a href="#quote" aria-label="Add {{m.name}} to quote" onClick="{{m.ask}}">Add to quote</a></div></sc-for></div>
</section>
<section class="jobs"><h2>Installed pool covers</h2><ul aria-label="Installation photos"><sc-for list="{{jobs}}" as="j"><li><img src="{{j.img}}" alt="{{j.alt}}" loading="lazy">{{j.place}}</li></sc-for></ul></section>
<section class="who"><div><h2>Shipped from Shenzhen</h2><p>Poolmax exports to Oceania, Europe, Asia, North America and South America.</p></div><img src="img/factory.webp" alt="Poolmax building in Shenzhen" loading="lazy"></section>
<section class="many" id="quote" ref="{{quoteRef}}"><h2>Ask for a quote</h2>
<div class="form">
<div role="group" aria-label="Which products?"><span class="ask-for">Which products? Choose one or more</span><div class="chips"><sc-for list="{{products}}" as="c"><button type="button" aria-pressed="{{c.on}}" onClick="{{c.pick}}">{{c.name}}</button></sc-for></div></div>
<div>
<div class="fields">
<label class="full">Country or region<select autocomplete="country-name" value="{{country}}" onChange="{{setCountry}}"><sc-for list="{{countryOpts}}" as="o"><option value="{{o.v}}">{{o.t}}</option></sc-for></select></label>
<label class="full">Company<input type="text" autocomplete="organization" value="{{company}}" onInput="{{setCompany}}"></label>
<label class="full">Pool size, quantity or questions<textarea rows="2" value="{{note}}" onInput="{{setNote}}"></textarea></label>
</div>
<div class="send"><a class="press solid" href="{{mail}}">Email this request</a><a class="press solid" href="{{chat}}" target="_blank" rel="noopener">Send on WhatsApp</a><button type="button" class="press solid" onClick="{{copy}}">{{copyLabel}}</button></div>
<p class="quote-note">The buttons open your email or WhatsApp with this request already written. You can add a pool plan or photo there.<br>Email: <a href="mailto:monica@poolmaxpool.com">monica@poolmaxpool.com</a>. Phone and WhatsApp: <a href="tel:+8613612818132" style="white-space: nowrap">+86 136 1281 8132</a>.</p>
</div>
</div>
</section>
<footer>The large pool picture and the skimmer lid are computer images, not real projects. The other pictures come from Poolmax.</footer>
</div>
`; document.body.appendChild(t); })();
(function () { var t = document.createElement('template'); t.id = 'view-covers'; t.dataset.title = "Automatic Slatted Pool Cover Manufacturer | Poolmax"; t.innerHTML = String.raw`
<div style="background: #FFFFFF; color: #1B2430; font: 400 20px/1.5 Ysabeau, Optima, 'Gill Sans', sans-serif; font-variant-numeric: lining-nums tabular-nums">
<header class="top" style="padding-left: {{pad}}px; padding-right: {{pad}}px">
<a class="logo" href="./" aria-label="Poolmax home"><img src="img/logo.webp" alt="" width="102" height="36"></a>
<nav aria-label="Products"><a href="covers.html" aria-current="page">Pool covers</a><a href="solar.html">Solar heating</a><a href="salt.html">Salt chlorinators</a><a class="all" href="./#more">More products</a><sc-if value="{{wide}}"><button type="button" class="press solid" onClick="{{toQuote}}" style="min-height: 44px; margin-left: 10px; padding: 0 20px; border: 0; background: #1B2430; color: #FFFFFF; font: 600 19px/1 Ysabeau, Optima, sans-serif; cursor: pointer">Get a quote</button></sc-if></nav>
</header>

<section ref="{{heroRef}}" aria-label="Pool and cover" style="position: relative; overflow: hidden; height: {{heroH}}px; background: linear-gradient(90deg, rgb(140,168,194), rgb(127,157,187))">
<div style="position: absolute; left: {{pic.x}}px; top: {{pic.y}}px; width: {{pic.w}}px; height: {{pic.h}}px">
<img src="img/open.webp" alt="Long pool beside a low modern house in evening sun" draggable="false" style="position: absolute; inset: 0; width: 100%; height: 100%; display: block; user-select: none">
<img src="{{sceneNew}}" alt="" draggable="false" style="position: absolute; left: 15%; top: 52%; width: 80%; height: 36%; display: block; clip-path: {{heroClip}}; user-select: none">
<input class="vh" type="range" aria-label="Cover drawn, percent" min="0" max="100" step="5" value="{{Cr}}" onInput="{{setC}}" onChange="{{setC}}" style="position: absolute; opacity: 0; width: 1px; height: 1px">
<div style="position: absolute; left: {{hx}}%; top: {{hy}}%; width: 0; height: 0"><sc-if value="{{hint.hero.on}}"><div style="{{hint.hero.at}}"><span class="ring" style="{{hint.hero.ring}}"></span><span class="tip" style="{{hint.hero.tip}}">{{hint.hero.text}}</span></div></sc-if><div class="grip" onPointerDown="{{dragHero}}" style="position: absolute; left: -32px; top: -32px; width: 64px; height: 64px; border-radius: 50%; background: #FFFFFF; display: grid; place-items: center; cursor: ew-resize; touch-action: none; box-shadow: 0 6px 24px rgba(10,20,30,.35)"><svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><path d="M3 15H27M9 9L3 15L9 21M21 9L27 15L21 21" fill="none" stroke="#1B2430" stroke-width="2"></path></svg></div></div>
</div>
<h1 style="position: absolute; left: {{pad}}px; top: {{h1Top}}px; margin: 0; font-weight: 300; font-size: {{h1Size}}px; line-height: .96; letter-spacing: -.035em; max-width: {{h1Max}}; pointer-events: none"><span style="display: block; margin: 0 0 12px 3px; font-weight: 600; font-size: 21px; line-height: 1.2; letter-spacing: 0">Automatic slatted pool covers</span>A cover made to fit your pool</h1>
<div style="position: absolute; left: 0; bottom: 0; width: 336px; box-sizing: border-box; min-width: {{noteW}}px; background: #FFFFFF; padding: 22px {{noteR}}px 0 {{pad}}px"><p style="margin: 0 0 18px; line-height: 1.35">A motor rolls floating slats over the pool and back again. Poolmax makes these covers to size for pool builders, dealers and importers.</p><div style="display: flex; gap: 8px"><button type="button" class="press solid" onClick="{{toPlan}}" style="{{main}}">Set your pool size</button><sc-if value="{{ph}}"><button type="button" class="press" onClick="{{toQuote}}" style="{{quiet}}">Get a quote</button></sc-if></div></div>
</section>

<section aria-label="The slats" style="max-width: 1440px; margin: 0 auto; box-sizing: border-box; padding: {{gap}}px {{pad}}px; display: grid; grid-template-columns: {{slatCols}}; gap: 40px {{colGap}}px; align-items: end">
<img src="img/edge.webp" alt="White slats meeting dark water at the edge of the cover" style="display: block; width: 100%; aspect-ratio: 5 / 6; object-fit: cover">
<div style="min-width: 0">
<h2 style="margin: 0; font-weight: 300; font-size: {{h2}}px; line-height: 1.04; letter-spacing: -.03em; text-wrap: balance">Air inside each slat keeps the heat in the water</h2>
<p style="margin: 28px 0 0; max-width: 32em">The slats are 14 mm thick and hollow. They cover the pool from wall to wall, and each square metre can float a load of 100 kg.</p>
<p style="margin: 16px 0 0; max-width: 32em">Covering a pool when nobody is swimming can cut its heating costs by <a href="https://www.energy.gov/node/1266136">50 to 70%</a>, says the US Department of Energy.</p>
</div>
</section>

<div style="position: relative">
<section ref="{{planRef}}" aria-label="Your pool from above">
<div style="padding: 0 {{pad}}px 30px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 14px 60px">
<h2 style="margin: 0; font-weight: 300; font-size: {{h2}}px; line-height: 1.04; letter-spacing: -.03em">Draw your pool</h2>
<p style="margin: 0; max-width: 27em">This is your pool from above. Drag the black circle to set the size. Drag the white circle to open or close the cover. You can also use the buttons below.</p>
</div>
<div style="position: relative; overflow: hidden; height: {{stage.h}}px; background: #A69D90">
<div style="{{stage.box}}">
<img src="img/pave.webp" alt="Paved terrace seen from above, with two loungers and a tree" draggable="false" style="position: absolute; inset: 0; width: 101%; height: 101%; max-width: none; display: block; user-select: none">
<div style="position: absolute; left: {{stage.ox}}px; top: {{stage.oy}}px; width: 0; height: 0">
<div style="{{copeBox}}"><div style="{{copeFill}}"></div></div>
<div style="{{poolBox}}">
<div style="{{unitWaterA}}"></div><div style="{{unitWaterB}}"></div>
<div style="{{shadeDeep}}"></div>
<div style="{{coverBox}}"></div>
<div style="{{coverCast}}"></div>
<div style="{{shadeEdge}}"></div>
</div>
<div style="{{railA}}"></div><div style="{{railB}}"></div>
<div style="{{apron}}"></div>
<div class="unit" style="{{unitBox}}"><div style="{{unitA}}"></div><div style="{{unitB}}"></div></div>
<div style="{{dimL}}"><span style="{{dimLineA}}"></span><output aria-label="Length" style="{{dimTextL}}">{{Lt}} m</output><span style="{{dimLineB}}"></span></div>
<div style="{{dimW}}"><span style="{{dimLineC}}"></span><output aria-label="Width" style="{{dimTextW}}">{{Wt}} m</output><span style="{{dimLineD}}"></span></div>
<div style="{{coverGripAt}}"><sc-if value="{{hint.C.on}}"><div style="{{hint.C.at}}"><span class="ring" style="{{hint.C.ring}}"></span><span class="tip" style="{{hint.C.tip}}">{{hint.C.text}}</span></div></sc-if><div class="grip" onPointerDown="{{dragCover}}" aria-hidden="true" style="{{grip}}; cursor: {{curC}}"><svg width="28" height="28" viewBox="0 0 30 30"><path d="M3 15H27M9 9L3 15L9 21M21 9L27 15L21 21" fill="none" stroke="#1B2430" stroke-width="2"></path></svg></div></div>
<div style="{{sizeGripAt}}"><sc-if value="{{hint.L.on}}"><div style="{{hint.L.at}}"><span class="ring" style="{{hint.L.ring}}"></span><span class="tip" style="{{hint.L.tip}}">{{hint.L.text}}</span></div></sc-if><div class="grip" onPointerDown="{{dragSize}}" aria-hidden="true" style="{{gripDark}}; cursor: {{curS}}"><svg width="28" height="28" viewBox="0 0 30 30"><path d="M7 14V7H14M16 23H23V16M7 7L23 23" fill="none" stroke="#FFFFFF" stroke-width="2"></path></svg></div></div>
</div>
</div>
</div>
<div style="padding: 26px {{pad}}px 0; display: flex; flex-wrap: wrap; gap: 24px 56px; align-items: flex-end; justify-content: space-between">
<sc-for list="{{steps}}" as="d" hint-placeholder-count="2">
<div><span style="display: block; margin-bottom: 6px">{{d.name}}</span><div style="display: flex; align-items: center; gap: 6px"><button type="button" class="press solid" aria-label="{{d.less}}" onClick="{{d.down}}" style="{{sq}}"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 9H16" stroke="currentColor" stroke-width="2"></path></svg></button><span style="min-width: 92px; text-align: center; font-size: 30px; font-weight: 300; line-height: 48px">{{d.val}} m</span><button type="button" class="press solid" aria-label="{{d.more}}" onClick="{{d.up}}" style="{{sq}}"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 9H16M9 2V16" stroke="currentColor" stroke-width="2"></path></svg></button></div></div>
</sc-for>
<div role="group" aria-label="Pool shape"><span style="display: block; margin-bottom: 6px">{{shapeText}}</span><div style="display: flex; gap: 6px">
<sc-for list="{{shapes}}" as="z" hint-placeholder-count="4"><button type="button" class="press" aria-label="{{z.name}}" aria-pressed="{{z.on}}" onClick="{{z.pick}}" style="width: 72px; height: 48px; padding: 0; border: 0; display: grid; place-items: center; cursor: pointer; background: {{z.bg}}; color: {{z.fg}}"><svg width="46" height="26" viewBox="0 0 46 26" aria-hidden="true"><path d="{{z.d}}" fill="none" stroke="currentColor" stroke-width="2"></path></svg></button></sc-for>
</div></div>
<div><span style="display: block; margin-bottom: 6px">{{openText}}</span><button type="button" class="press solid" onClick="{{toggle}}" style="{{btn}}">{{toggleLabel}}</button></div>
</div>
<p style="margin: 22px 0 0; padding: 0 {{pad}}px; max-width: 46em">The roll needs one straight end, and the pool must not get wider from there. One cover can fit these four shapes. For an oval or freeform pool, <a href="{{planMail}}">send us the plan</a>. The drawing shows pools up to 12 × 6 m. For a pool up to 20 × 7 m, type the size in the quote request. Covers with the roll on the deck, in a bench or on rails fit pools up to that size. For a larger pool, <a href="{{bigMail}}">send us the size</a>.</p>
</section>

<section aria-label="Where the roll goes" style="margin-top: {{gap}}px; background: #E4EAEC; padding: {{gapS}}px 0">
<div style="display: grid; grid-template-columns: {{rollCols}}; gap: 28px 0; align-items: center">
<div style="padding: 0 {{padIn}}px 0 {{pad}}px; min-width: 0">
<h2 style="margin: 0 0 26px; font-weight: 300; font-size: {{h2}}px; line-height: 1.04; letter-spacing: -.03em; text-wrap: balance">Where should the roll go?</h2>
<p style="margin: -10px 0 18px; max-width: 24em">When the pool is open, the cover is wound up on a roll. Choose a place for it and the picture changes.</p>
<div style="display: flex; flex-direction: column; gap: 4px">
<sc-for list="{{needs}}" as="n" hint-placeholder-count="4"><button type="button" class="need" aria-pressed="{{n.on}}" onClick="{{n.pick}}" style="min-height: 52px; padding: 8px 0; border: 0; background: none; display: flex; align-items: center; gap: 14px; text-align: left; cursor: pointer; font: {{n.wt}} 25px/1.25 Ysabeau, Optima, sans-serif; color: {{n.fg}}"><span aria-hidden="true" style="flex: none; box-sizing: border-box; width: 22px; height: 22px; border-radius: 50%; border: {{n.dot}} solid #1B2430; background: #FFFFFF"></span>{{n.need}}</button></sc-for>
</div>
</div>
<div style="position: relative; aspect-ratio: 5 / 3; min-width: 0">
<sc-for list="{{needs}}" as="n" hint-placeholder-count="4"><div class="fade" style="position: absolute; inset: 0; opacity: {{n.op}}"><img src="{{n.sec}}" alt="{{n.secAlt}}" style="position: absolute; inset: 0; width: 100%; height: 100%; display: block"><svg viewBox="0 0 100 60" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%"><path d="{{n.lead}}" fill="none" stroke="#1B2430" stroke-width=".3"></path></svg><span aria-hidden="true" style="position: absolute; left: 20%; top: 70%; transform: translate(-50%, -50%); padding: 7px 12px; background: #1B2430; color: #FFFFFF; font-weight: 600; font-size: 17px; line-height: 1.2; white-space: nowrap">The roll</span></div></sc-for>
</div>
</div>
<div style="padding: 32px {{pad}}px 0; display: grid; grid-template-columns: {{noteCols}}; gap: 22px 40px; align-items: center">
<img src="{{photo}}" alt="{{photoAlt}}" style="display: block; width: 100%; aspect-ratio: 5 / 3; object-fit: cover">
<div style="max-width: 36em" aria-live="polite"><h3 style="margin: 0 0 8px; font-weight: 400; font-size: 32px; line-height: 1.15; letter-spacing: -.015em">{{mechTitle}}</h3><p style="margin: 0">{{mechWhy}}</p><p style="margin: 8px 0 0; font-weight: 600">{{mechFit}}</p></div>
</div>
<p style="margin: 32px 0 0; padding: 0 {{pad}}px; max-width: 46em">The roll can also go in a pit with a lid beside the pool (model 19100), under a steel lid in the pool floor (19300, up to 6 × 20 m), or inside an underwater bench (19400, for pools up to 6 m wide). You can choose these in the quote request.</p>
</section>

<section aria-label="Slat colour" style="padding-top: {{gap}}px">
<div style="padding: 0 {{pad}}px 30px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 14px 60px">
<h2 style="margin: 0; font-weight: 300; font-size: {{h2}}px; line-height: 1.04; letter-spacing: -.03em">Pick a slat colour</h2>
<p style="margin: 0; max-width: 27em">Press a colour below to see it on the pool. Light slats blend with pale stone. Dark slats make the pool look deeper. The two solar colours have a black layer that absorbs sunlight and warms the water. They do not make electricity. Colours can look different on your screen, so ask for samples.</p>
</div>
<div style="position: relative; overflow: hidden; height: {{colH}}px; background: #A69D90">
<div style="position: absolute; left: {{pic2.x}}px; top: {{pic2.y}}px; width: {{pic2.w}}px; height: {{pic2.h}}px">
<img src="img/open.webp" alt="{{colAlt}}" style="position: absolute; inset: 0; width: 100%; height: 100%; display: block">
<img src="{{sceneOld}}" alt="" style="position: absolute; left: 15%; top: 52%; width: 80%; height: 36%; display: block; clip-path: {{fullClip}}">
<img src="{{sceneNew}}" alt="" style="position: absolute; left: 15%; top: 52%; width: 80%; height: 36%; display: block; clip-path: {{wipeClip}}">
</div>
</div>
<div style="display: grid; grid-template-columns: repeat({{swN}}, minmax(0, 1fr))">
<sc-for list="{{cols}}" as="c" hint-placeholder-count="8"><button type="button" aria-pressed="{{c.on}}" onClick="{{c.pick}}" style="display: flex; flex-direction: column; justify-content: flex-start; align-items: stretch; border: 0; padding: 0; background: #FFFFFF; cursor: pointer; text-align: left; font: {{c.wt}} 20px/1.2 Ysabeau, Optima, sans-serif; color: #1B2430"><span style="display: block; height: {{swH}}px; background-image: url({{c.img}}); background-size: {{swT}}px auto; background-repeat: repeat-x"></span><span style="display: block; padding: 14px 0 12px {{swPad}}px"><span style="display: inline-block; padding-bottom: 4px; border-bottom: 3px solid {{c.bar}}">{{c.name}}</span></span></button></sc-for>
</div>
</section>

<div style="position: sticky; bottom: 0; z-index: 2; margin-top: 28px; background: #1B2430; color: #FFFFFF; padding: 12px {{pad}}px; display: flex; justify-content: space-between; align-items: center; gap: 12px 32px">
<span style="line-height: 1.25">{{short}}</span>
<button type="button" class="press solid" onClick="{{useSetup}}" style="flex: none; min-height: 48px; padding: 0 clamp(12px, 3vw, 22px); border: 0; background: #FFFFFF; color: #1B2430; font: 600 19px/1 Ysabeau, Optima, sans-serif; cursor: pointer">Quote this setup</button>
</div>
</div>

<section aria-label="At night" style="position: relative">
<img src="img/dusk.webp" alt="Closed cover glowing turquoise at dusk beside the lit house" style="display: block; width: 100%; height: {{duskH}}px; object-fit: cover; object-position: 50% 78%">
<h2 style="{{duskText}}">Pool lights shine through the closed cover</h2>
</section>

<section aria-label="Facts for your order" style="max-width: 1440px; margin: 0 auto; box-sizing: border-box; padding: {{gap}}px {{pad}}px; display: grid; grid-template-columns: {{factCols}}; gap: 32px {{colGap}}px">
<h2 style="margin: 0; font-weight: 300; font-size: {{h2}}px; line-height: 1.04; letter-spacing: -.03em; text-wrap: balance">Before you order</h2>
<dl style="margin: 0; display: grid; grid-template-columns: {{dlCols}}; gap: 26px 48px">
<sc-for list="{{facts}}" as="f" hint-placeholder-count="6"><div><dt style="font-weight: 600">{{f.k}}</dt><dd style="margin: 2px 0 0">{{f.v}}</dd></div></sc-for>
</dl>
</section>

<section class="faq" aria-label="Common questions" style="max-width: 1440px; margin: 0 auto; box-sizing: border-box; padding: 0 {{pad}}px {{gap}}px; display: grid; grid-template-columns: {{factCols}}; gap: 32px {{colGap}}px">
<h2 style="margin: 0; font-weight: 300; font-size: {{h2}}px; line-height: 1.04; letter-spacing: -.03em; text-wrap: balance">Common questions</h2>
<div>
<details><summary>What is an automatic slatted pool cover?</summary><p>A row of floating plastic slats joined together. A motor rolls it over the pool to close it, and rolls it back up to open it. It comes with a remote control.</p></details>
<details><summary>Which pool shapes can one cover fit?</summary><p>Rectangular, Roman-end, cut-corner and tapered pools. The roll needs one straight end, and the pool must not get wider from there. For an oval or freeform pool, send us the plan.</p></details>
<details><summary>Where can the roll go?</summary><p>Under water behind a low wall (model 19200), on the deck (18100), inside a bench (18200), inside a bench that slides on rails (18300), in a pit with a lid beside the pool (19100), under a steel lid in the pool floor (19300) or inside an underwater bench (19400).</p></details>
<details><summary>Can a slatted cover be added to an existing pool?</summary><p>Yes. With model 18100, the roll stands on the deck at one end of the pool and needs little or no masonry. A submerged cover suits new builds and pools under renovation.</p></details>
<details><summary>What are the slats made of, and which colours are there?</summary><p>The slats are hollow polycarbonate, 14 mm thick. The colours are solar blue/black, solar clear black, clear blue, crystal, ivory, beige, light blue and grey. The two solar colours have a black layer that absorbs sunlight and warms the water. They do not make electricity.</p></details>
<details><summary>What is the warranty on a Poolmax cover?</summary><p>Three years on the slats and the motor.</p></details>
<details><summary>What is the largest pool a cover can fit?</summary><p>Covers on the deck (18100), in a bench (18200) or on rails (18300) fit pools up to 7 × 20 m. The other models do not all reach that size, so send us your pool size.</p></details>
<details><summary>How long does an order take, and is there a minimum?</summary><p>A cover takes 15 days to make, plus shipping. There is no minimum order, so you can order a single cover.</p></details>
<details><summary>Do you supply dealers and importers?</summary><p>Yes. Poolmax supplies pool builders, dealers and importers, and exports to Oceania, Europe, Asia, North America and South America. Tell us your company, country and quantity in the request.</p></details>
<details><summary>How do I ask for a quote?</summary><p>Set your pool size, roll position and slat colour on this page, add your company and country, then send the request by email or WhatsApp.</p></details>
</div>
</section>

<section ref="{{quoteRef}}" aria-label="Your request" style="background: #E4EAEC">
<div class="quote" style="max-width: 1440px; margin: 0 auto; box-sizing: border-box; padding-left: {{pad}}px; padding-right: {{pad}}px">
<div class="order">
<figure class="plan"><div aria-hidden="true"><div style="{{mini.box}}"><div style="{{mini.cope}}"></div><div style="{{mini.pool}}"><div style="{{mini.slats}}"></div></div></div></div><figcaption>{{caption}}</figcaption></figure>
<div class="sum">
<h2>Your quote request</h2>
<div class="fields">
<label>Length (4 to 20 m)<input placeholder="Type here" type="number" inputmode="decimal" min="4" max="20" step="any" aria-invalid="{{bad.L}}" value="{{Lq}}" onInput="{{typeL}}" onChange="{{doneL}}"></label>
<label>Width (2.5 to 7 m)<input placeholder="Type here" type="number" inputmode="decimal" min="2.5" max="7" step="any" aria-invalid="{{bad.W}}" value="{{Wq}}" onInput="{{typeW}}" onChange="{{doneW}}"></label>
<label>Shape<select value="{{shape}}" onChange="{{setShape}}"><sc-for list="{{shapeOpts}}" as="o"><option value="{{o.v}}">{{o.t}}</option></sc-for></select></label>
<label>Slat colour<select value="{{colIx}}" onChange="{{setCol}}"><sc-for list="{{colOpts}}" as="o"><option value="{{o.v}}">{{o.t}}</option></sc-for></select></label>
<label class="full">Roll position<select value="{{mech}}" onChange="{{setMech}}"><sc-for list="{{mechOpts}}" as="o"><option value="{{o.v}}">{{o.t}}</option></sc-for></select></label>
<label class="full">Country or region<select autocomplete="country-name" value="{{country}}" onChange="{{setCountry}}"><sc-for list="{{countryOpts}}" as="o"><option value="{{o.v}}">{{o.t}}</option></sc-for></select></label>
<label>Company<input placeholder="Type here" type="text" autocomplete="organization" value="{{company}}" onInput="{{setCompany}}"></label>
<label>Number of covers<input placeholder="Type here" type="number" inputmode="numeric" min="1" step="1" aria-invalid="{{bad.qty}}" value="{{qty}}" onInput="{{setQty}}" onChange="{{doneQty}}"></label>
<label class="full">New or existing pool<select value="{{poolAge}}" onChange="{{setPool}}"><sc-for list="{{poolOpts}}" as="o"><option value="{{o.v}}">{{o.t}}</option></sc-for></select></label>
</div>
<sc-if value="{{check}}"><p class="extra">{{check}}</p></sc-if>
<sc-if value="{{stop}}"><p class="extra stop" role="alert">{{stop}}</p></sc-if>
<div class="{{sendCls}}" onClick="{{guard}}">
<a class="press solid" href="{{mail}}">Email this request</a><a class="press solid" href="{{chat}}" target="_blank" rel="noopener">Send on WhatsApp</a>
<button type="button" class="press solid" onClick="{{copy}}">{{copyLabel}}</button>
</div>
<p class="quote-note">The email goes to <a href="mailto:monica@poolmaxpool.com">monica@poolmaxpool.com</a>. You can also call or WhatsApp <a href="tel:+8613612818132" style="white-space: nowrap">+86 136 1281 8132</a>. If you have a pool plan or photo, attach it.</p>
</div>
</div>
</div>
</section>
<footer style="padding: 20px {{pad}}px 28px; font-size: 18px">Shenzhen Poolmax Pool Equipment Co., Ltd. makes pool equipment in Shenzhen, China, and exports to Oceania, Europe, Asia, North America and South America.<br>House, terrace and cutaway pictures are computer images, not real projects. The small installation pictures come from Poolmax.</footer>
</div>
`; document.body.appendChild(t); })();
(function () { var t = document.createElement('template'); t.id = 'view-solar'; t.dataset.title = "Solar Pool Heating Panel Manufacturer | Poolmax"; t.innerHTML = String.raw`
<div style="background: #FFFFFF; color: #1B2430; font: 400 20px/1.5 Ysabeau, Optima, 'Gill Sans', sans-serif; font-variant-numeric: lining-nums tabular-nums">
<header class="top" style="padding-left: {{pad}}px; padding-right: {{pad}}px">
<a class="logo" href="./" aria-label="Poolmax home"><img src="img/logo.webp" alt="" width="102" height="36"></a>
<nav aria-label="Products"><a href="covers.html">Pool covers</a><a href="solar.html" aria-current="page">Solar heating</a><a href="salt.html">Salt chlorinators</a><a class="all" href="./#more">More products</a><sc-if value="{{wide}}"><button type="button" class="press solid" onClick="{{toQuote}}" style="min-height: 44px; margin-left: 10px; padding: 0 20px; border: 0; background: #1B2430; color: #FFFFFF; font: 600 19px/1 Ysabeau, Optima, sans-serif; cursor: pointer">Get a quote</button></sc-if></nav>
</header>
<section ref="{{heroRef}}" aria-label="House through the day" style="position: relative; overflow: hidden; height: {{heroH}}px; background: linear-gradient(#8FA9BF, #C6D2D8)">
<div style="position: absolute; left: {{pic.x}}px; top: {{pic.y}}px; width: {{pic.w}}px; height: {{pic.h}}px"><sc-for list="{{frames}}" as="f" hint-placeholder-count="11"><img src="{{f.src}}" alt="{{f.alt}}" draggable="false" style="position: absolute; inset: 0; width: 100%; height: 100%; display: block; user-select: none; opacity: {{f.op}}"></sc-for></div>
<h1 style="position: absolute; left: {{pad}}px; top: {{h1Top}}px; margin: 0; font-weight: 300; font-size: {{h1Size}}px; line-height: .96; letter-spacing: -.035em; max-width: {{h1Max}}; pointer-events: none"><span style="display: block; margin: 0 0 12px 3px; font-weight: 600; font-size: 21px; line-height: 1.2; letter-spacing: 0">Solar pool heating panels</span>Heat the pool from the roof</h1>
<div style="{{track}}"><span style="{{trackBack}}"></span><span style="position: absolute; left: 0; right: 0; top: 50%; height: 2px; margin-top: -1px; background: #1B2430"></span><sc-for list="{{ticks}}" as="t" hint-placeholder-count="11"><span style="position: absolute; left: {{t.x}}%; top: 50%; width: 2px; height: 14px; margin: -7px 0 0 -1px; background: #1B2430"></span></sc-for>
<input class="vh" type="range" aria-label="Time of day" min="7" max="17" step="0.5" value="{{hour}}" onInput="{{setHour}}" onChange="{{setHour}}" style="position: absolute; opacity: 0; width: 1px; height: 1px">
<div style="position: absolute; left: {{hourX}}%; top: 50%; width: 0; height: 0"><sc-if value="{{hint.hero.on}}"><div style="{{hint.hero.at}}"><span class="ring" style="{{hint.hero.ring}}"></span><span class="tip" style="{{hint.hero.tip}}">{{hint.hero.text}}</span></div></sc-if><div class="grip" onPointerDown="{{dragTime}}" style="position: absolute; left: -36px; top: -36px; width: 72px; height: 72px; border-radius: 50%; background: #FFCB52; display: grid; place-items: center; cursor: ew-resize; touch-action: none; font-weight: 600; box-shadow: 0 6px 24px rgba(10,20,30,.35)">{{clock}}</div></div></div>
<div style="position: absolute; left: 0; bottom: 0; width: {{capW}}; box-sizing: border-box; background: #FFFFFF; padding: 22px {{noteR}}px 0 {{pad}}px"><p style="margin: 0 0 18px; line-height: 1.35">Black panels on the roof warm the pool water. They do not make electricity. Poolmax makes them for pool builders, dealers and importers.</p><div style="display: flex; gap: 8px"><button type="button" class="press solid" onClick="{{toPlan}}" style="{{main}}">Calculate your panels</button><sc-if value="{{ph}}"><button type="button" class="press" onClick="{{toQuote}}" style="{{quiet}}">Get a quote</button></sc-if></div></div>
</section>
<section aria-label="The collector" style="max-width: 1440px; margin: 0 auto; box-sizing: border-box; padding: {{gap}}px {{pad}}px; display: grid; grid-template-columns: {{slatCols}}; gap: 40px {{colGap}}px; align-items: end">
<img src="img/tubes.webp" alt="Rows of thin black tubes joining a wider header pipe on a metal roof" style="display: block; width: 100%; aspect-ratio: 5 / 6; object-fit: cover; object-position: 30% 50%">
<div style="min-width: 0"><h2 style="margin: 0; font-weight: 300; font-size: {{h2}}px; line-height: 1.04; letter-spacing: -.03em; text-wrap: balance">Pool water circulates through the panels, and the sun heats it</h2>
<p style="margin: 28px 0 0; max-width: 32em">Water enters the wide pipe at the bottom, rises through the thin tubes and picks up heat on the way.</p>
<p style="margin: 16px 0 0; max-width: 32em">The panels go on the roof, and the size of the pool decides how many you need. In full sun, plan a panel area equal to 70% of the water surface for Ezy panels, or 30% for glass-covered Maxi panels. The general guide from <a href="https://spasa.com.au/pool-and-spa-owners/faqs-tips-and-tricks/solar-pool-heating">SPASA Australia</a> is more cautious: at least 80%. Tell us if you want us to use that.</p></div>
</section>
<section aria-label="Ezy and Maxi panels compared" style="max-width: 1440px; margin: 0 auto; box-sizing: border-box; padding: 0 {{pad}}px {{gap}}px">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 14px 60px; padding-bottom: 34px"><h2 style="margin: 0; font-weight: 300; font-size: {{h2}}px; line-height: 1.04; letter-spacing: -.03em">Ezy or Maxi?</h2><p style="margin: 0; max-width: 27em">These are our two main panels. Ezy is light but covers more of the roof. Maxi is much heavier, but needs less than half the area.</p></div>
<div style="display: grid; grid-template-columns: {{pairCols}}; gap: 44px 40px">
<sc-for list="{{pair}}" as="q"><div style="min-width: 0"><img src="{{q.img}}" alt="{{q.alt}}" width="1000" height="600" loading="lazy" style="display: block; width: 100%; height: auto; aspect-ratio: 5 / 3; object-fit: cover"><h3 style="margin: 22px 0 6px; font-weight: 400; font-size: 32px; line-height: 1.15; letter-spacing: -.015em">{{q.name}}</h3><p style="margin: 0 0 18px; max-width: 30em">{{q.text}}</p><button type="button" class="press solid" onClick="{{q.pick}}" style="{{btn}}">{{q.label}}</button></div></sc-for>
</div>
<div role="table" aria-label="Ezy and Maxi panel details" style="margin-top: 48px">
<div role="row" style="{{cmpRow}}; font-weight: 600"><span role="columnheader" aria-label="Detail" style="{{cmpHead}}"></span><span role="columnheader">Ezy</span><span role="columnheader">Maxi</span></div>
<sc-for list="{{compare}}" as="r"><div role="row" style="{{cmpRow}}; border-top: 1px solid #C3CDD1"><span role="rowheader" style="{{cmpHead}}; font-weight: 600">{{r.k}}</span><span role="cell">{{r.a}}</span><span role="cell">{{r.b}}</span></div></sc-for>
</div>
<p style="margin: 20px 0 0; max-width: 46em">There is also a flexible EPDM rubber strip, 0.38 or 0.72 m wide and 3 or 6 m long. Choose it under Panel type below.</p>
<div style="margin-top: {{gapS}}px; display: grid; grid-template-columns: {{pairCols}}; gap: 30px 40px; align-items: center">
<div style="position: relative; min-width: 0"><img src="img/maxi-layers.webp" alt="Maxi panel cut open to show the glass, tubes, insulation and tray. It is 2 m long and 1 m wide" width="860" height="632" loading="lazy" style="display: block; width: 100%; height: auto"><svg viewBox="0 0 860 632" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%"><circle cx="713" cy="436" r="22" fill="#1B2430"></circle><text x="713" y="446" text-anchor="middle" fill="#FFFFFF" font-size="28" font-weight="600">1</text><circle cx="660" cy="606" r="22" fill="#1B2430"></circle><text x="660" y="616" text-anchor="middle" fill="#FFFFFF" font-size="28" font-weight="600">2</text><circle cx="565" cy="606" r="22" fill="#1B2430"></circle><text x="565" y="616" text-anchor="middle" fill="#FFFFFF" font-size="28" font-weight="600">3</text><circle cx="486" cy="606" r="22" fill="#1B2430"></circle><text x="486" y="616" text-anchor="middle" fill="#FFFFFF" font-size="28" font-weight="600">4</text><circle cx="740" cy="288" r="22" fill="#1B2430"></circle><text x="740" y="298" text-anchor="middle" fill="#FFFFFF" font-size="28" font-weight="600">5</text><circle cx="40" cy="186" r="22" fill="#1B2430"></circle><text x="40" y="196" text-anchor="middle" fill="#FFFFFF" font-size="28" font-weight="600">6</text><circle cx="232" cy="121" r="22" fill="#1B2430"></circle><text x="232" y="131" text-anchor="middle" fill="#FFFFFF" font-size="28" font-weight="600">7</text></svg></div>
<div style="min-width: 0"><h3 style="margin: 0 0 14px; font-weight: 400; font-size: 32px; line-height: 1.15; letter-spacing: -.015em">Inside a Maxi panel</h3><ol style="margin: 0; padding-left: 1.4em; max-width: 30em"><li style="padding: 4px 0 4px 6px">Toughened glass lets the sun in and keeps the wind off.</li><li style="padding: 4px 0 4px 6px">Silicone rubber tubes carry the pool water and take up the heat.</li><li style="padding: 4px 0 4px 6px">Insulation slows heat loss through the back.</li><li style="padding: 4px 0 4px 6px">A tray closes the panel underneath.</li><li style="padding: 4px 0 4px 6px">An aluminium frame holds it all together.</li><li style="padding: 4px 0 4px 6px">PPR header pipes bring the water in and out.</li><li style="padding: 4px 0 4px 6px">PPR swivel unions join one panel to the next.</li></ol></div>
</div>
</section>
<div style="position: relative">
<section ref="{{planRef}}" aria-label="Your house from above">
<div style="padding: 0 {{pad}}px 30px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 14px 60px"><h2 style="margin: 0; font-weight: 300; font-size: {{h2}}px; line-height: 1.04; letter-spacing: -.03em; text-wrap: balance">Turn the house to match yours</h2><p style="margin: 0; max-width: 27em">This is your house from above. Turn the roof until the panels face the right way, then set the pool size. The sun shows where the light falls and does not change the result.</p></div>
<div style="position: relative; overflow: hidden; height: {{stage.h}}px; background: #4C5C2C"><div style="{{stage.box}}">
<img src="img/lawn.webp" alt="Lawn and paved terrace seen from above" draggable="false" style="position: absolute; inset: 0; width: 100%; height: 100%; display: block; user-select: none">
<div style="{{cope}}"></div><div style="{{water}}"><span style="{{waterFill}}"></span><span style="{{waterShade}}"></span></div><output style="{{poolText}}">{{Lt}} × {{Wt}} m</output>
<div style="{{shadowWrap}}"><div style="{{shadow}}"></div></div>
<svg viewBox="0 0 28 14.64" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none"><path d="{{sunPath}}" fill="none" stroke="#FFFFFF" stroke-width=".05"></path><path d="{{sunTicks}}" fill="none" stroke="#FFFFFF" stroke-width=".05"></path><path d="M1.2 13.9V11.6M.85 12.2L1.2 11.6L1.55 12.2" fill="none" stroke="#FFFFFF" stroke-width=".07"></path></svg><span style="{{north}}">North</span>
<div ref="{{houseRef}}" style="{{houseAt}}">
<div class="house" onPointerDown="{{dragHouse}}" style="{{house}}"><div style="{{slopeA}}"><span style="{{shadeA}}"></span><span style="{{coll}}"><span style="{{collGlow}}"></span></span></div><div style="{{slopeB}}"><span style="{{shadeB}}"></span></div><span style="{{ridge}}"></span></div>
<div style="{{turnAt}}"><sc-if value="{{hint.az.on}}"><div style="{{hint.az.at}}"><span class="ring" style="{{hint.az.ring}}"></span><span class="tip" style="{{hint.az.tip}}">{{hint.az.text}}</span></div></sc-if><div class="grip" onPointerDown="{{dragHouse}}" aria-hidden="true" style="{{gripDark}}; cursor: grab"><svg width="40" height="40" viewBox="0 0 30 30"><path d="M4 20A14 14 0 0 1 26 20M3.500 12.5L4 20L11.5 19M26.500 12.5L26 20L18.5 19" fill="none" stroke="#FFFFFF" stroke-width="2"></path></svg></div></div>
<div style="{{sunAt}}"><sc-if value="{{hint.sun.on}}"><div style="{{hint.sun.at}}"><span class="ring" style="{{hint.sun.ring}}"></span><span class="tip" style="{{hint.sun.tip}}">{{hint.sun.text}}</span></div></sc-if><div class="grip" onPointerDown="{{dragSun}}" aria-hidden="true" style="{{gripSun}}; cursor: grab"><span style="{{upright}}">{{clock}}</span></div></div>
</div>
<div style="{{sizeAt}}"><sc-if value="{{hint.L.on}}"><div style="{{hint.L.at}}"><span class="ring" style="{{hint.L.ring}}"></span><span class="tip" style="{{hint.L.tip}}">{{hint.L.text}}</span></div></sc-if><div class="grip" onPointerDown="{{dragSize}}" aria-hidden="true" style="{{gripDark}}; cursor: {{curS}}"><svg width="28" height="28" viewBox="0 0 30 30"><path d="M7 14V7H14M16 23H23V16M7 7L23 23" fill="none" stroke="#FFFFFF" stroke-width="2"></path></svg></div></div>
</div></div>
<div style="padding: 26px {{pad}}px 0; display: flex; flex-wrap: wrap; gap: 24px 48px; align-items: flex-end; justify-content: space-between">
<label style="max-width: 100%"><span style="display: block; margin-bottom: 6px">Panel type</span><select value="{{panelIx}}" onChange="{{setPanel}}" style="{{boxSel}}; max-width: 100%"><sc-for list="{{panelOpts}}" as="o"><option value="{{o.v}}">{{o.t}}</option></sc-for></select></label>
<label><span style="display: block; margin-bottom: 6px">Nearest city</span><select value="{{city}}" onChange="{{setCity}}" style="{{boxSel}}"><sc-for list="{{cities}}" as="o" hint-placeholder-count="5"><option value="{{o.v}}">{{o.t}}</option></sc-for></select></label>
<sc-for list="{{steps}}" as="d" hint-placeholder-count="3"><div><span style="display: block; margin-bottom: 6px">{{d.name}}</span><div style="display: flex; align-items: center; gap: 6px"><button type="button" class="press solid" aria-label="{{d.less}}" onClick="{{d.down}}" style="{{sq}}"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 9H16" stroke="currentColor" stroke-width="2"></path></svg></button><span style="min-width: 84px; text-align: center; font-size: 30px; font-weight: 300; line-height: 48px">{{d.val}}</span><button type="button" class="press solid" aria-label="{{d.more}}" onClick="{{d.up}}" style="{{sq}}"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 9H16M9 2V16" stroke="currentColor" stroke-width="2"></path></svg></button></div></div></sc-for>
<div style="max-width: 100%"><span style="display: block">Panel area needed</span><output style="display: block; font-size: 60px; font-weight: 300; line-height: 1; letter-spacing: -.03em">{{need}} m²</output><span style="display: block; margin-top: 8px">{{count}} {{unit}}, model {{code}}, {{total}} m² in total</span></div>
</div>
<p style="margin: 20px 0 0; padding: 0 {{pad}}px; max-width: 46em" aria-live="polite">{{verdict}}</p>
<p style="margin: 8px 0 0; padding: 0 {{pad}}px; max-width: 46em">This is a first estimate. Shade, a cooler climate or a longer season may need more panels. We’ll confirm the number in your quote.</p>
</section>
<section aria-label="Compare roof faces" style="margin-top: {{gap}}px; background: #E4EAEC; padding: {{gapS}}px {{pad}}px">
<div style="max-width: 1344px; margin: 0 auto; display: grid; grid-template-columns: {{faceCols}}; gap: 34px {{colGap}}px; align-items: center">
<div style="min-width: 0"><h2 style="margin: 0; font-weight: 300; font-size: {{h2}}px; line-height: 1.04; letter-spacing: -.03em; text-wrap: balance">Which way should the panels face?</h2><p style="margin: 24px 0 0; max-width: 28em">Each bar shows the panel area your pool needs if the panels face that way, near {{cityName}} on a {{tilt}}° roof. A shorter bar means less panel area, so you may need fewer panels. Press a bar to choose it.</p></div>
<div style="min-width: 0"><sc-for list="{{faces}}" as="f" hint-placeholder-count="8"><button type="button" aria-pressed="{{f.on}}" onClick="{{f.pick}}" style="display: grid; grid-template-columns: 112px minmax(0, 1fr); align-items: center; gap: 12px; width: 100%; min-height: 48px; padding: 3px 0; border: 0; background: none; color: #1B2430; text-align: left; cursor: pointer; font: {{f.wt}} 20px/1.2 Ysabeau, Optima, sans-serif; font-variant-numeric: lining-nums tabular-nums"><span>{{f.name}}</span><span style="display: flex; align-items: center; gap: 12px"><span class="bar" style="display: block; flex: none; height: 30px; width: calc({{f.f}} * (100% - 76px)); background: {{f.bg}}"></span><span style="white-space: nowrap">{{f.m2}} m²</span></span></button></sc-for></div>
</div></section>
<div style="position: sticky; bottom: 0; z-index: 2; margin-top: 28px; background: #1B2430; color: #FFFFFF; padding: 12px {{pad}}px; display: flex; justify-content: space-between; align-items: center; gap: 12px 32px">
<span style="line-height: 1.25">{{short}}</span>
<button type="button" class="press solid" onClick="{{useSetup}}" style="flex: none; min-height: 48px; padding: 0 clamp(12px, 3vw, 22px); border: 0; background: #FFFFFF; color: #1B2430; font: 600 19px/1 Ysabeau, Optima, sans-serif; cursor: pointer">Quote this setup</button>
</div>
</div>
<section aria-label="Facts for your order" style="max-width: 1440px; margin: 0 auto; box-sizing: border-box; padding: {{gap}}px {{pad}}px; display: grid; grid-template-columns: {{factCols}}; gap: 32px {{colGap}}px">
<div style="min-width: 0"><h2 style="margin: 0; font-weight: 300; font-size: {{h2}}px; line-height: 1.04; letter-spacing: -.03em; text-wrap: balance">Before you order</h2><img src="img/solar.webp" alt="Black solar collectors on the roof of a brick house, with the pool in front" style="display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; margin-top: 32px"></div>
<dl style="margin: 0; display: grid; grid-template-columns: {{dlCols}}; gap: 26px 48px; align-content: start"><sc-for list="{{facts}}" as="f" hint-placeholder-count="6"><div><dt style="font-weight: 600">{{f.k}}</dt><dd style="margin: 2px 0 0">{{f.v}}</dd></div></sc-for></dl>
</section>
<section class="faq" aria-label="Common questions" style="max-width: 1440px; margin: 0 auto; box-sizing: border-box; padding: 0 {{pad}}px {{gap}}px; display: grid; grid-template-columns: {{factCols}}; gap: 32px {{colGap}}px">
<h2 style="margin: 0; font-weight: 300; font-size: {{h2}}px; line-height: 1.04; letter-spacing: -.03em; text-wrap: balance">Common questions</h2>
<div>
<details><summary>How does solar pool heating work?</summary><p>The filter pump sends pool water through black tubes on the roof. The sun heats the water on the way, and it flows back into the pool warmer.</p></details>
<details><summary>Do these panels make electricity?</summary><p>No. They only heat pool water. Solar panels that make electricity are a different product.</p></details>
<details><summary>Which solar panels does Poolmax make?</summary><p>Three types, also called solar collectors. Ezy panels are polypropylene, 1 m wide and 2, 3 or 4 m long. Maxi panels are covered with toughened glass and measure 1.6 × 0.7, 2 × 0.7 or 2 × 1 m. EPDM strips are flexible rubber, 0.38 or 0.72 m wide and 3 or 6 m long.</p></details>
<details><summary>What is the difference between Ezy and Maxi panels?</summary><p>An Ezy panel is one piece of black polypropylene, with no glass on top. It is light but covers more of the roof. A Maxi panel has toughened glass and insulation that help it hold on to heat. It is much heavier but needs less roof area.</p></details>
<details><summary>How many panels does my pool need?</summary><p>It depends on the pool size, the panel type, which way the panels face, the roof angle and where you are. The planner on this page gives an estimate, and we confirm the number in your quote. Cooler climates may need more panels.</p></details>
<details><summary>Which way should the panels face?</summary><p>A roof facing the equator usually gets the most sun: north in the southern hemisphere and south in the northern hemisphere. The planner compares all eight directions for your city.</p></details>
<details><summary>What is the warranty on solar panels?</summary><p>Five years on Ezy panels, Maxi panels and EPDM strips.</p></details>
<details><summary>How long does an order take, and is there a minimum?</summary><p>Solar panels take 15 days to make, plus shipping. There is no minimum order, so you can order for a single pool.</p></details>
<details><summary>Do you supply dealers and importers?</summary><p>Yes. Poolmax supplies pool builders, dealers and importers, and exports to Oceania, Europe, Asia, North America and South America. Tell us your company, country and quantity in the request.</p></details>
<details><summary>How do I ask for a quote?</summary><p>Set your pool size, city, roof and panel type on this page, add your company and country, then send the request by email or WhatsApp.</p></details>
</div>
</section>

<section ref="{{quoteRef}}" aria-label="Your request" style="background: #E4EAEC">
<div class="quote" style="max-width: 1440px; margin: 0 auto; box-sizing: border-box; padding-left: {{pad}}px; padding-right: {{pad}}px">
<div class="order">
<figure class="plan"><div aria-hidden="true"><div style="{{mini.box}}"><div style="{{mini.cope}}"></div><div style="{{mini.pool}}"></div></div></div><figcaption>{{caption}}</figcaption></figure>
<div class="sum">
<h2>Your quote request</h2>
<div class="fields roof">
<label>Length (4 to 12 m)<input placeholder="Type here" type="number" inputmode="decimal" min="4" max="12" step="any" aria-invalid="{{bad.L}}" value="{{Lq}}" onInput="{{typeL}}" onChange="{{doneL}}"></label>
<label>Width (2.5 to 6 m)<input placeholder="Type here" type="number" inputmode="decimal" min="2.5" max="6" step="any" aria-invalid="{{bad.W}}" value="{{Wq}}" onInput="{{typeW}}" onChange="{{doneW}}"></label>
<label>Roof angle (5 to 45°)<input placeholder="Type here" type="number" inputmode="decimal" min="5" max="45" step="any" aria-invalid="{{bad.tilt}}" value="{{Tq}}" onInput="{{typeT}}" onChange="{{doneT}}"></label>
<label class="half">Panel direction<select value="{{faceIx}}" onChange="{{setFace}}"><sc-for list="{{faceOpts}}" as="o"><option value="{{o.v}}">{{o.t}}</option></sc-for></select></label>
<label class="half wide">City<select value="{{cityQ}}" onChange="{{setCityQ}}"><sc-for list="{{cityOpts}}" as="o"><option value="{{o.v}}">{{o.t}}</option></sc-for></select></label>
<sc-if value="{{other}}"><label class="row">Your city<input placeholder="Type here" type="text" autocomplete="address-level2" value="{{town}}" onInput="{{setTown}}"></label></sc-if>
<label class="most">Panel type<select value="{{panelQ}}" onChange="{{setPanel}}"><sc-for list="{{quoteOpts}}" as="o"><option value="{{o.v}}">{{o.t}}</option></sc-for></select></label>
<label>Number of pools<input placeholder="Type here" type="number" inputmode="numeric" min="1" step="1" aria-invalid="{{bad.qty}}" value="{{qty}}" onInput="{{setQty}}" onChange="{{doneQty}}"></label>
<label class="half">Company<input placeholder="Type here" type="text" autocomplete="organization" value="{{company}}" onInput="{{setCompany}}"></label>
<label class="half wide">Country or region<select autocomplete="country-name" value="{{country}}" onChange="{{setCountry}}"><sc-for list="{{countryOpts}}" as="o"><option value="{{o.v}}">{{o.t}}</option></sc-for></select></label>
<label class="half wide">Roof notes<input placeholder="Such as material, shade, free area" type="text" value="{{roofNotes}}" onInput="{{setRoofNotes}}"></label>
<label class="half wide">Months of use, water temperature<input placeholder="Such as May to September, 28 °C" type="text" value="{{months}}" onInput="{{setMonths}}"></label>
</div>
<p class="extra">{{estimate}}</p>
<sc-if value="{{stop}}"><p class="extra stop" role="alert">{{stop}}</p></sc-if>
<div class="{{sendCls}}" onClick="{{guard}}"><a class="press solid" href="{{mail}}">Email this request</a><a class="press solid" href="{{chat}}" target="_blank" rel="noopener">Send on WhatsApp</a><button type="button" class="press solid" onClick="{{copy}}">{{copyLabel}}</button></div>
<p class="quote-note">The email goes to <a href="mailto:monica@poolmaxpool.com">monica@poolmaxpool.com</a>. You can also call or WhatsApp <a href="tel:+8613612818132" style="white-space: nowrap">+86 136 1281 8132</a>. {{ask}}</p>
</div>
</div>
</div>
</section>
<footer style="padding: 20px {{pad}}px 28px; font-size: 18px">Shenzhen Poolmax Pool Equipment Co., Ltd. makes pool equipment in Shenzhen, China, and exports to Oceania, Europe, Asia, North America and South America.<br>House, roof and terrace pictures are computer images, not real projects. The brick house and panel pictures come from Poolmax.</footer>
</div>
`; document.body.appendChild(t); })();
(function () { var t = document.createElement('template'); t.id = 'view-salt'; t.dataset.title = "Salt Water Chlorinator Manufacturer, 5 to 50 g/h | Poolmax"; t.innerHTML = String.raw`
<div style="background: #FFFFFF; color: #1B2430; font: 400 20px/1.5 Ysabeau, Optima, 'Gill Sans', sans-serif; font-variant-numeric: lining-nums tabular-nums">
<header class="top" style="padding-left: {{pad}}px; padding-right: {{pad}}px">
<a class="logo" href="./" aria-label="Poolmax home"><img src="img/logo.webp" alt="" width="102" height="36"></a>
<nav aria-label="Products"><a href="covers.html">Pool covers</a><a href="solar.html">Solar heating</a><a href="salt.html" aria-current="page">Salt chlorinators</a><a class="all" href="./#more">More products</a><sc-if value="{{wide}}"><button type="button" class="press solid" onClick="{{toQuote}}" style="min-height: 44px; margin-left: 10px; padding: 0 20px; border: 0; background: #1B2430; color: #FFFFFF; font: 600 19px/1 Ysabeau, Optima, sans-serif; cursor: pointer">Get a quote</button></sc-if></nav>
</header>
<section ref="{{heroRef}}" aria-label="Clear water spreading through a green pool" style="position: relative; overflow: hidden; height: {{heroH}}px; background: linear-gradient(#8FA9BF, #C6D2D8)">
<div style="position: absolute; left: {{pic.x}}px; top: {{pic.y}}px; width: {{pic.w}}px; height: {{pic.h}}px"><img src="img/murky.webp" alt="Green pool beside a low house, turning clear from the far end" draggable="false" style="position: absolute; inset: 0; width: 100%; height: 100%; display: block; user-select: none"><sc-for list="{{spread}}" as="f" hint-placeholder-count="4"><img src="img/clear.webp" alt="" draggable="false" style="position: absolute; inset: 0; width: 100%; height: 100%; display: block; user-select: none; pointer-events: none; opacity: {{f.op}}; clip-path: {{f.clip}}"></sc-for></div>
<h1 style="position: absolute; left: {{pad}}px; top: {{h1Top}}px; margin: 0; font-weight: 300; font-size: {{h1Size}}px; line-height: .96; letter-spacing: -.035em; max-width: {{h1Max}}; pointer-events: none"><span style="display: block; margin: 0 0 12px 3px; font-weight: 600; font-size: 21px; line-height: 1.2; letter-spacing: 0">Salt water chlorinators</span>Pool chlorine, made from salt</h1>
<div style="position: absolute; left: 0; bottom: 0; box-sizing: border-box; width: {{noteW}}px; background: #FFFFFF; padding: 22px {{noteR}}px 0 {{pad}}px"><span class="illus">Illustration</span><p style="margin: 0 0 18px; line-height: 1.35">Your pool makes its own chlorine from a little salt, so you don’t have to add it by hand every day. Poolmax makes the units for pool builders, dealers and importers.</p><div style="display: flex; gap: 8px"><button type="button" class="press solid" onClick="{{toPlan}}" style="{{main}}">Find your model</button><sc-if value="{{ph}}"><button type="button" class="press" onClick="{{toQuote}}" style="{{quiet}}">Get a quote</button></sc-if></div></div>
<input class="vh" type="range" aria-label="How far the clear water has spread" min="0" max="100" step="5" value="{{Xr}}" onInput="{{setX}}" onChange="{{setX}}" style="position: absolute; opacity: 0; width: 1px; height: 1px">
<div style="position: absolute; left: {{hx}}px; top: {{hy}}px; width: 0; height: 0"><sc-if value="{{hint.hero.on}}"><div style="{{hint.hero.at}}"><span class="ring" style="{{hint.hero.ring}}"></span><span class="tip" style="{{hint.hero.tip}}">{{hint.hero.text}}</span></div></sc-if><div class="grip" onPointerDown="{{dragX}}" style="position: absolute; left: -36px; top: -36px; width: 72px; height: 72px; border-radius: 50%; background: #FFFFFF; display: grid; place-items: center; cursor: grab; touch-action: none; box-shadow: 0 6px 24px rgba(10,20,30,.35)"><svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true" style="transform: rotate(-27deg)"><path d="M4 17H30M11 10L4 17L11 24M23 10L30 17L23 24" fill="none" stroke="#1B2430" stroke-width="2"></path></svg></div></div>
</section>
<section aria-label="How it works" style="max-width: 1440px; margin: 0 auto; box-sizing: border-box; padding: {{gap}}px {{pad}}px; display: grid; grid-template-columns: {{slatCols}}; gap: 40px {{colGap}}px; align-items: end">
<img src="img/saltpile.webp" alt="Heap of coarse white salt crystals" style="display: block; width: 100%; aspect-ratio: {{saltShape}}; object-fit: cover; order: {{saltOrder}}">
<div style="min-width: 0"><h2 style="margin: 0; font-weight: 300; font-size: {{h2}}px; line-height: 1.04; letter-spacing: -.03em; text-wrap: balance">How it works</h2>
<ol class="how">
<li><svg viewBox="0 0 112 84" aria-hidden="true"><path d="M14 46V72H98V46" fill="#3F8F96"></path><path d="M8 40H14V72H98V40H104" fill="none" stroke="#1B2430" stroke-width="2"></path><path d="M62 8L88 16L80 38L56 24Z" fill="#FFFFFF" stroke="#1B2430" stroke-width="2" stroke-linejoin="round"></path><g fill="#FFFFFF" stroke="#1B2430"><rect x="47" y="26" width="5" height="5"></rect><rect x="41" y="34" width="5" height="5"></rect><rect x="49" y="38" width="5" height="5"></rect></g><g fill="#FFFFFF"><rect x="42" y="52" width="5" height="5"></rect><rect x="28" y="60" width="5" height="5"></rect><rect x="56" y="59" width="5" height="5"></rect><rect x="74" y="54" width="5" height="5"></rect></g></svg><span><b>1. Add a little salt to the pool.</b> About 3 to 4 kg for every 1,000 litres of water.</span></li>
<li><svg viewBox="0 0 112 84" aria-hidden="true"><path d="M0 34H112V58H0Z" fill="#3F8F96"></path><path d="M0 34H28M84 34H112M0 58H28M84 58H112" stroke="#1B2430" stroke-width="2"></path><rect x="28" y="24" width="56" height="44" fill="#3F8F96" stroke="#1B2430" stroke-width="2"></rect><path d="M40 30V62M50 30V62M60 30V62M70 30V62" stroke="#1B2430" stroke-width="3"></path><path d="M50 24V12H60V24" fill="none" stroke="#1B2430" stroke-width="2"></path><g fill="#FFFFFF"><rect x="5" y="39" width="5" height="5"></rect><rect x="15" y="47" width="5" height="5"></rect></g><path d="M90 46H104M99 41L104 46L99 51" fill="none" stroke="#FFFFFF" stroke-width="2"></path></svg><span><b>2. The unit turns salt into chlorine.</b> Pool water flows between metal plates, in a part called the cell. A low electric current does the work.</span></li>
<li><svg viewBox="0 0 112 84" aria-hidden="true"><path d="M14 40V72H98V40Z" fill="#7CC4C8"></path><path d="M8 34H14V72H98V34H104" fill="none" stroke="#1B2430" stroke-width="2"></path><path d="M42 21A17 17 0 0 1 72 21M72 11V22H61" fill="none" stroke="#1B2430" stroke-width="2"></path><path d="M34 57L42 65L57 49" fill="none" stroke="#FFFFFF" stroke-width="4"></path><g fill="#FFFFFF"><rect x="70" y="48" width="5" height="5"></rect><rect x="82" y="58" width="5" height="5"></rect></g></svg><span><b>3. The chlorine disinfects the water.</b> Then most of it turns back into salt, and the unit uses it again.</span></li>
</ol>
<dl class="asked">
<div><dt>Is it like sea water?</dt><dd>No. The pool has 0.3 to 0.4% salt, about a tenth of the salt in sea water.</dd></div>
<div><dt>Is it chlorine-free?</dt><dd>No. Chlorine still cleans the pool. The unit makes it for you.</dd></div>
</dl></div>
</section>
<div style="position: relative">
<section ref="{{planRef}}" aria-label="Your pool from above">
<div style="padding: 0 {{pad}}px 30px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 14px 60px"><h2 style="margin: 0; font-weight: 300; font-size: {{h2}}px; line-height: 1.04; letter-spacing: -.03em; text-wrap: balance">How much chlorine does your pool need?</h2><p style="margin: 0; max-width: 27em">This is your pool from above. Drag the black circle to set the size. Then press everything below that is true for your pool.</p></div>
<div style="position: relative; overflow: hidden; height: {{stage.h}}px; background: #A79F93"><div style="{{stage.box}}">
<img src="img/pave.webp" alt="Paved terrace seen from above" draggable="false" style="position: absolute; inset: 0; width: 101%; height: 101%; max-width: none; display: block; user-select: none">
<div style="{{cope}}"></div><div style="{{water}}"><span style="{{waterShade}}"></span><img class="obj" src="img/leaves.webp" alt="" draggable="false" style="{{leaves}}"><img class="obj" src="img/ring.webp" alt="" draggable="false" style="{{ring}}"><img class="obj" src="img/ball.webp" alt="" draggable="false" style="{{ball}}"></div>
<img class="obj" src="img/dog.webp" alt="" draggable="false" style="{{dog}}"><img class="obj" src="img/parasol.webp" alt="" draggable="false" style="{{parasol}}"><img class="obj" src="img/beds.webp" alt="" draggable="false" style="{{beds}}">
<output style="{{poolText}}">{{Lt}} × {{Wt}} m</output>
<div style="{{sizeAt}}"><sc-if value="{{hint.L.on}}"><div style="{{hint.L.at}}"><span class="ring" style="{{hint.L.ring}}"></span><span class="tip" style="{{hint.L.tip}}">{{hint.L.text}}</span></div></sc-if><div class="grip" onPointerDown="{{dragSize}}" aria-hidden="true" style="{{gripDark}}; cursor: {{curS}}"><svg width="28" height="28" viewBox="0 0 30 30"><path d="M7 14V7H14M16 23H23V16M7 7L23 23" fill="none" stroke="#FFFFFF" stroke-width="2"></path></svg></div></div>
</div></div>
<div style="padding: 22px {{pad}}px 0; display: flex; flex-wrap: wrap; gap: 8px"><sc-for list="{{loads}}" as="l" hint-placeholder-count="5"><button type="button" class="press solid" aria-pressed="{{l.on}}" onClick="{{l.pick}}" style="min-height: 50px; padding: 0 20px; border: 0; background: {{l.bg}}; color: {{l.fg}}; font: 600 19px/1.2 Ysabeau, Optima, sans-serif; cursor: pointer; display: flex; align-items: center; gap: 10px"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="{{l.icon}}" fill="none" stroke="currentColor" stroke-width="2"></path></svg>{{l.name}}</button></sc-for></div>
<div style="padding: 26px {{pad}}px 0; display: flex; flex-wrap: wrap; gap: 24px 48px; align-items: flex-end; justify-content: space-between">
<sc-for list="{{steps}}" as="d" hint-placeholder-count="3"><div><span style="display: block; margin-bottom: 6px">{{d.name}}</span><div style="display: flex; align-items: center; gap: 6px"><button type="button" class="press solid" aria-label="{{d.less}}" onClick="{{d.down}}" style="{{sq}}"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 9H16" stroke="currentColor" stroke-width="2"></path></svg></button><span style="min-width: 84px; text-align: center; font-size: 30px; font-weight: 300; line-height: 48px">{{d.val}}</span><button type="button" class="press solid" aria-label="{{d.more}}" onClick="{{d.up}}" style="{{sq}}"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 9H16M9 2V16" stroke="currentColor" stroke-width="2"></path></svg></button></div></div></sc-for>
<div style="max-width: 100%"><span style="display: block">Chlorine needed</span><output style="display: block; font-size: 60px; font-weight: 300; line-height: 1; letter-spacing: -.03em">{{grams}} g a day</output></div>
</div>
<p style="margin: 20px 0 0; padding: 0 {{pad}}px; max-width: 46em" aria-live="polite">{{verdict}}</p>
</section>
<section aria-label="Choose a model" style="margin-top: {{gap}}px; background: #E4EAEC; padding: {{gapS}}px {{pad}}px"><div style="max-width: 1344px; margin: 0 auto">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 14px 60px"><h2 style="margin: 0; font-weight: 300; font-size: {{h2}}px; line-height: 1.04; letter-spacing: -.03em; text-wrap: balance">Which model fits your pool?</h2><p style="margin: 0; max-width: 27em">The white bars show how many hours a day each model needs to make enough chlorine at full output. A larger model needs fewer hours. The bold row fits your pool. Press another row to change it.</p></div>
<div style="display: grid; grid-template-columns: {{bandCols}}; margin-top: 34px"><span style="{{bandPad}}"></span><div style="display: flex; justify-content: space-between; padding-bottom: 6px"><span>0:00</span><span>6:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div><span style="{{bandPad}}"></span></div>
<sc-for list="{{cells}}" as="c" hint-placeholder-count="4"><button type="button" aria-pressed="{{c.on}}" aria-label="{{c.label}}" onClick="{{c.pick}}" style="display: grid; grid-template-columns: {{bandCols}}; align-items: center; width: 100%; padding: 0; border: 0; background: none; color: #1B2430; text-align: left; cursor: pointer; font: 400 20px/1.25 Ysabeau, Optima, sans-serif; font-variant-numeric: lining-nums tabular-nums"><span style="{{c.name}}">{{c.g}}</span><span style="{{band}}"><span class="bar" style="{{c.bar}}">{{c.h}}</span></span><span style="{{c.lifeCss}}">{{c.life}}</span></button></sc-for>
<p style="margin: 22px 0 0; max-width: 46em">{{note}}</p>
</div></section>
<div style="position: sticky; bottom: 0; z-index: 2; margin-top: 28px; background: #1B2430; color: #FFFFFF; padding: 12px {{pad}}px; display: flex; justify-content: space-between; align-items: center; gap: 12px 32px">
<span style="line-height: 1.25">{{short}}</span>
<button type="button" class="press solid" onClick="{{useSetup}}" style="flex: none; min-height: 48px; padding: 0 clamp(12px, 3vw, 22px); border: 0; background: #FFFFFF; color: #1B2430; font: 600 19px/1 Ysabeau, Optima, sans-serif; cursor: pointer">Quote this setup</button>
</div>
</div>
<section aria-label="Facts for your order" style="max-width: 1440px; margin: 0 auto; box-sizing: border-box; padding: {{gap}}px {{pad}}px; display: grid; grid-template-columns: {{factCols}}; gap: 32px {{colGap}}px">
<div style="min-width: 0"><h2 style="margin: 0; font-weight: 300; font-size: {{h2}}px; line-height: 1.04; letter-spacing: -.03em; text-wrap: balance">Before you order</h2><p style="margin: 28px 0 0; max-width: 30em">We estimate 4 g of chlorine a day for every 1,000 litres of water, and 1.5 or 2 times that for heavier use. This is the <a href="https://www.poolspanews.com/?p=15150">Pool &amp; Spa News</a> sizing rule.</p><img src="img/chlor.webp" alt="Racks of chlorinator control units powered on in rows" style="display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; margin-top: 32px"></div>
<dl style="margin: 0; display: grid; grid-template-columns: {{dlCols}}; gap: 26px 48px; align-content: start"><sc-for list="{{facts}}" as="f" hint-placeholder-count="6"><div><dt style="font-weight: 600">{{f.k}}</dt><dd style="margin: 2px 0 0">{{f.v}}</dd></div></sc-for></dl>
</section>
<section class="faq" aria-label="Common questions" style="max-width: 1440px; margin: 0 auto; box-sizing: border-box; padding: 0 {{pad}}px {{gap}}px; display: grid; grid-template-columns: {{factCols}}; gap: 32px {{colGap}}px">
<h2 style="margin: 0; font-weight: 300; font-size: {{h2}}px; line-height: 1.04; letter-spacing: -.03em; text-wrap: balance">Common questions</h2>
<div>
<details><summary>What does a salt chlorinator do?</summary><p>It makes chlorine from a little salt in the pool water, so nobody has to add chlorine by hand every day. The chlorine disinfects the water, and then most of it turns back into salt.</p></details>
<details><summary>Which chlorinator models does Poolmax make?</summary><p>X5CL, X10CL, X15CL, X20CL, X30CL and X50CL. The number is the grams of chlorine the unit makes in an hour.</p></details>
<details><summary>Can a chlorinator also control solar pool heating?</summary><p>Yes. The CLS models add a solar pump controller and show the water temperature.</p></details>
<details><summary>What does the control box do?</summary><p>It has two pump timers, a light timer, adjustable output and a self-cleaning cell. It stops if the pump runs dry.</p></details>
<details><summary>What power supply does it use?</summary><p>230 V or 110 V, with a 12 V 100 W supply for pool lights.</p></details>
<details><summary>How much salt does the pool need?</summary><p>Keep the salt level between 0.3 and 0.4%, which is about 3 to 4 kg for every 1,000 litres of water.</p></details>
<details><summary>How long does the cell last?</summary><p>The cell is rated for 10,000 hours. The usual setting is 2 hours in the morning and 2 in the afternoon, and at that setting it lasts at least two years. Frequent polarity reversal, which cleans the cell, shortens its life.</p></details>
<details><summary>What is the warranty on a chlorinator?</summary><p>Five years on the main unit and two years on the cell.</p></details>
<details><summary>How long does an order take, and is there a minimum?</summary><p>A chlorinator takes 3 days to make, plus shipping. There is no minimum order, so you can order a single unit.</p></details>
<details><summary>How do I choose a model?</summary><p>It depends on how much water the pool holds, how it is used and how long the pump runs each day. Set these on this page for an estimate, then send the request by email or WhatsApp with your country.</p></details>
<details><summary>Do you supply dealers and importers?</summary><p>Yes. Poolmax supplies pool builders, dealers and importers, and exports to Oceania, Europe, Asia, North America and South America. Tell us your company, country and quantity in the request.</p></details>
</div>
</section>

<section ref="{{quoteRef}}" aria-label="Your request" style="background: #E4EAEC">
<div class="quote" style="max-width: 1440px; margin: 0 auto; box-sizing: border-box; padding-left: {{pad}}px; padding-right: {{pad}}px">
<div class="order">
<figure class="plan"><div aria-hidden="true"><div style="{{mini.box}}"><div style="{{mini.cope}}"></div><div style="{{mini.pool}}"></div></div></div><figcaption>{{caption}}</figcaption></figure>
<div class="sum">
<h2>Your quote request</h2>
<div class="fields">
<label>Length (4 to 12 m)<input placeholder="Type here" type="number" inputmode="decimal" min="4" max="12" step="any" aria-invalid="{{bad.L}}" value="{{Lq}}" onInput="{{typeL}}" onChange="{{doneL}}"></label>
<label>Width (2.5 to 6 m)<input placeholder="Type here" type="number" inputmode="decimal" min="2.5" max="6" step="any" aria-invalid="{{bad.W}}" value="{{Wq}}" onInput="{{typeW}}" onChange="{{doneW}}"></label>
<label>Depth (0.8 to 2.5 m)<input placeholder="Type here" type="number" inputmode="decimal" min="0.8" max="2.5" step="any" aria-invalid="{{bad.D}}" value="{{Dq}}" onInput="{{typeD}}" onChange="{{doneD}}"></label>
<label>Model<select value="{{cell}}" onChange="{{setCell}}"><sc-for list="{{cellOpts}}" as="o"><option value="{{o.v}}">{{o.t}}</option></sc-for></select></label>
<label>Solar pump control<select value="{{solar}}" onChange="{{setCtrl}}"><sc-for list="{{ctrlOpts}}" as="o"><option value="{{o.v}}">{{o.t}}</option></sc-for></select></label>
<label>Voltage<select value="{{volt}}" onChange="{{setVolt}}"><sc-for list="{{voltOpts}}" as="o"><option value="{{o.v}}">{{o.t}}</option></sc-for></select></label>
<label class="full">Country or region<select autocomplete="country-name" value="{{country}}" onChange="{{setCountry}}"><sc-for list="{{countryOpts}}" as="o"><option value="{{o.v}}">{{o.t}}</option></sc-for></select></label>
<label>Company<input placeholder="Type here" type="text" autocomplete="organization" value="{{company}}" onInput="{{setCompany}}"></label>
<label>Total number of units<input placeholder="Type here" type="number" inputmode="numeric" min="1" step="1" aria-invalid="{{bad.qty}}" value="{{qty}}" onInput="{{setQty}}" onChange="{{doneQty}}"></label>
<label class="full">New or existing pool<select value="{{poolAge}}" onChange="{{setPool}}"><sc-for list="{{poolOpts}}" as="o"><option value="{{o.v}}">{{o.t}}</option></sc-for></select></label>
</div>
<p class="extra">{{use}}</p>
<sc-if value="{{stop}}"><p class="extra stop" role="alert">{{stop}}</p></sc-if>
<div class="{{sendCls}}" onClick="{{guard}}"><a class="press solid" href="{{mail}}">Email this request</a><a class="press solid" href="{{chat}}" target="_blank" rel="noopener">Send on WhatsApp</a><button type="button" class="press solid" onClick="{{copy}}">{{copyLabel}}</button></div>
<p class="quote-note">The email goes to <a href="mailto:monica@poolmaxpool.com">monica@poolmaxpool.com</a>. You can also call or WhatsApp <a href="tel:+8613612818132" style="white-space: nowrap">+86 136 1281 8132</a>. {{ask}}</p>
</div>
</div>
</div>
</section>
<footer style="padding: 20px {{pad}}px 28px; font-size: 18px">Shenzhen Poolmax Pool Equipment Co., Ltd. makes pool equipment in Shenzhen, China, and exports to Oceania, Europe, Asia, North America and South America.<br>Pool, salt and terrace pictures are computer images, not real projects. The clearing water shows the idea, not how fast a pool clears. The picture of the control units comes from Poolmax.</footer>
</div>
`; document.body.appendChild(t); })();
