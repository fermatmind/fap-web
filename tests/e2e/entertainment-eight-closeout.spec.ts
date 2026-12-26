import {test,expect,type BrowserContext} from '@playwright/test';
import { readFile } from 'node:fs/promises';
import chakra from '../../lib/questionnaires/data/chakra.json';
import project from '../../lib/questionnaires/data/project-management.json';
const deny = {analytics:'denied',updatedAt:new Date().toISOString()};
for(const locale of ['en','zh'] as const){
 const zh=locale==='zh';
 test(`@release closeout chakra ${locale}: direct start, reverse keys, complete seven guides and unscored retake`,async({page})=>{
  await page.addInitScript(v=>localStorage.setItem('fm_consent_v1',JSON.stringify(v)),deny);
  await page.setViewportSize({width:390,height:844});await page.goto(`/${locale}/tests/explore/chakra`);
  await page.getByRole('button',{name:zh?'开始测试':'Start test',exact:true}).click();
  for(const mode of ['max','na']){
   for(const [i,q] of chakra.questions.entries()){
    await page.locator(`input[name="${q.id}"][value="${mode==='na'?'na':q.reverse?'1':'5'}"]`).check();
    await page.getByRole('button',{name:i===27?(zh?'查看完整结果':'See full result'):(zh?'下一题':'Next'),exact:true}).click();
   }
   await expect(page.locator('[data-chakra-group]')).toHaveCount(7);await expect(page.locator('[data-chakra-guide]')).toHaveCount(7);
   for(const node of await page.locator('[data-chakra-mean]').all())await expect(node).toHaveText(mode==='max'?'5.0 / 5':zh?'资料不足':'Insufficient information');
   for(const p of chakra.profiles)for(const s of p.sections)for(const t of s.paragraphs)await expect(page.locator('#take-test')).toContainText(t[locale]);
   if(mode==='max')await page.getByRole('button',{name:zh?'重新测试':'Retake test',exact:true}).click();
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 });
 test(`@release closeout friendship ${locale}: real isolated backend create, invitation, guesses, full result and owner control`,async({browser,baseURL})=>{
  test.skip(!process.env.FRIENDSHIP_LOCAL_API,'Requires real isolated local backend; never substitutes response fixtures');
  test.setTimeout(180000);
  const local=new URL(process.env.FRIENDSHIP_LOCAL_API!);
  expect(new URL(process.env.NEXT_PUBLIC_API_URL!).origin).toBe(local.origin);expect(['127.0.0.1','localhost']).toContain(local.hostname);
  const c=await browser.newContext(),f=await browser.newContext();
  const bridge = async (context: BrowserContext) => {
   await context.addInitScript(v=>localStorage.setItem('fm_consent_v1',JSON.stringify(v)),deny);
   // Transport only: execute the unmodified local Laravel API and forward its real response; no response fixture or invented score.
   await context.route('**/api/v0.3/friendship/**',async route=>{const u=new URL(route.request().url());const response=await route.fetch({url:local.origin+u.pathname+u.search});await route.fulfill({response});});
  };
  await Promise.all([bridge(c),bridge(f)]);
  const owner=await c.newPage(),friend=await f.newPage();let id:string|undefined;
  try{
   await owner.goto(`${baseURL}/${locale}/tests/explore/friendship-quiz`);
   const take = `/${locale}/tests/explore/friendship-quiz/take`;
   const start = owner.locator(`main a[href="${take}"]`).first();
   await expect(start).toBeVisible();
   await start.click();
   await expect(owner).toHaveURL(baseURL + take);
   await expect(owner.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
   await owner.locator('#fq-name').fill('Local creator');await owner.locator('input[name="length"][value="30"]').check();
   await owner.getByRole('button',{name:zh?'开始出题 →':'Start my quiz →',exact:true}).click();
   for(let i=0;i<30;i++){await owner.locator('.fq-options input').first().check();await owner.getByRole('button',{name:i===29?(zh?'检查答案':'Review answers'):(zh?'下一题':'Next'),exact:true}).click();}
   const created=owner.waitForResponse(r=>/\/friendship-browser\/challenges$/.test(r.url())&&r.request().method()==='POST');
   await owner.getByRole('button',{name:zh?'生成好友邀请':'Make my invite',exact:true}).click();
   let response=await created;
   if(response.status()===429){
    // Some API error normalizers omit Retry-After; respect the declared one-minute route window instead.
    const header=Number(response.headers()['retry-after']);const seconds=Number.isFinite(header)&&header>0?header:61;expect(seconds).toBeLessThanOrEqual(65);
    await expect(owner.locator('.fq-warning[role="alert"]')).toBeVisible();
    await new Promise(resolve=>setTimeout(resolve,(seconds+1)*1000));
    const retry=owner.waitForResponse(r=>/\/friendship-browser\/challenges$/.test(r.url())&&r.request().method()==='POST');
    await owner.getByRole('button',{name:zh?'生成好友邀请':'Make my invite',exact:true}).click();response=await retry;
   }
   expect(response.status()).toBe(200);const challenge=await response.json();id=challenge.id;
   expect(challenge.questions).toHaveLength(30);expect(challenge.answers).toEqual(Array(30).fill(0));
   const saved=await owner.evaluate(()=>JSON.parse(localStorage.getItem('fm:friendship:owners:v1')||'[]'));expect(saved.find((v:{id:string})=>v.id===id)).not.toHaveProperty("key");
   const invite=await friend.request.get(local.origin+`/api/v0.3/friendship/challenges/${id}`);expect(invite.status()).toBe(200);expect(await invite.json()).not.toHaveProperty('answers');
   await friend.goto(`${baseURL}/${locale}/share/friendship/${id}`);await friend.locator('#fq-friend-name').fill('Local guesser');
   await friend.getByRole('button',{name:zh?'开始猜':'Start guessing',exact:true}).click();
   for(let i=0;i<30;i++){
    await friend.locator('.fq-options input').first().check();await expect(friend.locator('.fq-feedback')).toBeVisible();await expect(friend.locator('.fq-options input').first()).toBeDisabled();
    await friend.getByRole('button',{name:i===29?(zh?'查看结果':'See my result'):(zh?'下一题':'Next'),exact:true}).click();
   }
   await expect(friend.locator('.fq-ring')).toHaveAttribute('aria-label',zh?'猜中 30/30 题，100%':'30/30 matches, 100%');await expect(friend.locator('.fq-category-bars > div')).toHaveCount(6);
   await expect(friend.locator('.fq-ranking')).toContainText('Local guesser');await expect(friend.locator('.fq-answer-list').last().locator('li')).toHaveCount(30);
   await friend.reload();await expect(friend.locator('.fq-ring')).toHaveAttribute('aria-label',zh?'猜中 30/30 题，100%':'30/30 matches, 100%');
   await owner.goto(`${baseURL}/${locale}/share/friendship/${id}/manage`);await expect(owner.locator('.fq-ranking')).toContainText('Local guesser');
   await owner.getByRole('button',{name:zh?'关闭邀请':'Close quiz',exact:true}).click();
   await expect.poll(async()=>(await friend.request.get(local.origin+`/api/v0.3/friendship/challenges/${id}`)).status()).toBe(410);
   await owner.getByRole('button',{name:zh?'重新开放':'Reopen quiz',exact:true}).click();
   await expect.poll(async()=>(await friend.request.get(local.origin+`/api/v0.3/friendship/challenges/${id}`)).status()).toBe(200);
   const downloading = owner.waitForEvent('download',{timeout:15000});
   await owner.getByRole('button',{name:zh?'保存私人管理文件':'Save private management file',exact:true}).click();
   const download = await downloading;
   expect(download.suggestedFilename()).toBe('fermatmind-private-management.txt');
   const file = await download.path();
   const backup = file ? /#key=([a-f0-9]{64})(?:\r?\n|$)/.exec(await readFile(file,'utf8'))?.[1] : undefined;
   expect(Boolean(backup)).toBe(true);
   const recovery = await browser.newContext();
   try {
    await bridge(recovery);
    const recovered = await recovery.newPage();
    await recovered.goto(`${baseURL}/${locale}/share/friendship/${id}/manage#key=${backup}`);
    await expect(recovered.locator('.fq-ranking')).toContainText('Local guesser');
    await expect.poll(()=>recovered.evaluate(()=>location.hash.length)).toBe(0);
    expect(await recovered.evaluate(()=>JSON.parse(localStorage.getItem('fm:friendship:owners:v1')||'[]').some((entry:{key?:string})=>Boolean(entry.key)))).toBe(false);
   } finally { await recovery.close(); }
  }finally{
   if(id){
    // The shared one-minute Laravel throttle can also reject cleanup.
    // Retry only an explicit 429, once, after the server's window.
    const removeChallenge = () => owner.evaluate(async challengeId => {
     const response = await fetch(`/friendship-browser/challenges/${challengeId}/manage`, { method: "DELETE" });
     return { status: response.status, retryAfter: response.headers.get("retry-after") };
    }, id);
    let cleanup = await removeChallenge();
    if (cleanup.status === 429) {
     const seconds = Number(cleanup.retryAfter) || 61;
     expect(seconds).toBeGreaterThan(0);
     expect(seconds).toBeLessThanOrEqual(65);
     await new Promise(resolve => setTimeout(resolve, (seconds + 1) * 1000));
     cleanup = await removeChallenge();
    }
    expect.soft(cleanup.status).toBe(200);
   }
   await c.close();await f.close();
  }
 });
}

for(const locale of ['en','zh'] as const)test(`@release closeout project explanations ${locale}: real thirty-choice report keeps corrected key labels`,async({page})=>{
 const quiz=project;
 await page.addInitScript(v=>localStorage.setItem('fm_consent_v1',JSON.stringify(v)),deny);
 await page.goto(`/${locale}/tests/explore/project-management`);await page.getByRole('button',{name:locale==='zh'?'开始测试':'Start test',exact:true}).click();
 for(const [i,q] of quiz.questions.entries()){
  await page.locator(`input[name="${q.id}"][value="${q.correctOptionId}"]`).check();
  await page.getByRole('button',{name:i===29?(locale==='zh'?'查看完整结果':'See full result'):(locale==='zh'?'下一题':'Next'),exact:true}).click();
 }
 await expect(page.locator('[data-practice-question]')).toHaveCount(30);await expect(page.locator('[data-practice-guide]')).toHaveCount(5);
 for(const id of ['PROJECT_01','PROJECT_08','PROJECT_09','PROJECT_14','PROJECT_24','PROJECT_26','PROJECT_29']){
  const q=quiz.questions.find(v=>v.id===id)!;await expect(page.locator(`[data-practice-question="${id}"]`)).toContainText(q.explanation[locale]);
 }
});
for(const locale of ['en','zh'] as const)test(`@release closeout editorial layouts ${locale}: four exact products at phone and desktop widths`,async({page})=>{
 await page.addInitScript(v=>localStorage.setItem('fm_consent_v1',JSON.stringify(v)),deny);
 for(const slug of ['flower','chakra','multiple-intelligences','empathy'] as const)for(const width of [390,1440]){
  await page.setViewportSize({width,height:1000});await page.goto(`/${locale}/tests/explore/${slug}`);
  const master = page.locator(`[data-ent-master="${slug}"]`);
  await expect(master).toBeVisible();
  const guideLibrary = master.locator('#bands');
  await expect(guideLibrary).toBeVisible();
  const rows = guideLibrary.locator('tbody tr');
  await expect(rows).toHaveCount(({flower:6,chakra:7,'multiple-intelligences':8,empathy:1})[slug]!);
  for (const row of await rows.all()) await expect(row.locator('th')).not.toHaveText('');
  if(slug !== 'flower'){
   const links = rows.locator('a');
   await expect(links).toHaveCount(({chakra:7,'multiple-intelligences':8,empathy:1})[slug]!);
   expect(await links.evaluateAll((nodes,prefix)=>nodes.every(link=>(link.getAttribute('href')||'').startsWith(prefix)),`/${locale}/tests/explore/${slug}/results/`)).toBe(true);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  // The hero and closing CTAs now lead to a single real native start.
  const startLinks = master.locator('a[data-ent-start]');
  await expect(startLinks).toHaveCount(2);
  for (const link of await startLinks.all()){
   await expect(link).toHaveAttribute('href','#ent-activity');
   await expect(link).toHaveAccessibleName(locale==='zh'?(slug==='flower'||slug==='chakra'?'开始测试':'开始体验'):(slug==='flower'||slug==='chakra'?'Start test':'Get started'));
  }
  const activity = master.locator('#ent-activity');
  const startButton = activity.locator('button[data-explore-start]');
  await expect(startButton).toHaveCount(1);
  await expect(startButton).toHaveAccessibleName(locale==='zh'?/^开始测试(?:\s*→)?$/:/^Start test(?:\s*→)?$/);
  await page.screenshot({path:test.info().outputPath(`${slug}-${locale}-${width}.png`),fullPage:true});
 }
});
