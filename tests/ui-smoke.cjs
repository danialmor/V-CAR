const assert = require('node:assert/strict');
const fs=require('node:fs');const http=require('node:http');
const {chromium}=require('playwright');
const html=fs.readFileSync('index.html','utf8');
for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(match[1]);
const server=http.createServer((req,res)=>{res.setHeader('Content-Type','text/html; charset=utf-8');res.end(html)});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const url='http://127.0.0.1:'+server.address().port;
 const options={headless:true,args:['--no-sandbox']};if(fs.existsSync('/usr/bin/google-chrome'))options.executablePath='/usr/bin/google-chrome';
 const browser=await chromium.launch(options);
 try{
 const context=await browser.newContext({viewport:{width:1280,height:720}});
 // Deterministic UI smoke: external map assets blocked, test offline illustration.
 await context.route('https://**/*',route=>route.abort());
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.goto(url,{waitUntil:'domcontentloaded'});
 await page.locator('#homeGauges .mini-gauge').first().waitFor();
 assert.equal(await page.locator('#homeGauges .mini-gauge').count(),3);
 assert.equal(await page.locator('#fallbackMap').isVisible(),true);
 const widths=await page.evaluate(()=>({map:document.querySelector('.map-card').clientWidth,side:document.querySelector('.side').clientWidth}));assert(widths.map>widths.side);
 await page.screenshot({path:'desktop.png'});
 await page.locator('#voiceBtn').click();await page.locator('#voiceText').fill('مصرف سوخت');await page.locator('#voiceRun').click();assert.match(await page.locator('#voiceResult').innerText(),/Demo fuel consumption/);
 await page.locator('[data-tab=nearby]').click();await page.locator('#shareToggle').click();assert.equal(await page.locator('#nearbyCards article').count(),2);await page.locator('#nearbyScope').selectOption('city');await page.locator('#musicProvider').selectOption('Spotify');assert.equal(await page.locator('#nearbyCards article').count(),2);await page.locator('#nearbyCards article button').first().click();assert.match(await page.locator('#listenerMessage').innerText(),/first-listener/);
 await page.locator('#shareToggle').click();assert.equal(await page.locator('#nearbyCards article').count(),0);
 await page.locator('[data-tab=gauges]').click();await page.locator('[data-preset=health]').click();await page.locator('#saveGauges').click();assert.match(await page.locator('#gaugeStatus').innerText(),/saved/);
 await page.reload({waitUntil:'domcontentloaded'});assert.match(await page.locator('#homeGauges').innerText(),/Oil Pressure/);
 await page.locator('[data-tab=gauges]').click();
 assert.equal(await page.locator('#skinPreviews [data-skin-choice]').count(),7);
 assert.equal(await page.locator('#gaugeEditor [data-gauge-skin]').count(),29);
 await page.locator('[data-preset=sport]').click();assert.equal(await page.locator('#skinDefault').inputValue(),'vector');assert.equal(await page.locator('#skinTone').inputValue(),'red');
 await page.locator('[data-gauge-skin=rpm]').selectOption('analog');await page.locator('#skinMetric').selectOption('rpm');
 const oldNeedle=await page.locator('#skinPreviews [data-skin-choice=analog] .g-needle').getAttribute('x2');
 await page.locator('#sampleSkinValues').click();assert.notEqual(await page.locator('#skinPreviews [data-skin-choice=analog] .g-needle').getAttribute('x2'),oldNeedle);
 await page.locator('#saveGauges').click();await page.reload({waitUntil:'domcontentloaded'});
 assert.equal(await page.locator('#homeGauges [data-metric=rpm]').getAttribute('data-skin'),'analog');
 assert.equal(await page.locator('#homeGauges [data-metric=speed]').getAttribute('data-skin'),'vector');
 await page.locator('[data-tab=vehicle]').click();assert.equal(await page.locator('#allGauges [data-metric]').count(),29);assert.match(await page.locator('#allGauges [data-metric=transmissionTemp]').innerText(),/Transmission Oil Temperature/);
 await page.locator('[data-tab=gauges]').click();await page.locator('[data-preset=health]').click();await page.locator('#saveGauges').click();
 await page.locator('[data-preset=sport]').click();await page.screenshot({path:'gauge-sport.png',fullPage:true});
 await page.setViewportSize({width:390,height:844});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));await page.screenshot({path:'gauge-mobile.png',fullPage:true});await page.setViewportSize({width:1280,height:720});

 await page.locator('#mode').click();assert.equal(await page.locator('[data-tab=gauges]').isDisabled(),true);assert.equal(await page.locator('[data-tab=vehicle]').isDisabled(),true);assert.equal(await page.locator('[data-tab=library]').isDisabled(),true);await page.locator('#mode').click();
 await page.locator('[data-tab=profile]').click();await page.locator('#make').selectOption('Mercedes-Benz');await page.locator('#model').fill('C200');await page.locator('#height').fill('1450');await page.locator('#previewProfile').click();assert.match(await page.locator('#profilePreview').innerText(),/1450/);assert.match(await page.locator('#profilePreview').innerText(),/unverified/);
 await page.locator('[data-tab=research]').click();await page.locator('#v2vDemo').click();assert.match(await page.locator('#v2vResult').innerText(),/No location sharing/);
 await page.locator('[data-tab=report]').click();assert.equal(await page.locator('#reportRows tr').count(),13);
 await page.locator('[data-tab=library]').click();assert.match(await page.locator('#libPeriod').innerText(),/January–October/);
 await page.locator('#libGlobalToggle').click();assert.equal(await page.locator('#libGlobalPanel tbody tr').count(),25);assert.match(await page.locator('#libGlobalPanel tbody tr').first().innerText(),/Tesla.*Model Y/s);await page.locator('#libYear').selectOption('2025');assert.equal(await page.locator('#libGlobalPanel tbody tr').count(),10);await page.locator('#libYear').selectOption('2021');assert.equal(await page.locator('#libGlobalPanel tbody tr').count(),1);await page.locator('#libGlobalToggle').click();assert.equal(await page.locator('#libGlobalPanel').isVisible(),false);await page.locator('#libYear').selectOption('2026');await page.locator('#libSearch').fill('Peugeot');await page.locator('#libBrands [data-lib-brand="Peugeot"]').click();assert.match(await page.locator('#libDetail').innerText(),/Showing latest available earlier year: 2024/);assert.match(await page.locator('#libDetail').innerText(),/274,819/);await page.locator('#libYear').selectOption('2023');assert.match(await page.locator('#libDetail').innerText(),/300,640/);await page.locator('#libYear').selectOption('2012');assert.match(await page.locator('#libDetail').innerText(),/220,774/);await page.locator('#libYear').selectOption('all');assert.match(await page.locator('#libDetail').innerText(),/2,661,943/);assert.match(await page.locator('#libDetail').innerText(),/1,145,290/);await page.locator('#libDetail [data-model-name="208"]').first().click();assert.equal(await page.locator('#libModelDialog').isVisible(),true);assert.match(await page.locator('#libModelClass').innerText(),/Hatchback/);await page.locator('#libModelClose').click();assert.equal(await page.locator('#libModelDialog').isVisible(),false);await page.locator('#libGlobalToggle').click();assert.match(await page.locator('#libGlobalResults').innerText(),/BSCB historical surveys/);assert.match(await page.locator('#libGlobalResults').innerText(),/Focus2Move light-vehicle/);await page.locator('#libGlobalToggle').click();const licOK=await page.evaluate(()=>!!safeCommonsLicense({thumburl:'https://upload.wikimedia.org/x.jpg',descriptionurl:'https://commons.wikimedia.org/wiki/File:X.jpg',extmetadata:{LicenseShortName:{value:'CC BY-SA 4.0'},Artist:{value:'<b>Author</b>'},LicenseUrl:{value:'https://creativecommons.org/licenses/by-sa/4.0/'}}}));assert(licOK);assert.equal(await page.evaluate(()=>safeCommonsLicense({thumburl:'https://upload.wikimedia.org/x.jpg',descriptionurl:'https://commons.wikimedia.org/wiki/File:X.jpg',extmetadata:{LicenseShortName:{value:'CC BY-NC 4.0'},Artist:{value:'Author'}}})),null);await page.locator('#libSearch').fill('');await page.locator('#libYear').selectOption('2026');await page.locator('#libBrand'+'s [data-lib-brand="Toyota"]').click();assert.match(await page.locator('#libDetail').innerText(),/Corolla/);
 await page.locator('#libYear').selectOption('2025');await page.locator('#libSearch').fill('Porsche');await page.locator('#libBrands [data-lib-brand="Porsche"]').click();assert.match(await page.locator('#libDetail').innerText(),/84,328/);
 await page.locator('#libYear').selectOption('2021');assert.match(await page.locator('#libDetail').innerText(),/No model/);
 await page.locator('#libSearch').fill('Lamborghini');await page.locator('#libYear').selectOption('2025');await page.locator('#libBrands [data-lib-brand="Lamborghini"]').click();assert.match(await page.locator('#libDetail').innerText(),/7,808/);
 await page.screenshot({path:'car-library.png',fullPage:true});
 await page.locator('[data-tab=about]').click();assert.match(await page.locator('#page-about').innerText(),/0.2.2/);assert.equal(await page.locator('.nav button').last().getAttribute('data-tab'),'about');
 await page.setViewportSize({width:390,height:844});await page.locator('[data-tab=drive]').click();assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));await page.screenshot({path:'mobile.png',fullPage:true});
 assert.deepEqual(errors,[]);console.log('PASS: responsive map-first layout, voice, opt-in playlist simulation, saved presets, seven skins, 29 instruments, moving needle, individual and global skin persistence, parked restrictions, manual vehicle profile, research and feature report.');
 await context.close();
 // Check real map script/tiles only in ordinary visible demo viewport. Source failure does not invalidate the offline fallback.
 const online=await browser.newContext({viewport:{width:1000,height:650}});const live=await online.newPage();await live.goto(url,{waitUntil:'domcontentloaded',timeout:30000});try{await live.waitForFunction(()=>document.querySelector('#mapStatus').textContent.includes('OpenStreetMap'),{},{timeout:20000});console.log('Map source: live OpenStreetMap tile rendered.');await live.screenshot({path:'map-online.png'});}catch{console.log('Map source remains unverified in runner; fallback available: '+await live.locator('#mapStatus').innerText());}await online.close();
 }finally{await browser.close();server.close()}
})().catch(err=>{console.error(err);server.close();process.exitCode=1});
