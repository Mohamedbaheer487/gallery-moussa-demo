/* Look around: one real photo of the gallery. Tap a piece and the photo moves in on it like a camera; ask about it or have it kept. */
window.FEATURE = (() => {
 const P = [
  ['clock', 34, 65.5, 3.1, ['Figural mantel clock', 'ساعة رف بتمثال'], ['Dark metal case with a standing figure on top.', 'هيكل معدني داكن يعلوه تمثال واقف.']],
  ['chand', 57, 27, 2.6, ['Brass chandelier', 'نجفة نحاسية'], ['Candle arms and cast leaves.', 'أذرع شموع وأوراق مصبوبة.']],
  ['mirror', 42.5, 33, 3, ['Oval gilt mirror', 'مرآة بيضاوية مذهبة'], ['Carved frame with a crest at the bottom.', 'إطار منحوت بزخرفة سفلية.']],
  ['horse', 80, 66, 2.9, ['Horse and rider', 'فارس وحصان'], ['Sculpture on a dark plinth.', 'تمثال على قاعدة داكنة.']],
  ['vase', 58.5, 50, 3.2, ['Blue and white jar', 'جرة زرقاء وبيضاء'], ['Lidded, with a lion on top.', 'بغطاء يعلوه أسد.']],
  ['lamp', 23, 32.5, 2.8, ['Pleated table lamp', 'مصباح بغطاء مضلع'], ['Silk shade with a red trim.', 'غطاء حريري بحافة حمراء.']],
  ['candle', 53, 63.5, 3, ['Brass candelabra', 'شمعدان نحاسي'], ['One of a pair.', 'واحد من زوج.']],
  ['glass', 20.5, 17.6, 3.2, ['Blue glass pendant', 'ثريا زجاجية زرقاء'], ['Glass drops on a round frame.', 'قطع زجاجية على إطار كروي.']]
 ];
 return KIT.feat({
  st: { p: '', act: 'ask' },
  head: [['Look around', 'تجول في المكان'], ['Tap a piece. <em>Come closer.</em>', 'اضغط على قطعة <em>واقترب.</em>'], ['This is the shop as it stood when the photo was taken. Pieces move fast, so ask if one is still here.', 'هكذا كان المعرض وقت التقاط الصورة. القطع تتغير بسرعة، فاسأل إن كانت ما زالت موجودة.']],
  html: k => `<div class="k-g gm-g"><div class="gm-r k-st" id="gmR"><div class="gm-z" id="gmZ"><img src="media/g2.jpg" alt="${k.tx(['Inside Gallery Moussa', 'داخل جاليري موسى'])}">${P.map((p, i) => `<button type="button" class="gm-h" data-h="${i}" style="left:${p[1]}%;top:${p[2]}%" aria-label="${k.tx(p[4])}"></button>`).join('')}</div><button type="button" class="gm-b btn sm" id="gmB" hidden>${k.tx(['Step back', 'ارجع للخلف'])}</button></div>
   <div class="k-card gm-c"><h3 id="gmT"></h3><p id="gmD"></p><div class="gm-l">${P.map((p, i) => `<button type="button" data-h="${i}">${k.tx(p[4])}</button>`).join('')}</div>${k.lab(['I would like to', 'أود'])}${k.seg('act', [['ask', ['Ask if it is still here', 'السؤال عن توفرها']], ['keep', ['See it in person', 'مشاهدتها بنفسي']], ['like', ['Find something similar', 'إيجاد قطعة مشابهة']]])}${k.form({ times: ['12:00', '14:00', '16:00', '18:00', '20:00'], btn: ['Send to the gallery', 'أرسل إلى الجاليري'] })}</div></div>`,
  draw: k => { const p = P[k.st.p], z = k.$('#gmZ'); k.$('#gmR').classList.toggle('in', !!p); k.$('#gmB').hidden = !p; if (p) { const s = p[3], tx = Math.min(0, Math.max(100 - 100 * s, 50 - p[1] * s)), ty = Math.min(0, Math.max(100 - 100 * s, 50 - p[2] * s)); z.style.transform = `translate(${tx}%,${ty}%) scale(${s})`; } else z.style.transform = ''; k.$('#gmT').textContent = p ? k.tx(p[4]) : k.tx(['Eight pieces to find', 'ثماني قطع بانتظارك']); k.$('#gmD').textContent = p ? k.tx(p[5]) : k.tx(['Tap a light point in the photo or a name below.', 'اضغط على نقطة مضيئة في الصورة أو على اسم بالأسفل.']); k.$$('#gmR [data-h], .gm-l [data-h]').forEach(b => b.classList.toggle('on', b.dataset.h === String(k.st.p))); },
  bind: k => { k.$$('#feature [data-h]').forEach(b => b.onclick = () => { k.st.p = +b.dataset.h; k.draw(); }); k.$('#gmB').onclick = () => { k.st.p = ''; k.draw(); }; },
  rec: k => ({ services: [k.st.act === 'like' ? 'search' : 'find'], piece: P[k.st.p]?.[4][0] || '' }),
  msg: k => { const p = P[k.st.p], n = p ? k.tx(p[4]) : k.tx(['a piece I saw', 'قطعة رأيتها']); return k.tx([{ ask: `Is the ${n} still available?`, keep: `I would like to see the ${n}.`, like: `I am looking for something like the ${n}.` }[k.st.act], { ask: `هل ما زالت القطعة متوفرة: ${n}؟`, keep: `أود مشاهدة: ${n}`, like: `أبحث عن قطعة مشابهة: ${n}` }[k.st.act]]); }
 });
})();
