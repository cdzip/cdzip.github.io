/* CD.zip — ALBUM：瀏覽、篩選、瀑布流與預覽。作品資料位於 album-data.js。 */
(() => {
    'use strict';

    const works = window.CDAlbumData;
    if (!Array.isArray(works)) return;

    const panel = document.querySelector('[data-panel="album"]');
    const layout = document.querySelector('#album-layout');
    const sidebar = document.querySelector('#album-sidebar');
    const menu = document.querySelector('#album-menu');
    const backdrop = document.querySelector('#album-backdrop');
    const grid = document.querySelector('#album-grid');
    const empty = document.querySelector('#album-empty');
    const artistSelect = document.querySelector('#album-artist-filter');
    const categories = [...panel.querySelectorAll('[data-album-category]')];
    const mobile = matchMedia('(max-width:650px)');
    let category = 'all', artistFilter = 'all', visibleWorks = [], groups = [], frame = 0;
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
    const imagePath = (work, name) => {
        const remote = work.sources?.[name];
        if (typeof remote === 'string' && /^https:\/\/ik\.imagekit\.io\/cdzip\/cdzip\/[A-Za-z0-9_.-]+$/.test(remote)) return remote;
        const local = Object.hasOwn(label, work.localCategory) ? work.localCategory : work.category;
        return 'images/album/' + local + '/' + encodeURIComponent(name);
    };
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

    // 選項從全相簿取得，不因分類或繁簡切換而改變原始署名。
    const artistOf = work => String(work.artist || '').trim();
    const artistKey = work => artistOf(work) ? 'artist:' + artistOf(work) : 'unknown';
    const artistNames = [...new Set(works.map(artistOf).filter(Boolean))]
        .sort((a,b) => a.localeCompare(b,'zh-Hant',{numeric:true,sensitivity:'base'}));
    for (const name of artistNames) {
        const option = element('option', '', name);
        option.value = 'artist:' + name;
        option.setAttribute('data-album-artist-name','');
        artistSelect.append(option);
    }
    if (works.some(work => !artistOf(work))) {
        const option = element('option', '', '未標記繪師');
        option.value = 'unknown';
        artistSelect.append(option);
    }
    artistSelect.value = artistFilter;
    artistSelect.addEventListener('change', () => {
        artistFilter = artistSelect.value;
        if (mobile.matches && menuOpen) { setMenu(false); menu.focus({preventScroll:true}); }
        render();
        scrollToAlbumTop();
    });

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
        const candidates = work.sources?.[name] ? [name] : [...new Set(alternatives.flatMap(n => [n, n.replace(/\.[^.]+$/, x => x.toLowerCase()), n.replace(/\.[^.]+$/, x => x.toUpperCase())]))];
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
        return shuffledUnits.map(unit => unit.filter(work =>
            (category === 'all' || work.category === category) &&
            (artistFilter === 'all' || artistKey(work) === artistFilter)
        )).filter(unit => unit.length > 0);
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
            if(cards.length===2) {
                // 優先選目前較短的相鄰兩欄，固定 CAIO 左、DO HWAN 右。
                first=0;
                for(let c=1;c<cols-1;c++) {
                    if(heights[c]+heights[c+1]<heights[first]+heights[first+1]) first=c;
                }
            }
            for(let i=0;i<cards.length;i++) {
                const card=cards[i];
                const c=cards.length===2?first+i:heights.indexOf(Math.min(...heights));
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
        empty.textContent=artistFilter==='all'?'這個分類還沒有稿件。':'此分類沒有符合的稿件。';
        if (!groups.length) grid.style.height='0px';
        scheduleLayout();
    }

    function show(nextCategory) {
        category=categories.some(b=>b.dataset.albumCategory===nextCategory)?nextCategory:'all';
        categories.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.albumCategory===category)));
        if(mobile.matches) setMenu(false);
        render();
    }
    function scrollToAlbumTop() {
        requestAnimationFrame(()=>document.querySelector('.archive').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
    }
    categories.forEach(b=>b.addEventListener('click',()=>{
        const cat=b.dataset.albumCategory;
        if(mobile.matches) { setMenu(false); menu.focus({preventScroll:true}); }
        if(cat!==category) {
            if(window.CDAlbum.onNavigate) window.CDAlbum.onNavigate(cat);
            else show(cat);
        }
        scrollToAlbumTop();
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
        const matches = w => filesOf(w).some(f=>f.toLowerCase()===String(name).toLowerCase())||w.image.split('.')[0]===name;
        let work=visibleWorks.find(matches);
        if(!work && artistFilter!=='all' && works.some(w=>matches(w)&&(category==='all'||w.category===category))) {
            artistFilter='all';
            artistSelect.value='all';
            render();
            work=visibleWorks.find(matches);
        }
        if(work&&!viewer.open) {openViewer(work,0); const idx=filesOf(work).findIndex(f=>f.toLowerCase()===String(name).toLowerCase()); if(idx>0){viewerItems[viewerIndex].variant=idx;updateViewer();}}
    }};
})();
