import hashlib,json,pathlib,threading,http.server,os
from playwright.sync_api import sync_playwright
p=pathlib.Path('puzzles-matematicos/tecnopuzzles')
m=json.loads((p/'manifesto.json').read_text())
ids=['C00']+[f'C{i:02}' for i in range(1,51)]
ids[5:5]=['C04A','C04B']
assert [c['id'] for c in m['cards']]==ids
assert len(list(p.glob('TPZ-C*.png')))==53
for c in m['cards']:
    raw=(p/c['image']).read_bytes()
    assert hashlib.sha256(raw).hexdigest()==c['sha256'],c['id']
    assert raw[:8]==b'\x89PNG\r\n\x1a\n'
    assert int.from_bytes(raw[16:20],'big')==1536 and int.from_bytes(raw[20:24],'big')==1024
    print(c['id'],'SHA-256 e dimensões OK')
for r in m['resources']:
    assert (p/r['path']).is_file(),r
if os.environ.get('BROWSER'):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),http.server.SimpleHTTPRequestHandler)
    threading.Thread(target=s.serve_forever,daemon=True).start()
    base=f'http://127.0.0.1:{s.server_port}/puzzles-matematicos/'
    out=pathlib.Path('tpz-capturas');out.mkdir(exist_ok=True)
    with sync_playwright() as pw:
        b=getattr(pw,os.environ['BROWSER']).launch()
        page=b.new_page(viewport={'width':1280,'height':900},accept_downloads=True)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        def choose(cid):
            c=next(c for c in m['cards'] if c['id']==cid)
            page.locator('#mission-buttons button').nth(c['mission']).click()
            page.locator(f'#card-buttons button[data-card="{cid}"]').click()
            assert page.locator('#reader').get_attribute('data-current')==cid
        for w in (320,390,1280):
            page.set_viewport_size({'width':w,'height':900})
            assert page.goto(base+'index.html').ok
            page.locator('a[href="tecnopuzzles/index.html"]').click()
            page.wait_for_function("document.querySelector('#status').textContent.startsWith('Inventário carregado')")
            page.locator('#art').wait_for(state='visible')
            page.wait_for_function("document.querySelector('#art').complete && document.querySelector('#art').naturalWidth===1536")
            page.screenshot(path=str(out/f'leitor-{w}.png'),full_page=True)
            overflow=page.evaluate("""()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,offenders:[...document.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).map(e=>({tag:e.tagName,id:e.id,w:e.getBoundingClientRect().width}))})""")
            print(overflow)
            assert overflow['scroll']<=overflow['width'],overflow
        for c in m['cards']:
            choose(c['id'])
            page.wait_for_function("(name)=>{const im=document.querySelector('#art');return im.getAttribute('src')===name&&im.complete&&im.naturalWidth===1536&&im.naturalHeight===1024}",arg=c['image'])
            assert page.locator('#download').get_attribute('href')==c['image']
            print(c['id'],'leitura OK')
        assert page.locator('#next').is_disabled()
        page.click('#prev')
        assert page.locator('#reader').get_attribute('data-current')=='C49'
        page.click('#next')
        choose('C00')
        assert page.locator('#prev').is_disabled()
        choose('C43')
        page.fill('#answer','Investigação de teste')
        page.check('#done')
        page.click('#save')
        page.reload()
        page.wait_for_function("document.querySelector('#status').textContent.startsWith('Inventário carregado')")
        choose('C43')
        assert page.locator('#answer').input_value()=='Investigação de teste'
        assert page.locator('#done').is_checked()
        page.locator('#mission-buttons button').last.click()
        assert page.locator('#reader').get_attribute('data-current')=='C43'
        for n in (100,1000,10000,100000):
            page.locator(f'input[name="rounds"][value="{n}"]').check()
            page.click('#run')
        assert page.locator('#results tr').count()==4
        for row,n in zip(page.locator('#results tr').all(),(100,1000,10000,100000)):
            vals=row.locator('td').all_text_contents()
            assert int(vals[0])==n and 0<=int(vals[1])<=n
        page.click('#clear')
        assert page.locator('#results tr').count()==0
        for r in m['resources']:
            assert page.request.get(base+'tecnopuzzles/'+r['path']).ok,r
        for w in (320,390,1280):
            page.set_viewport_size({'width':w,'height':900})
            for cid in ('C00','C04A','C37','C50'):
                choose(cid)
                expected=next(c['image'] for c in m['cards'] if c['id']==cid)
                page.wait_for_function("(name)=>{const im=document.querySelector('#art');return im.getAttribute('src')===name&&im.complete&&im.naturalWidth===1536&&im.naturalHeight===1024&&!im.hidden}",arg=expected)
                page.locator('#art').scroll_into_view_if_needed()
                page.locator('#art').evaluate("(im)=>im.decode()")
                page.evaluate("()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))")
                page.locator('#art').screenshot(path=str(out/f'arte-{cid}-{w}.png'))
                page.screenshot(path=str(out/f'{cid}-{w}.png'),full_page=True)
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(cid,w)
        assert not errors,errors
        b.close()
