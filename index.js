(async () => {
  const { WebSocket } = await import('ws');
  const { HttpsProxyAgent } = await import('https-proxy-agent');
  const { SocksProxyAgent } = await import('socks-proxy-agent');
  const url = await import('url');
  const fetchModule = await import('node-fetch');
  const realFetch = fetchModule.default || fetchModule;
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--count' && args[i + 1]) {
      autoStartCount = parseInt(args[i + 1]);
      autoStartMode = true;
      break;
    }
  }
  process.on('uncaughtException', function (e) { console.log(e) });
  let isPaused = false;
  let currentBotInterface = {};
  let devastate = () => { };
  let target = {
    tank: 'basic',
    followMouse: true,
    feed: false,
    shift: false,
    mouseDown: false,
    rMouseDown: false,
    autofire: false,
    autospin: false,
    manualMode: false,
    manualX: 0,
    manualY: 0,
    chatSpam: "",
    chatSpamEnabled: false,
    _lastChatTime: 0
  };
  let lastChatAt = 0;
  let lastAutofire = false;
  let lastAutospin = false;
  const builds = {
    basic: "0/4/6/7/7/7/7/4",
    triangle: "0/2/3/7/7/7/7/7",
    smasher: "12/12/0/0/0/0/3/12/2/1"
  };
  const upgrade_map = { 1: 50, 2: 90, 3: 120, 4: 180 };
  const tanks = {
    basic: { path: "", build: "" },
    pursuer: { path: "uyiy", build: "0/0/0/0/0/0/0/9/0/0" },
    anni: { path: "kyu", build: builds.basic },
    shotgun: { path: "kj", build: builds.basic },
    penta: { path: "yuy", build: builds.basic },
    spread: { path: "yuu", build: builds.basic },
    octo: { path: "hyyc", build: "3/3/0/7/8/7/9/3/1/1" },
    autogunner: { path: "iiy", build: builds.basic },
    triplet: { path: "yuj", build: builds.basic },
    predator: { path: "uuy", build: builds.basic },
    triplex: { path: "yjy", build: builds.basic },
    quadruplex: { path: "yju", build: builds.basic },
    machinegunner: { path: "iih", build: builds.basic },
    cyclone: { path: "hyuc", build: builds.basic },
    factory: { path: "jhy", build: builds.basic },
    septatrap: { path: "hjic", build: "0/6/0/9/9/9/9" },
    obliterator: { path: "vkyuy", build: builds.basic },
    compound: { path: "kyui", build: builds.basic },
    wiper: { path: "kyuj", build: builds.basic },
    stomper: { path: ["k", "y", "u", [1, 3]], build: builds.basic },
    autoanni: { path: ["k", "y", "u", [2, 3]], build: builds.basic },
    shaver: { path: ["k", "y", "u", [2, 4]], build: builds.basic },
    eradicator: { path: ["k", "y", "u", [1, 4]], build: builds.basic },
    whirlwind: { path: "chyuk", build: "9/9/0/0/0/0/9" },
    tempest: { path: "chyuh", build: "9/9/0/0/0/0/9" },
    septamech: { path: "chjkh", build: "9/9/0/0/0/0/9" },
    doubleequalizer: { path: "yjyk", build: "9/9/0/0/0/0/9" },
    rigger: { path: "yjkk", build: "9/9/0/0/0/0/9" },
    doublespread: { path: "yuuy", build: "9/9/0/0/0/0/9" },
    palisade: { path: ["h", "j", "y", [3, 3]], build: "9/9/0/0/0/0/9" },
    megasmasher: { path: ["r", [3, 3], "y"], build: builds.smasher },
    spike: { path: ["r", [3, 3], "u"], build: builds.smasher },
    autoshasher: { path: ["r", [3, 3], "i"], build: builds.smasher },
    landmine: { path: ["r", [3, 3], "h"], build: builds.smasher },
    thorn: { path: ["r", [2, 3], "u", "y"], build: builds.smasher },
    megaspike: { path: ["r", [2, 3], "u", "u"], build: "12/12/0/0/0/0/0/7/3/8" },
    claymore: { path: ["r", [2, 3], "u", "i"], build: builds.smasher },
    spear: { path: ["r", [2, 3], "u", "j"], build: builds.smasher },
    prick: { path: ["r", [2, 3], "u", "k"], build: builds.smasher },
    slammer: { path: [[2, 3], "k", "y"], build: "8/10/12/0/0/0/0/12" },
    basher: { path: [[2, 3], "j", "j"], build: "8/10/12/0/0/0/0/12" },
    physician: { path: [[2, 3], [3, 3]], build: "0/12/0/0/0/0/12/12/3/3" },
    toppler: { path: "uijh", build: builds.basic },
    crack: { path: "yuyj", build: builds.basic },
    autooperator: { path: [[1, 3], "j", "j", [2, 3]], build: builds.basic },
    lorry: { path: "ihyy", build: "3/3/0/7/8/7/9/3/1/1" },
    engineer: { path: "kui", build: builds.basic },
    assembler: { path: "kuj", build: builds.basic },
    architect: { path: "kuk", build: builds.basic },
    auto5: { path: "hiy", build: builds.basic },
    mega3: { path: "hiu", build: builds.basic },
    auto6: { path: "hiiy", build: builds.basic },
    auto7: { path: "hiyy", build: builds.basic },
    mega5: { path: "hiyu", build: builds.basic },
    autoauto4: { path: "hiii", build: builds.basic },
    hurler3: { path: "hiui", build: builds.basic },
    batter4: { path: "hiiu", build: builds.basic },
    skimmer: { path: "khy", build: builds.basic },
    twister: { path: "khu", build: builds.basic },
    swarmer: { path: "khi", build: builds.basic },
    sidewinder: { path: "khh", build: builds.basic },
    fieldgun: { path: "khj", build: builds.basic },
    spinner: { path: "khju", build: builds.basic },
    helix_ar: { path: "khuh", build: builds.basic },
    hypertwister: { path: "khui", build: builds.basic },
    gyro: { path: "khuk", build: builds.basic },
    coli: { path: ["k", "h", "u", [3, 3]], build: builds.basic },
    hyperskimmer: { path: "khyi", build: builds.basic },
    skidder: { path: "khjy", build: builds.basic },
    ream: { path: "khyh", build: builds.basic },
    hyperswarmer: { path: "khih", build: builds.basic },
    molotov: { path: "khij", build: builds.basic },
    firework: { path: "khky", build: builds.basic },
    levi: { path: "khkh", build: builds.basic },
    hypercluster: { path: ["k", "h", [4, 2], "h"], build: builds.basic },
    neutron: { path: ["k", "h", [4, 2], [1, 4]], build: builds.basic },
    overczar: { path: "jyyy", build: builds.basic },
    tyrant: { path: "jyyk", build: builds.basic },
    autooverlord: { path: "jyyj", build: builds.basic },
    megaautooverseer: { path: "jyiy", build: builds.basic },
    tripleautooverseer: { path: "jyiu", build: builds.basic },
    autooverdrive: { path: "jyhh", build: builds.basic },
    headman: { path: "jkyy", build: builds.basic },
    overcheese: { path: "jkyu", build: builds.basic },
    overstorm: { path: "jjyu", build: builds.basic },
    diviner: { path: "jiyy", build: builds.basic },
    autonecro: { path: "jiyi", build: builds.basic },
    necrodrive: { path: "jiyh", build: builds.basic },
    megaautounderdrive: { path: "jiiy", build: builds.basic },
    tripleautounderdrive: { path: "jiiu", build: builds.basic },
    pentamancer: { path: "jiky", build: builds.basic },
    pentadrive: { path: "jikh", build: builds.basic },
    warlock: { path: "jikj", build: builds.basic },
    autopentaseer: { path: "jiki", build: builds.basic },
    warship: { path: "juuy", build: builds.basic },
    battlerdrive: { path: "jjiu", build: builds.basic },
    bismarck: { path: "juku", build: builds.basic },
    proddrive: { path: "jjjj", build: builds.basic },
    manufacture: { path: "jukj", build: builds.basic },
    dirigible: { path: "jukk", build: builds.basic },
    autobattleship: { path: "juhh", build: builds.basic },
    autoprod: { path: "juki", build: builds.basic },
    autocruiserdrive: { path: "jjih", build: builds.basic },
    rocket: { path: "huuy", build: "8/8/0/0/0/0/8/8/2/8" },
    fighter: { path: "huy", build: builds.triangle },
    bomber: { path: "huh", build: builds.triangle },
    autotriangle: { path: "huj", build: builds.triangle },
    surfer: { path: "huk", build: builds.triangle },
    eagle: { path: "kk", build: builds.triangle },
    phoenix: { path: "ihu", build: builds.triangle },
    vulture: { path: "uij", build: builds.triangle },
    browser: { path: "huky", build: builds.triangle },
    surferdrive: { path: "huki", build: builds.triangle },
    roller: { path: "hukh", build: builds.triangle },
    strider: { path: "hukk", build: builds.triangle },
    megaautotriangle: { path: "hujy", build: builds.triangle },
    tripleautotriangle: { path: "huju", build: builds.triangle },
    autofighter: { path: "huji", build: builds.triangle },
    autobomber: { path: "hujk", build: builds.triangle },
    kicker: { path: "uikj", build: builds.triangle },
    electrocutor: { path: "uiki", build: builds.triangle },
    autoeagle: { path: "kkk", build: builds.triangle },
    griffin: { path: "kkh", build: builds.triangle },
    gale: { path: "hyyi", build: "3/3/0/7/8/7/9/3/1/1" },
    octotank: { path: "hyy", build: "3/3/0/7/8/7/9/3/1/1" },
    automingler: { path: "hykj", build: "2/3/2/7/8/7/9/3/1/0" },
    mingler: { path: "hyk", build: builds.basic },
    nona: { path: "hjiy", build: builds.basic },
    septamachine: { path: "hjiu", build: builds.basic },
    chemist: { path: [[2, 3], [1, 2], [1, 2]], build: "3/3/0/7/8/7/9/3/1/1" },
    limpet: { path: [[2, 3], [1, 2], [1, 1]], build: builds.smasher },
  };
  const options = { start: () => { } };
  WebAssembly.instantiateStreaming = false;
  const arras = (function () {
    const log = function () { global.console.log(`[headless]`, ...arguments) };
    let app = false;
    const wasm = function () { return { arrayBuffer: function () { return app } } };
    let ready = false, script = false, o = [], then = function (f) {
      if (ready) { f(); } else { o.push(f); }
    };
    const initializeAndRunQueue = function () {
      ready = true;
      for (let i = 0, l = o.length; i < l; i++) { o[i](); }
      o = [];
      then = function (f) { f(); };
    };
    let prerequisites = 0;
    const onPrerequisiteLoaded = function () {
      prerequisites++;
      if (prerequisites === 2) { initializeAndRunQueue(); }
    };
    realFetch('https://arras.io/app.wasm').then(x => {
      x.arrayBuffer().then(x => { app = x; onPrerequisiteLoaded(); })
    });
    const loadScript = function () {
      const activateBot = (scriptContent) => { script = scriptContent; onPrerequisiteLoaded(); };
      const extractScriptFromHtml = (html) => {
        const scriptTagStart = html.indexOf('<script>');
        if (scriptTagStart === -1) { log('Error: No <script> tag found.'); return null; }
        let scriptContent = html.slice(scriptTagStart + 8);
        const scriptTagEnd = scriptContent.indexOf('</script');
        if (scriptTagEnd === -1) { log('Error: No closing </script> tag.'); return null; }
        return scriptContent.slice(0, scriptTagEnd);
      };
      realFetch('https://arras.io').then(x => x.text()).then(html => {
        const extractedScript = extractScriptFromHtml(html);
        if (extractedScript) { activateBot(extractedScript); }
      }).catch(err => { log('FATAL: Could not fetch arras.io.', err); });
    };
    loadScript();
    let trigger = {};
    const run = function (x, config, oa) {
      const log = function () { global.console.log(`[headless ${config.id}]`, ...arguments) };
      const internalBotInterface = {
        log: log,
        simulateKey: (code) => {
          if (trigger.keydown && trigger.keyup) {
            trigger.keydown(code);
            setTimeout(() => trigger.keyup(code), 50);
          }
        }
      };
      let destroy = function () {
        if (destroyed) { return }
        log('Destroying instance...')
        if (gameSocket && gameSocket.readyState < 3) { gameSocket.close(); gameSocket = false; }
        clearInterval(mainInterval);
        destroyed = true;
      }, destroyed = false;
      devastate = destroy;
      const setInterval = new Proxy(global.setInterval, {
        apply: function (a, b, c) { if (destroyed) { return } return Reflect.apply(a, b, c) }
      }), setTimeout = new Proxy(global.setTimeout, {
        apply: function (a, b, c) { if (destroyed) { return } return Reflect.apply(a, b, c) }
      });
      const elementListeners = new WeakMap();
      const allElements = [];
      const handleListener = function (type, f, element) {
        if (!element) return;
        if (!elementListeners.has(element)) { elementListeners.set(element, {}); }
        const listeners = elementListeners.get(element);
        if (!listeners[type]) { listeners[type] = []; }
        listeners[type].push(f);
      };
      const broadcastEvent = (type, event) => {
        const targets = [global.window, global.document, ...allElements];
        for (const t of targets) {
          const listeners = elementListeners.get(t);
          if (listeners && listeners[type]) {
            for (const f of listeners[type]) { try { f.call(t, event); } catch (e) { } }
          }
        }
      };
      trigger = {
        mousemove: (clientX, clientY) => broadcastEvent('mousemove', { isTrusted: true, clientX, clientY }),
        mousedown: (clientX, clientY, button) => broadcastEvent('mousedown', { isTrusted: true, clientX, clientY, button }),
        mouseup: (clientX, clientY, button) => broadcastEvent('mouseup', { isTrusted: true, clientX, clientY, button }),
        keydown: (code, repeat) => broadcastEvent('keydown', { isTrusted: true, code, key: '', repeat: repeat || false, preventDefault: () => {} }),
        keyup: (code, repeat) => broadcastEvent('keyup', { isTrusted: true, code, key: '', repeat: repeat || false, preventDefault: () => {} }),
      };
      global.window = global.parent = global.top = {
        WebAssembly,
        googletag: { cmd: { push: f => { try { f(); } catch(e){} } }, defineSlot: function(){return this}, addService: function(){return this}, display: function(){return this}, pubads: function(){return this}, enableSingleRequest: function(){return this}, collapseEmptyDivs: function(){return this}, enableServices: function(){return this} },
        arrasAdDone: true
      };
      global.crypto = global.window.crypto = { getRandomValues: a => a };
      global.addEventListener = global.window.addEventListener = (type, f) => handleListener(type, f, global.window);
      global.removeEventListener = global.window.removeEventListener = () => {};
      global.Image = global.window.Image = () => ({});
      let inputs = [], setValue = function (str) {
        for (let i = 0, l = inputs.length; i < l; i++) {
          const input = inputs[i];
          input.value = str;
          const listeners = elementListeners.get(input);
          if (listeners) {
            const event = { target: input, isTrusted: true };
            if (listeners.input) { for (const f of listeners.input) { try { f.call(input, event); } catch(e){} } }
            if (listeners.change) { for (const f of listeners.change) { try { f.call(input, event); } catch(e){} } }
          }
        }
      };
      let position = [0, 0, 5], died = false, died2 = false, ignore = false, disconnected = false, connected = false, inGame = false, reconnectCount = 0, isUpgrading = false;
      let innerWidth = global.window.innerWidth = 500;
      let innerHeight = global.window.innerHeight = 500;
      let st = 2, lx = 0, gd = 1, canvasRef = {}, sr = 1, s = 1;
      const g = function () {
        let w = innerWidth, h = innerHeight;
        if (!canvasRef.width) canvasRef.width = w;
        if (w * 0.5625 > h) { s = 888.888888888 / w; } else { s = 500 / h; }
        sr = canvasRef.width / w;
      };
      g();
      global.document = global.window.document = (function () {
        const emptyFunc = () => {};
        const emptyStyle = { setProperty: emptyFunc };
        const simulatedContext2D = {
          isContextLost: () => false,
          fillText: function () {
            if (ignore) { return }
            let a = Array.from(arguments);
            if (this.font === 'bold 7px Ubuntu' && this.fillStyle === 'rgb(255,255,255)') {
              if (a[0] === `You have spawned! Welcome to the game.`) { hasJoined = firstJoin = true; position[0] = position[1] = 0; }
              else if (a[0] === 'You have traveled through a portal!') { hasJoined = true; position[0] = position[1] = 0; }
              if (!died && (a[0].startsWith('Survived for ') || a[0].startsWith('Succumbed to ') || a[0] === 'You have self-destructed.' || a[0] === 'Vanished into thin air' || a[0].startsWith('You have been killed by '))) { died = true; }
            }
            if (this.font === 'bold 7.5px Ubuntu' && this.fillStyle === 'rgb(231,137,109)') {
              if (a[0] === 'You have been temporarily banned from the game.' || a[0] === 'Your IP address have been blacklisted due to suspicious activities.') { disconnected = true; destroy(); log('[arras]', a[0]); }
              else if (a[0].startsWith('The connection closed due to ')) {
                disconnected = true;
                if (!destroyed) {
                  destroy();
                  if (connected && reconnectCount < config.reconnectAttempts) {
                    reconnectCount++;
                    log(`Reconnecting in ${config.reconnectDelay/1000}s... (${reconnectCount}/${config.reconnectAttempts})`);
                    global.setTimeout(() => run(x, config, arras), config.reconnectDelay);
                  }
                }
              }
            }
            if (this.font === 'bold 5.1px Ubuntu' && this.fillStyle === 'rgb(255,255,255)') {
              if (a[0].startsWith('Coordinates: (')) {
                if (died2) { hasJoined = true; }
                let b = a[0].slice(14), l = b.length;
                if (b[l-1] === ')') { b = b.slice(0, l-1).split(', '); if (b.length === 2) { position[0] = parseFloat(b[0]); position[1] = parseFloat(b[1]); position[2] = 5; } }
              }
            }
          },
          measureText: text => ({ width: text.length }),
          clearRect: emptyFunc, strokeRect: emptyFunc, fillRect: emptyFunc,
          save: emptyFunc, translate: emptyFunc, clip: emptyFunc, restore: emptyFunc,
          beginPath: emptyFunc,
          moveTo: function () {
            canvasRef = this.canvas;
            if (st > 0) { st--; if (st === 1) { lx = arguments[0]; } else { const diff = arguments[0] - lx; if (diff !== 0) { gd = sr / diff; } } }
          },
          lineTo: emptyFunc, rect: emptyFunc, arc: emptyFunc, ellipse: emptyFunc, roundRect: emptyFunc, closePath: emptyFunc,
          fill: emptyFunc, stroke: emptyFunc, strokeText: emptyFunc, drawImage: emptyFunc,
        };
        const createElement = function (tag, options) {
          const element = {
            tag: tag ? tag.toLowerCase() : '',
            appended: false, value: '', style: emptyStyle,
            addEventListener: (type, f) => handleListener(type, f, element),
            setAttribute: emptyFunc,
            appendChild: e => { e.appended = true; },
            focus: emptyFunc, blur: emptyFunc, remove: emptyFunc,
            getBoundingClientRect: () => ({ width: innerWidth, height: innerHeight, top: 0, left: 0, bottom: innerHeight, right: innerWidth }),
          };
          if (element.tag === 'canvas') {
            element.toDataURL = () => 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAFCAYAAACNbyblAAAADElEQVQImWNgoBMAAABpAAFEI8ARAAAAAElFTkSuQmCC';
            element.getContext = type => { if (type === '2d') { simulatedContext2D.canvas = element; return simulatedContext2D; } return null; };
          }
          if (element.tag === 'input') { inputs.push(element); }
          allElements.push(element);
          if (options) { Object.assign(element, options); }
          return element;
        };
        const doc = createElement('document', { createElement, body: null, fonts: { load: () => true }, referrer: '' });
        doc.body = createElement('body');
        return doc;
      })();
      global.location = global.window.location = { hostname: 'arras.io', hash: config.hash, query: '' };
      let lastHash = global.location.hash;
      global.prompt = global.window.prompt = () => {};
      let devicePixelRatio = global.window.devicePixelRatio = 1;
      let a = false;
      global.requestAnimationFrame = global.window.requestAnimationFrame = f => { st = 2; g(); a = f; };
      global.performance = { time: 0, now: function () { return this.time; } };
      const console = { log: new Proxy(global.console.log, { apply: (a, b, args) => { if (args[0] === '%cStop!' || (args[0]?.startsWith?.('%cHackers'))) { return; } return Reflect.apply(a, b, args); } }) };
      let proxyAgent = null;
      if (config.proxy) {
        if (config.proxy.type === 'socks') { proxyAgent = new SocksProxyAgent(config.proxy.url); }
        else if (config.proxy.type === 'http') { proxyAgent = new HttpsProxyAgent(config.proxy.url); }
      }
      let i = 0, controller = {
        x: 250, y: 250,
        mouseDown: button => trigger.mousedown(controller.x, controller.y, button),
        mouseUp: button => trigger.mouseup(controller.x, controller.y, button),
        click: async (x, y) => { trigger.mousedown(x, y, 0); await new Promise(r => setTimeout(r, 50)); trigger.mouseup(x, y, 0); },
        press: code => { trigger.keydown(code); trigger.keyup(code); },
        chat: function (str) {
          if (!str) return;
          controller.press('Enter');
          global.performance.time += 200;
          if (typeof a === 'function') a();
          setValue(str);
          global.performance.time += 200;
          if (typeof a === 'function') a();
          controller.press('Enter');
          global.performance.time += 200;
          if (typeof a === 'function') a();
          setValue("");
        },
        moveDirection: (x, y) => {
          trigger[x < 0 ? 'keydown' : 'keyup']('KeyA');
          trigger[y < 0 ? 'keydown' : 'keyup']('KeyW');
          trigger[x > 0 ? 'keydown' : 'keyup']('KeyD');
          trigger[y > 0 ? 'keydown' : 'keyup']('KeyS');
        },
      };
      let statusRecieved = false, firstJoin = false, hasJoined = false, timeouts = {}, block = false;
      function getDir(x1, y1, x2, y2) { return Math.atan2(y2 - y1, x2 - x1); }
      function stopMoving() { for (const key of "WASD") { trigger.keyup("Key" + key); } }
      function pathfind(x, y) {
        const angle = getDir(position[0], position[1], x, y);
        let hold = {};
        if (angle >= -Math.PI/8 && angle < Math.PI/8) hold["KeyD"] = true;
        else if (angle >= Math.PI/8 && angle < 3*Math.PI/8) { hold["KeyS"] = true; hold["KeyD"] = true; }
        else if (angle >= 3*Math.PI/8 && angle < 5*Math.PI/8) hold["KeyS"] = true;
        else if (angle >= 5*Math.PI/8 && angle < 7*Math.PI/8) { hold["KeyS"] = true; hold["KeyA"] = true; }
        else if (angle >= 7*Math.PI/8 || angle < -7*Math.PI/8) hold["KeyA"] = true;
        else if (angle >= -7*Math.PI/8 && angle < -5*Math.PI/8) { hold["KeyW"] = true; hold["KeyA"] = true; }
        else if (angle >= -5*Math.PI/8 && angle < -3*Math.PI/8) hold["KeyW"] = true;
        else { hold["KeyW"] = true; hold["KeyD"] = true; }
        for (let key of "WASD") { key = "Key" + key; trigger[hold[key] ? "keydown" : "keyup"](key); }
      }
      async function onJoin() {
        if (isUpgrading) return;
        isUpgrading = true;
        block = true;
        died2 = false;
        controller.press('KeyL');
        position[2] = 5;
        reconnectCount = 0;
        const tankSpec = target.tank && tanks[target.tank];
        if (tankSpec && tankSpec.path) {
          const path = Array.isArray(tankSpec.path) ? tankSpec.path : tankSpec.path.split('');
          for (const key of path) {
            if (key === "wait") { await new Promise(r => setTimeout(r, 1000)); }
            else if (Array.isArray(key)) { await new Promise(r => setTimeout(r, 500)); await controller.click(upgrade_map[key[0]], upgrade_map[key[1]]); await new Promise(r => setTimeout(r, 500)); }
            else { controller.press("Key" + key.toUpperCase()); }
          }
        }
        let build;
        if (target.feed) { build = [0, 0, 12, 0, 0, 0, 0, 8]; controller.press("KeyR"); }
        else { build = (tankSpec?.build || builds.basic).split("/"); }
        let i2 = 0;
        for (let i = 1; i <= build.length; i++) {
          const stat = parseInt(build[i2]);
          if (i == 10) { i = 0; }
          for (let i3 = 0; i3 < stat; i3++) { controller.press("Digit" + i); }
          if (i == 0) break;
          i2++;
        }
        for (const key of config.keysHold) { trigger.keydown("Key" + key.toUpperCase()); }
        inGame = true;
        if (target.autofire) { controller.press("KeyE"); }
        lastAutofire = target.autofire;
        if (target.autospin) { controller.press("KeyC"); }
        lastAutospin = target.autospin;
        block = false;
        isUpgrading = false;
        hasJoined = false;
      }
      const mainInterval = setInterval(function () {
        if (block || isPaused) { return; }
        if (a) {
          switch (i) {
            case 1: { setValue(config.name); controller.press("Enter"); break; }
          }
          if (lastHash !== global.location.hash) { lastHash = global.location.hash; }
          let at = timeouts[i];
          if (at) { delete timeouts[i]; for (let i = 0, l = at.length; i < l; i++) { at[i](); } }
          position[2]--;
          if (position[2] < 0) { controller.press('KeyL'); }
          if (hasJoined) {
            hasJoined = false;
            if (isUpgrading) return;
            firstJoin = false;
            if (!target.tank || !tanks[target.tank]) { target.tank = 'basic'; }
            const path = tanks[target.tank]?.path;
            const hasArrayPath = Array.isArray(path) && path.some(k => Array.isArray(k));
            if (hasArrayPath) { setTimeout(onJoin, 1200); } else { onJoin(); }
          }
          // ── CHAT SPAM ──
          if (inGame && target.chatSpamEnabled && target.chatSpam) {
            const now = Date.now();
            if (!target._lastChatTime || now - target._lastChatTime > 3000) {
              target._lastChatTime = now;
              controller.chat(target.chatSpam);
            }
          }
          if (inGame && config.type === 'follow') {
            // ── NO MOVE: stay at current position ──
            if (target.noMove) {
              stopMoving();
            } else if (target.x !== undefined && target.x !== null) {
              let moveX = target.x, moveY = target.y;
              if (target.followMouse) { moveX = target.x + (target.mouseX || 0); moveY = target.y + (target.mouseY || 0); }
              if (position[2] > 0) { pathfind(moveX, moveY); }
              else { stopMoving(); }
            }
            // Aim
            if (target.x !== undefined) {
              let angle;
              if (target.shift) { angle = Math.atan2(target.mouseY || 0, target.mouseX || 0); }
              else { angle = getDir(position[0], position[1], target.x + (target.mouseX||0), target.y + (target.mouseY||0)); }
              controller.x = (innerWidth / 2) + Math.cos(angle) * 200;
              controller.y = (innerHeight / 2) + Math.sin(angle) * 200;
              trigger.mousemove(controller.x, controller.y);
            }
            controller[target.mouseDown && !target.feed ? "mouseDown" : "mouseUp"]();
            controller[target.rMouseDown && !target.feed ? "mouseDown" : "mouseUp"](2);
            if (target.autofire !== lastAutofire) { controller.press("KeyE"); lastAutofire = target.autofire; }
            if (target.autospin !== lastAutospin) { controller.press("KeyC"); lastAutospin = target.autospin; }
          }
          if (died) {
            inGame = false;
            stopMoving();
            block = true; ignore = true;
            let index = 0;
            let interval = setInterval(function () {
              if (destroyed) { clearInterval(interval); return; }
              for (let i = 0; i < 30; i++) {
                let r = 100 + 900 * Math.random(), q = 100 + 900 * Math.random(), p = 0.5 + Math.random();
                innerWidth = global.window.innerWidth = r; innerHeight = global.window.innerHeight = q;
                devicePixelRatio = global.window.devicePixelRatio = p;
                global.performance.time += 9000; a();
              }
              index++;
              if (index >= 2) { clearInterval(interval); end(); }
            }, 30), end = function () {
              innerWidth = global.window.innerWidth = 500; innerHeight = global.window.innerHeight = 500;
              devicePixelRatio = global.window.devicePixelRatio = 1;
              if (config.autoRespawn) {
                died2 = true;
                const interv = setInterval(() => { controller.press('Enter'); controller.press('Escape'); if (!died2) { clearInterval(interv); } }, 1000);
              }
              block = false; ignore = false;
              global.performance.time += 9000; a();
              if (statusRecieved) { i++; }
            };
            died = false; return;
          }
          global.performance.time += 9000; a();
          if (statusRecieved) { i++; }
        }
      }, 100);
      global.localStorage = global.window.localStorage = { setItem: function(i,v){this[i]=v}, getItem: function(i){return this[i]} };
      global.fetch = global.window.fetch = new Proxy(realFetch, {
        apply: function (a, b, args) {
          let u = args[0];
          if (u.startsWith('./')) { u = args[0] = 'https://arras.io' + u.slice(1); }
          else if (u.startsWith('/')) { u = args[0] = 'https://arras.io' + u; }
          let options = args[1] || {};
          if (proxyAgent) { options.agent = proxyAgent; }
          args[1] = options;
          if (u.includes('app.wasm')) { return wasm(); }
          if (u.endsWith('/clientCount')) { return new Promise(resolve => resolve({ json: async () => ({ "ok": true, "clients": 7777 }) })); }
          const fetchPromise = Reflect.apply(a, b, args);
          if (u.endsWith('/status')) {
            return fetchPromise.then(async response => {
              const ct = response.headers?.get?.('content-type') || '';
              if (ct.includes('application/json') || ct.includes('text/json')) {
                response.clone().json().then(i => { if (i.ok && i.status) { statusRecieved = true; status = Object.values(i.status); } }).catch(() => {});
                return response;
              }
              return { ok: true, status: 200, headers: new Map([['content-type','application/json']]), json: async () => ({ ok: false, status: {} }), text: async () => '{}', arrayBuffer: async () => Buffer.from('{}'), clone: function(){return this;} };
            }).catch(() => ({ ok: false, json: async () => ({ ok: false }), clone: function(){return this;} }));
          }
          return fetchPromise;
        }
      });
      global.navigator = global.window.navigator = {};
      let gameSocket = false, host = false;
      global.WebSocket = global.window.WebSocket = new Proxy(WebSocket, {
        construct: function (a, b, c) {
          const fullUrl = b[0];
          host = new url.URL(fullUrl).host;
          let h = {
            headers: {
              'user-agent': `Mozilla/5.0 (X11; CrOS x86_64 14588.123.0) AppleWebKit/${(100+900*Math.random()).toFixed(2)} (KHTML, like Gecko) Chrome 101.0.0.0 Safari ${(100+900*Math.random()).toFixed(2)}`,
              'accept-encoding': 'gzip, deflate, br', 'accept-language': 'en-US,en;q=0.9',
              'cache-control': 'no-cache', 'connection': 'Upgrade', 'origin': 'https://arras.io',
              'pragma': 'no-cache', 'upgrade': 'websocket',
              'Sec-WebSocket-Protocol': b[1] ? b[1].join(', ') : '', 'host': host
            },
            followRedirects: true, origin: 'https://arras.io',
          };
          if (proxyAgent) { h.agent = proxyAgent; }
          const d = Reflect.construct(a, [fullUrl, b[1], h], c);
          d.addEventListener('open', () => { connected = true; });
          d.addEventListener('close', () => { if (gameSocket === d) { gameSocket = false; } });
          d.addEventListener('message', () => {});
          gameSocket = d;
          return d;
        }
      });
      eval(x);
      let ca = oa || {};
      ca.window = global.window; ca.destroy = destroy; ca.controller = controller; ca.trigger = trigger;
      return Object.assign(ca, internalBotInterface);
    };
    let id = 0;
    let arras = {
      then: cb => { then(() => cb(arras)); },
      create: function (o) { o.id = o.id !== undefined ? o.id : id++; return run(script, o); }
    };
    if (options.start) { options.start(arras); }
    return arras;
  })();
  process.on('message', (message) => {
    if (message.type === 'start') {
      const config = message.config;
      arras.then(function () { currentBotInterface = arras.create(config); });
    } else if (message.type === 'pause') {
      isPaused = message.paused;
    } else if (message.type === 'key_command') {
      if (currentBotInterface.simulateKey) { currentBotInterface.simulateKey(message.key); }
    } else if (message.type == 'position') {
      target.x = message.x;
      target.y = message.y;
      target.mouseX = message.mouseX;
      target.mouseY = message.mouseY;
      target.mouseDown = message.mouseDown;
      target.rMouseDown = message.rMouseDown;
      target.followMouse = message.mouse;
      target.feed = message.feeding;
      target.shift = message.shift;
      target.autofire = message.autofire;
      target.autospin = message.autospin;
      target.manualMode = message.manualMode;
      target.manualX = message.manualX;
      target.manualY = message.manualY;
      // ── NO MOVE fix ──
      target.noMove = (message.x === target.x && message.y === target.y && !message.mouseDown);
    } else if (message.type == 'tankselect') {
      target.tank = message.tank;
      if (!tanks[target.tank]) { target.tank = 'basic'; }
    } else if (message.type == 'chat') {
      if (message.spam) {
        target.chatSpam = message.message;
        target.chatSpamEnabled = true;
        target._lastChatTime = 0;
      } else {
        target.chatSpam = "";
        target.chatSpamEnabled = false;
        if (message.message && currentBotInterface?.controller) {
          currentBotInterface.controller.chat(message.message);
        }
      }
    } else if (message.type == 'setname') {
      // Update bot name for next respawn
      if (currentBotInterface && currentBotInterface.config) {
        currentBotInterface.config.name = message.name;
      }
      // Also update via setValue if in game
      target.pendingName = message.name;
    } else if (message.type == 'destroy') {
      devastate();
      process.exit();
    }
  });
})();
