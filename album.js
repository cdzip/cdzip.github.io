/* CD.zip — ALBUM
   新增稿件：在下方資料表加入一行。
   category: couple / animal / caio / dohwan
   image: 檔名（包含副檔名，大小寫需相同）
   artist: 繪師名字；note: 選填備註
   pair: 同一組單人稿使用相同編號；variants: 同稿其他版本的檔名
   所有圖片放在 images/album/分類名稱/ 裡。
*/
(() => {
    'use strict';

    const works = [
        {category:'couple', image:'couple-001.JPG', artist:'白昼花火'},
        {category:'couple', image:'couple-002.JPG', artist:'Boom'},
        {category:'couple', image:'couple-003.JPG', artist:'Boom'},
        {category:'couple', image:'couple-004.JPG', artist:'Anorak'},
        {category:'couple', image:'couple-005.JPG', artist:'在学心眼子', variants:['couple-005-v2.JPG']},
        {category:'couple', image:'couple-006.JPG', artist:'孙笑川_12139'},
        {category:'couple', image:'couple-007.JPG', artist:'定海神针针', variants:['couple-007-v2.JPG']},
        {category:'couple', image:'couple-008.PNG', artist:'環たまき'},
        {category:'couple', image:'couple-009.PNG', artist:'双面小猫'},
        {category:'couple', image:'couple-010.JPG', artist:'change-', aliases:{'couple-010.JPG':['couple-0010.JPG']}},
        {category:'couple', image:'couple-011.JPG', artist:'盆子'},
        {category:'couple', image:'couple-012.JPG', artist:'气泡水加冰'},
        {category:'couple', image:'couple-013.JPG', artist:'', variants:['couple-013-v2.JPG']},
        {category:'animal', image:'animal-001.PNG', artist:'阿启启', variants:['animal-001-v2.PNG']},
        {category:'animal', image:'animal-002.PNG', artist:'阿启启'},
        {category:'animal', image:'animal-003.JPG', artist:'美乃滋芥末大勞贖'},
        {category:'caio', image:'caio-001.JPG', artist:'丁戰', pair:'001'},
        {category:'dohwan', image:'dohwan-001.JPG', artist:'丁戰', pair:'001'},
        {category:'caio', image:'caio-002.JPG', artist:'馒头就咸菜', pair:'002'},
        {category:'dohwan', image:'dohwan-002.JPG', artist:'馒头就咸菜', pair:'002'},
        {category:'caio', image:'caio-003.JPG', artist:'馒头就咸菜', pair:'003'},
        {category:'dohwan', image:'dohwan-003.JPG', artist:'馒头就咸菜', pair:'003'},
        {category:'caio', image:'caio-004.JPG', artist:'', pair:'004'},
        {category:'dohwan', image:'dohwan-004.PNG', artist:'', pair:'004'},
        {category:'caio', image:'caio-005.JPG', artist:'change-', pair:'005'},
        {category:'dohwan', image:'dohwan-005.jpg', artist:'change-', pair:'005'},
        {category:'caio', image:'caio-006.WEBP', artist:'私人請柬', pair:'006'},
        {category:'dohwan', image:'dohwan-006.WEBP', artist:'私人請柬', pair:'006'},
        {category:'caio', image:'caio-007.PNG', artist:'白日青', pair:'007'},
        {category:'dohwan', image:'dohwan-007.PNG', artist:'白日青', pair:'007'},
        {category:'caio', image:'caio-008.PNG', artist:'十円', pair:'008'},
        {category:'dohwan', image:'dohwan-008.PNG', artist:'十円', pair:'008'},
        {category:'caio', image:'caio-009.JPG', artist:'環たまき', pair:'009'},
        {category:'dohwan', image:'dohwan-009.JPG', artist:'環たまき', pair:'009'},
        {category:'caio', image:'caio-010.JPG', artist:'赵老川', pair:'010'},
        {category:'dohwan', image:'dohwan-010.JPG', artist:'赵老川', pair:'010'},
        {category:'caio', image:'caio-011.JPG', artist:'气泡水加冰'},
        {category:'caio', image:'caio-012.jpg', artist:'样样困大告'},
        {category:'caio', image:'caio-013.JPG', artist:'三次方W'},
        {category:'dohwan', image:'dohwan-011.JPG', artist:'斯克福特'},
        // 範例：{category:'couple', image:'couple-014.JPG', artist:'繪師', note:'備註'},
    ];

    const panel = document.querySelector('.album-panel');
    const layout = document.querySelector('#album-layout');
    const sidebar = document.querySelector('#album-sidebar');
    const menu = document.querySelector('#album-menu');
    const backdrop = document.querySelector('#album-backdrop');
    const grid = document.querySelector('#album-grid');
    const empty = document.querySelector('#album-empty');
    const categories = [...panel.querySelectorAll('[data-album-category]')];
    const mobile = matchMedia('(max-width:650px)');
    let category = 'all', visibleWorks = [], groups = [], frame = 0;
    let menuOpen = !mobile.matches;
    const viewer = document.querySelector('#album-viewer');
    const viewerImg = document.querySelector('#album-viewer-image');
    const viewerCredit = document.querySelector('#album-viewer-credit');
    const viewerNote = document.querySelector('#album-viewer-note');
    const viewerDots = document.querySelector('#album-viewer-dots');
    const prev = document.querySelector('#album-viewer-prev');
    const next = document.querySelector('#album-viewer-next');
    let viewerItems = [], viewerIndex = 0;

    const label = {couple:'雙人',animal:'動物塑',caio:'CAIO',dohwan:'DO HWAN'};
    const filesOf = work => [work.image, ...(work.variants || [])];
    const creditOf = work => work.artist ? '© ' + work.artist : '© —';
    const imagePath = (work, name) => 'images/album/' + work.category + '/' + encodeURIComponent(name);
    function element(tag, className, text) {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (text !== undefined) el.textContent = text;
        return el;
    }
    function button(className, text, aria, action) {
        const b = element('button', className, text);
        b.type = 'button';
        if (aria) b.setAttribute('aria-label', aria);
        if (action) b.addEventListener('click', action);
        return b;
    }

    // 只在 ALBUM 加上顯示用水印；原始圖片檔不修改。
    function addWatermark(target) {
        const overlay=element('span','album-watermark');
        overlay.setAttribute('aria-hidden','true');
        for(let i=0;i<5;i++) {
            const stamp=document.createElementNS('http://www.w3.org/2000/svg','svg');
            stamp.setAttribute('viewBox','0 0 164 66');
            stamp.setAttribute('class','album-stamp stamp-'+i);
            stamp.innerHTML='<rect x="1.5" y="1.5" width="161" height="63" rx="5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M2 20h160M119 11h7m7-4h7v7h-7zM148 7l7 7m0-7-7 7" fill="none" stroke="currentColor" stroke-width="2"/><g fill="currentColor" font-family="Arial,sans-serif"><text x="9" y="15" font-size="13" font-weight="700">CD.zip</text><text x="82" y="39" font-size="15" font-weight="700" text-anchor="middle">CAIO × HWAN</text><text x="82" y="54" font-size="10" font-weight="700" text-anchor="middle" letter-spacing="1.6">DO NOT REPOST</text></g>';
            overlay.append(stamp);
        }
        target.append(overlay);
    }
    addWatermark(viewerImg.parentElement);

    // 保留截圖上的檔名大小寫，也支援已更正的 couple-010。
    function loadImage(img, work, index) {
        const name = filesOf(work)[index];
        const alternatives = [name, ...(work.aliases?.[name] || [])];
        const candidates = [...new Set(alternatives.flatMap(n => [n, n.replace(/\.[^.]+$/, x => x.toLowerCase()), n.replace(/\.[^.]+$/, x => x.toUpperCase())]))];
        let i = 0;
        img.classList.remove('is-missing');
        img.classList.add('is-loading');
        img.alt = label[work.category] + '稿件' + (work.artist ? '，繪師 ' + work.artist : '');
        img.onload = () => {
            img.classList.remove('is-loading','is-missing');
            scheduleLayout();
        };
        img.onerror = () => {
            if (++i < candidates.length) img.src = imagePath(work, candidates[i]);
            else {
                img.classList.remove('is-loading');
                img.classList.add('is-missing');
                img.alt = '圖片暫時無法載入';
                scheduleLayout();
            }
        };
        img.src = imagePath(work, candidates[i]);
    }

    function setMenu(open) {
        menuOpen = open;
        layout.classList.toggle('menu-open', open);
        menu.setAttribute('aria-expanded', String(open));
        sidebar.setAttribute('aria-hidden', String(!open));
        sidebar.inert = !open;
        backdrop.hidden = !(open && mobile.matches);
        scheduleLayout();
    }
    menu.addEventListener('click', () => setMenu(!menuOpen));
    backdrop.addEventListener('click', () => { setMenu(false); menu.focus({preventScroll:true}); });
    const viewportChanged = () => setMenu(!mobile.matches);
    if (mobile.addEventListener) mobile.addEventListener('change', viewportChanged);
    else mobile.addListener(viewportChanged);
    setMenu(menuOpen);

    // 先建立獨立稿件與配對，再以 Fisher–Yates 洗牌一次。
    // 同編號的配對才會合併，與繪師姓名無關。
    function buildShuffledUnits() {
        const units = [];
        const pairs = new Map();
        for (const work of works) {
            if (work.pair) {
                if (!pairs.has(work.pair)) {
                    const unit = [];
                    pairs.set(work.pair, unit);
                    units.push(unit);
                }
                pairs.get(work.pair).push(work);
            } else units.push([work]);
        }
        for (const unit of units) {
            if (unit.length > 1) unit.sort((a,b) => a.category === b.category ? 0 : a.category === 'caio' ? -1 : 1);
        }
        for (let i = units.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [units[i], units[j]] = [units[j], units[i]];
        }
        return units;
    }

    // 整次網頁瀏覽維持同一份順序，切換分類只篩選、不重新洗牌。
    const shuffledUnits = buildShuffledUnits();
    function groupWorks() {
        if (category === 'all') return shuffledUnits;
        return shuffledUnits
            .map(unit => unit.filter(work => work.category === category))
            .filter(unit => unit.length > 0);
    }

    function makeDots(container, count, current) {
        container.replaceChildren();
        for (let i=0;i<count;i++) {
            const dot=element('span','album-dot'+(i===current?' active':''));
            dot.setAttribute('aria-hidden','true');
            container.append(dot);
        }
        container.setAttribute('aria-label','第 '+(current+1)+' 張版本');
    }

    function makeCard(work) {
        const card = element('article','album-card');
        const header = element('div','album-card-header');
        const credit = element('span','album-credit',creditOf(work));
        let variant = 0;
        const count=filesOf(work).length;
        if (variant >= count) variant=0;
        const open = () => openViewer(work, variant);
        const maximize=button('album-maximize',undefined,'放大 '+label[work.category]+'稿件',open);
        maximize.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M13 5h6v6M11 19H5v-6"/></svg>';
        header.append(credit,maximize);
        const imageButton=button('album-image-button',undefined,'查看 '+label[work.category]+'稿件',open);
        const img=element('img');
        img.loading='lazy';
        img.decoding='async';
        imageButton.append(img);
        addWatermark(imageButton);
        card.append(header,imageButton);
        loadImage(img,work,variant);
        if (count>1) {
            const bar=element('div','album-variants');
            const dots=element('span','album-variants-dots');
            bar.append(dots);
            makeDots(dots,count,variant);
            card.append(bar);
        }
        return card;
    }

    // 瀑布流：每個單人配對共用一個排版單元，永遠並排。
    function scheduleLayout() {
        if (!frame) frame=requestAnimationFrame(() => { frame=0; arrange(); });
    }
    function arrange() {
        if (panel.hidden || !grid.clientWidth || !groups.length) return;
        const width=grid.clientWidth;
        const gap=width<450?9:13;
        const cols=width>=760?4:width>=520?3:2;
        const colWidth=(width-gap*(cols-1))/cols;
        grid.style.setProperty('--album-gap',gap+'px');
        const heights=Array(cols).fill(0);
        for (const unit of groups) {
            const cards=[...unit.children];
            let first=heights.indexOf(Math.min(...heights));
            for(let i=0;i<cards.length;i++) {
                const card=cards[i];
                let c=heights.indexOf(Math.min(...heights));
                if(i===1){
                    const neighbors=[first-1,first+1].filter(n=>n>=0&&n<cols);
                    c=neighbors.sort((a,b)=>heights[a]-heights[b])[0];
                } else if(cards.length===2 && first<cols-1 && heights[first+1]===heights[first]) c=first;
                if(i===0) first=c;
                card.style.width=colWidth+'px';
                card.style.transform=`translate(${c*(colWidth+gap)}px,${heights[c]}px)`;
                heights[c]+=card.offsetHeight+gap;
            }
        }
        const height=Math.max(0,...heights)-gap;
        if (grid.style.height!==Math.max(0,height)+'px') grid.style.height=Math.max(0,height)+'px';
    }
    const observer=typeof ResizeObserver==='function'?new ResizeObserver(scheduleLayout):null;
    if(observer) observer.observe(grid);
    window.addEventListener('resize',scheduleLayout);
    function render() {
        if(observer) groups.forEach(el=>[...el.children].forEach(c=>observer.unobserve(c)));
        const units=groupWorks();
        visibleWorks=units.flat();
        groups=units.map(unit=>{
            const el=element('div','album-unit'+(unit.length>1?' album-pair':''));
            el.append(...unit.map(makeCard));
            return el;
        });
        grid.replaceChildren(...groups);
        if(observer) groups.forEach(el=>[...el.children].forEach(c=>observer.observe(c)));
        empty.hidden=groups.length>0;
        if (!groups.length) grid.style.height='0px';
        scheduleLayout();
    }

    function show(nextCategory) {
        category=categories.some(b=>b.dataset.albumCategory===nextCategory)?nextCategory:'all';
        categories.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.albumCategory===category)));
        if(mobile.matches) setMenu(false);
        render();
    }
    categories.forEach(b=>b.addEventListener('click',()=>{
        const cat=b.dataset.albumCategory;
        if(mobile.matches) { setMenu(false); menu.focus({preventScroll:true}); }
        if(cat!==category) {
            if(window.CDAlbum.onNavigate) window.CDAlbum.onNavigate(cat);
            else show(cat);
        }
        requestAnimationFrame(()=>document.querySelector('.archive').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
    }));

    // 放大後依照目前分類與排序逐張瀏覽，包含同稿的其他版本。
    function openViewer(work, variant) {
        viewerItems=visibleWorks.map(w=>({work:w,variant:0}));
        viewerIndex=viewerItems.findIndex(item=>item.work===work);
        if(viewerIndex<0) return;
        updateViewer();
        if(typeof viewer.showModal==='function') viewer.showModal();
        else viewer.setAttribute('open','');
        viewer.classList.add('initial-focus');
    }
    function updateViewer() {
        const item=viewerItems[viewerIndex];
        if(!item) return;
        viewerCredit.textContent=creditOf(item.work);
        viewerNote.textContent=item.work.note || '';
        viewerNote.hidden=!viewerNote.textContent;
        const count=filesOf(item.work).length;
        viewerDots.hidden=count<=1;
        viewerDots.replaceChildren();
        const variantArrow = delta => {
            const arrow = button('album-variant-arrow',undefined,delta<0?'上一個差分':'下一個差分',()=>{item.variant=(item.variant+delta+count)%count;updateViewer();});
            arrow.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${delta<0?'m15 6-6 6 6 6':'m9 6 6 6-6 6'}"/></svg>`;
            return arrow;
        };
        if(count>1) viewerDots.append(variantArrow(-1));
        for(let i=0;i<count;i++){
            const dot=button('album-dot-button',undefined,'版本 '+(i+1),()=>{item.variant=i;updateViewer();});
            dot.setAttribute('aria-pressed',String(i===item.variant));
            dot.append(element('span','album-dot'+(i===item.variant?' active':'')));
            viewerDots.append(dot);
        }
        if(count>1) viewerDots.append(variantArrow(1));
        prev.disabled=viewerIndex===0;
        next.disabled=viewerIndex===viewerItems.length-1;
        loadImage(viewerImg,item.work,item.variant);
    }
    function moveViewer(delta) {
        const target=viewerIndex+delta;
        if(target>=0&&target<viewerItems.length) {
            viewerIndex=target;
            updateViewer();
        }
    }
    function closeViewer() {
        if(typeof viewer.close==='function') viewer.close();
        else viewer.removeAttribute('open');
    }
    prev.addEventListener('click',()=>moveViewer(-1));
    next.addEventListener('click',()=>moveViewer(1));
    document.querySelector('#album-viewer-close').addEventListener('click',closeViewer);
    viewer.addEventListener('click',e=>{if(e.target===viewer)closeViewer();});
    viewer.addEventListener('keydown',e=>{
        viewer.classList.remove('initial-focus');
        if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
            e.preventDefault(); moveViewer(e.key==='ArrowLeft'?-1:1);
        }
    });
    // 手機左右滑動切換圖片。
    let touchStart=null;
    viewerImg.addEventListener('touchstart',e=>{touchStart=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;},{passive:true});
    viewerImg.addEventListener('touchend',e=>{
        if(!touchStart||!e.changedTouches.length)return;
        const dx=e.changedTouches[0].clientX-touchStart.x,dy=e.changedTouches[0].clientY-touchStart.y;
        if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)moveViewer(dx<0?1:-1);
        touchStart=null;
    },{passive:true});
    window.CDAlbum={show,onNavigate:null,openWork(name) {
        const work=visibleWorks.find(w=>filesOf(w).some(f=>f.toLowerCase()===String(name).toLowerCase())||w.image.split('.')[0]===name);
        if(work&&!viewer.open) {openViewer(work,0); const idx=filesOf(work).findIndex(f=>f.toLowerCase()===String(name).toLowerCase()); if(idx>0){viewerItems[viewerIndex].variant=idx;updateViewer();}}
    }};
})();
