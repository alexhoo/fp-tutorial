// All code snippets stored as raw strings to avoid Astro parsing ${} as expressions.
// HTML for syntax highlighting is pre-built here.

const kw  = (s: string) => `<span class="token-kw">${s}</span>`;
const fn  = (s: string) => `<span class="token-fn">${s}</span>`;
const str = (s: string) => `<span class="token-str">${s}</span>`;
const num = (s: string) => `<span class="token-num">${s}</span>`;
const cm  = (s: string) => `<span class="token-cm">${s}</span>`;
const cl  = (s: string) => `<span class="token-cl">${s}</span>`;

// helper: escape < > in plain text regions
const e = (s: string) => s.replace(/</g, '&lt;').replace(/>/g, '&gt;');

export interface Chapter {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  type: string;
  typeColor: string;
  lawTitle?: string;
  lawAccent?: string;
  lawHtml?: string;
  prose: string;
  code: string;
  afterHtml?: string;
}

// ─────────────────────────────────────────────────────────────────
// 01 · FUNCTOR
// ─────────────────────────────────────────────────────────────────
const functorCode = [
  cm('// ── Implementación de Box (Functor mínimo) ─────────────'),
  `${kw('const')} ${fn('Box')} = value =&gt; ({`,
  `  value,`,
  `  map:     fn =&gt; ${fn('Box')}(fn(value)),`,
  `  inspect: () =&gt; ${str('`Box(${value})`')},`,
  `});`,
  ``,
  cm('// ── Uso básico ──────────────────────────────────────────'),
  `${kw('const')} result = ${fn('Box')}(${num('5')})`,
  `  .map(x =&gt; x * ${num('2')})`,
  `  .map(x =&gt; x + ${num('1')})`,
  `  .map(x =&gt; ${str('`Valor: ${x}`')});`,
  ``,
  `console.log(result.inspect());`,
  ``,
  cm('// ── Verificar las leyes ─────────────────────────────────'),
  `${kw('const')} F = ${fn('Box')}(${num('42')});`,
  ``,
  `console.log(${str('"Identity:"')}, ${fn('Box')}(${num('42')}).map(x =&gt; x).value === ${num('42')});`,
  ``,
  `${kw('const')} double = x =&gt; x * ${num('2')};`,
  `${kw('const')} inc    = x =&gt; x + ${num('1')};`,
  `${kw('const')} composed = F.map(double).map(inc).value;`,
  `${kw('const')} fused    = F.map(x =&gt; inc(double(x))).value;`,
  ``,
  `console.log(${str('"Composition:"')}, composed === fused, ${str('`(${composed} === ${fused})`')});`,
].join('\n');

// ─────────────────────────────────────────────────────────────────
// 02 · MONOID
// ─────────────────────────────────────────────────────────────────
const monoidCode = [
  cm('// ── Sum Monoid ──────────────────────────────────────────'),
  `${kw('const')} ${cl('Sum')} = value =&gt; ({`,
  `  value,`,
  `  concat:  other =&gt; ${cl('Sum')}(value + other.value),`,
  `  inspect: () =&gt; ${str('`Sum(${value})`')},`,
  `});`,
  `${cl('Sum')}.empty = () =&gt; ${cl('Sum')}(${num('0')});`,
  ``,
  cm('// ── All Monoid (AND lógico) ──────────────────────────────'),
  `${kw('const')} ${cl('All')} = value =&gt; ({`,
  `  value,`,
  `  concat:  other =&gt; ${cl('All')}(value &amp;&amp; other.value),`,
  `  inspect: () =&gt; ${str('`All(${value})`')},`,
  `});`,
  `${cl('All')}.empty = () =&gt; ${cl('All')}(${kw('true')});`,
  ``,
  cm('// ── fold: reduce una lista con un Monoid ─────────────────'),
  `${kw('const')} fold = (M, xs) =&gt; xs.reduce(`,
  `  (acc, x) =&gt; acc.concat(M(x)),`,
  `  M.empty()`,
  `);`,
  ``,
  cm('// ── Ejemplos ────────────────────────────────────────────'),
  `${kw('const')} total = fold(${cl('Sum')}, [${num('1')}, ${num('2')}, ${num('3')}, ${num('4')}, ${num('5')}]);`,
  `console.log(${str('"Suma total:"')}, total.inspect());`,
  ``,
  `${kw('const')} allPositive = fold(${cl('All')}, [${num('3')}, ${num('7')}, -${num('1')}, ${num('2')}].map(n =&gt; n &gt; ${num('0')}));`,
  `console.log(${str('"Todos positivos:"')}, allPositive.inspect());`,
  ``,
  cm('// ── First Monoid (toma el primero no-null) ───────────────'),
  `${kw('const')} ${cl('First')} = value =&gt; ({`,
  `  value,`,
  `  concat: other =&gt; value != ${kw('null')} ? ${cl('First')}(value) : other,`,
  `});`,
  `${cl('First')}.empty = () =&gt; ${cl('First')}(${kw('null')});`,
  ``,
  `${kw('const')} config = fold(${cl('First')}, [${kw('null')}, ${kw('null')}, ${str('"production"')}, ${str('"local"')}]);`,
  `console.log(${str('"Config activa:"')}, config.value);`,
].join('\n');

// ─────────────────────────────────────────────────────────────────
// 03 · MAYBE
// ─────────────────────────────────────────────────────────────────
const maybeCode = [
  cm('// ── Maybe ADT ───────────────────────────────────────────'),
  `${kw('const')} ${cl('Just')} = value =&gt; ({`,
  `  isNothing:  false,`,
  `  map:        fn  =&gt; ${cl('Just')}(fn(value)),`,
  `  chain:      fn  =&gt; fn(value),`,
  `  getOrElse:  _   =&gt; value,`,
  `  inspect:    ()  =&gt; ${str('`Just(${JSON.stringify(value)})`')},`,
  `});`,
  ``,
  `${kw('const')} ${cl('Nothing')} = {`,
  `  isNothing:  true,`,
  `  map:        _fn =&gt; ${cl('Nothing')},`,
  `  chain:      _fn =&gt; ${cl('Nothing')},`,
  `  getOrElse:  d   =&gt; d,`,
  `  inspect:    ()  =&gt; ${str('"Nothing"')},`,
  `};`,
  ``,
  `${kw('const')} Maybe = value =&gt; value == ${kw('null')} ? ${cl('Nothing')} : ${cl('Just')}(value);`,
  ``,
  cm('// ── Ejemplo: leer config anidada ────────────────────────'),
  `${kw('const')} config = { database: { host: ${str('"localhost"')}, port: ${num('5432')} } };`,
  ``,
  `${kw('const')} getPort = cfg =&gt;`,
  `  Maybe(cfg).map(c =&gt; c.database).map(db =&gt; db.port).getOrElse(${num('3306')});`,
  ``,
  `${kw('const')} getTimeout = cfg =&gt;`,
  `  Maybe(cfg).map(c =&gt; c.timeouts).map(t =&gt; t.connection).getOrElse(${num('30000')});`,
  ``,
  `console.log(${str('"Puerto:"')},    getPort(config));`,
  `console.log(${str('"Timeout:"')},   getTimeout(config));`,
  `console.log(${str('"Sin config:"')}, getPort(${kw('null')}));`,
  ``,
  cm('// ── Cadena de operaciones safe ───────────────────────────'),
  `${kw('const')} users = [{ name: ${str('"Alexis"')}, age: ${num('28')} }, { name: ${str('"Lee"')} }];`,
  ``,
  `${kw('const')} getAge = user =&gt;`,
  `  Maybe(user)`,
  `    .chain(u =&gt; Maybe(u.age))`,
  `    .map(age =&gt; ${str('`${age} años`')})`,
  `    .getOrElse(${str('"edad desconocida"')});`,
  ``,
  `users.forEach(u =&gt; console.log(u.name + ${str('":"')}, getAge(u)));`,
].join('\n');

// ─────────────────────────────────────────────────────────────────
// 04 · EITHER
// ─────────────────────────────────────────────────────────────────
const eitherCode = [
  cm('// ── Either ADT ──────────────────────────────────────────'),
  `${kw('const')} ${cl('Right')} = value =&gt; ({`,
  `  isRight: true,`,
  `  map:     fn               =&gt; ${cl('Right')}(fn(value)),`,
  `  chain:   fn               =&gt; fn(value),`,
  `  fold:    (onLeft, onRight) =&gt; onRight(value),`,
  `  inspect: ()               =&gt; ${str('`Right(${JSON.stringify(value)})`')},`,
  `});`,
  ``,
  `${kw('const')} ${cl('Left')} = err =&gt; ({`,
  `  isRight: false,`,
  `  map:     _fn              =&gt; ${cl('Left')}(err),`,
  `  chain:   _fn              =&gt; ${cl('Left')}(err),`,
  `  fold:    (onLeft, _)      =&gt; onLeft(err),`,
  `  inspect: ()               =&gt; ${str('`Left(${err})`')},`,
  `});`,
  ``,
  cm('// ── Validaciones como Either ─────────────────────────────'),
  `${kw('const')} validateEmail = email =&gt;`,
  `  email.includes(${str('"@"')}) ? ${cl('Right')}(email) : ${cl('Left')}(${str('"Email inválido: falta @"')});`,
  ``,
  `${kw('const')} validateLength = str =&gt;`,
  `  str.length &gt;= ${num('6')} ? ${cl('Right')}(str) : ${cl('Left')}(${str('`Muy corto: mínimo 6 caracteres`')});`,
  ``,
  `${kw('const')} validatePassword = str =&gt;`,
  `  ${cl('Right')}(str).chain(validateLength).map(p =&gt; p.trim());`,
  ``,
  cm('// ── Pipeline de registro ─────────────────────────────────'),
  `${kw('const')} register = (email, password) =&gt;`,
  `  ${cl('Right')}({ email, password })`,
  `    .chain(({ email, password }) =&gt;`,
  `      validateEmail(email).map(() =&gt; password)`,
  `    )`,
  `    .chain(validatePassword)`,
  `    .map(pwd =&gt; ({ email, token: btoa(pwd) }));`,
  ``,
  `${kw('const')} handle = result =&gt;`,
  `  result.fold(`,
  `    err  =&gt; ${str('`❌ Error: ${err}`')},`,
  `    data =&gt; ${str('`✅ Registrado: ${data.email}`')}`,
  `  );`,
  ``,
  `console.log(handle(register(${str('"alexis@dev.io"')}, ${str('"s3cr3t"')})));`,
  `console.log(handle(register(${str('"noatsign"')},       ${str('"s3cr3t"')})));`,
  `console.log(handle(register(${str('"a@b.com"')},        ${str('"123"')})));`,
].join('\n');

// ─────────────────────────────────────────────────────────────────
// 05 · MONAD
// ─────────────────────────────────────────────────────────────────
const monadCode = [
  cm('// Reutilizamos Maybe ─────────────────────────────────────'),
  `${kw('const')} ${cl('Just')}    = v =&gt; ({ map: f =&gt; ${cl('Just')}(f(v)), chain: f =&gt; f(v), getOrElse: _ =&gt; v, inspect: () =&gt; ${str('`Just(${v})`')} });`,
  `${kw('const')} ${cl('Nothing')} = { map: _ =&gt; ${cl('Nothing')}, chain: _ =&gt; ${cl('Nothing')}, getOrElse: d =&gt; d, inspect: () =&gt; ${str('"Nothing"')} };`,
  `${kw('const')} Maybe   = v =&gt; v == ${kw('null')} ? ${cl('Nothing')} : ${cl('Just')}(v);`,
  ``,
  cm('// ── El problema que resuelve chain ───────────────────────'),
  `${kw('const')} users = {`,
  `  ${num('1')}: { name: ${str('"Alexis"')}, teamId: ${num('10')} },`,
  `  ${num('2')}: { name: ${str('"Sam"')},    teamId: ${kw('null')} },`,
  `};`,
  `${kw('const')} teams = {`,
  `  ${num('10')}: { name: ${str('"Frontend"')}, lead: ${str('"Alexis"')} },`,
  `};`,
  ``,
  `${kw('const')} findUser = id =&gt; Maybe(users[id]);`,
  `${kw('const')} findTeam = id =&gt; Maybe(teams[id]);`,
  ``,
  cm('// chain aplana: evita Maybe(Maybe(team))'),
  `${kw('const')} getTeamName = userId =&gt;`,
  `  findUser(userId)`,
  `    .chain(user =&gt; findTeam(user.teamId))`,
  `    .map(team  =&gt; team.name)`,
  `    .getOrElse(${str('"Sin equipo"')});`,
  ``,
  `console.log(${str('"User 1 →"')}, getTeamName(${num('1')}));`,
  `console.log(${str('"User 2 →"')}, getTeamName(${num('2')}));`,
  `console.log(${str('"User 9 →"')}, getTeamName(${num('9')}));`,
  ``,
  cm('// ── Array como Monad (flatMap) ───────────────────────────'),
  `${kw('const')} tags = [[${str('"react"')}, ${str('"fp"')}], [${str('"js"')}, ${str('"ts"')}], [${str('"node"')}]];`,
  `${kw('const')} flat = tags.flatMap(t =&gt; t.map(s =&gt; ${str('`#${s}`')}));`,
  `console.log(flat);`,
].join('\n');

// ─────────────────────────────────────────────────────────────────
// 06 · STATE
// ─────────────────────────────────────────────────────────────────
const stateCode = [
  cm('// ── State Monad ──────────────────────────────────────────'),
  `${kw('const')} ${cl('State')} = run =&gt; ({`,
  `  run,`,
  `  map: fn =&gt; ${cl('State')}(s =&gt; {`,
  `    ${kw('const')} { value, state } = run(s);`,
  `    ${kw('return')} { value: fn(value), state };`,
  `  }),`,
  `  chain: fn =&gt; ${cl('State')}(s =&gt; {`,
  `    ${kw('const')} { value, state } = run(s);`,
  `    ${kw('return')} fn(value).run(state);`,
  `  }),`,
  `});`,
  ``,
  `${cl('State')}.of     = v  =&gt; ${cl('State')}(s  =&gt; ({ value: v,         state: s }));`,
  `${cl('State')}.get    = () =&gt; ${cl('State')}(s  =&gt; ({ value: s,         state: s }));`,
  `${cl('State')}.put    = s  =&gt; ${cl('State')}(_  =&gt; ({ value: undefined, state: s }));`,
  `${cl('State')}.modify = fn =&gt; ${cl('State')}(s  =&gt; ({ value: undefined, state: fn(s) }));`,
  ``,
  cm('// ── Ejemplo: contador funcional ──────────────────────────'),
  `${kw('const')} increment = ${cl('State')}.modify(s =&gt; ({ ...s, count: s.count + ${num('1')} }));`,
  `${kw('const')} addItem   = item =&gt; ${cl('State')}.modify(s =&gt; ({ ...s, items: [...s.items, item] }));`,
  `${kw('const')} getCount  = ${cl('State')}.get().map(s =&gt; s.count);`,
  ``,
  `${kw('const')} program = increment`,
  `  .chain(() =&gt; increment)`,
  `  .chain(() =&gt; addItem(${str('"primer item"')}))`,
  `  .chain(() =&gt; addItem(${str('"segundo item"')}))`,
  `  .chain(() =&gt; increment)`,
  `  .chain(() =&gt; getCount);`,
  ``,
  `${kw('const')} initialState = { count: ${num('0')}, items: [] };`,
  `${kw('const')} { value: finalCount, state: finalState } = program.run(initialState);`,
  ``,
  `console.log(${str('"Count final:"')}, finalCount);`,
  `console.log(${str('"Items:"')}, finalState.items);`,
  `console.log(${str('"Estado completo:"')}, JSON.stringify(finalState, ${kw('null')}, ${num('2')}));`,
].join('\n');

// ─────────────────────────────────────────────────────────────────
// 07 · COMPOSICIÓN
// ─────────────────────────────────────────────────────────────────
const composeCode = [
  cm('// ── Utilidades ───────────────────────────────────────────'),
  `${kw('const')} pipe    = (...fns) =&gt; x =&gt; fns.reduce((v, f) =&gt; f(v), x);`,
  `${kw('const')} curry   = fn =&gt; (...args) =&gt;`,
  `  args.length &gt;= fn.length ? fn(...args) : curry(fn.bind(${kw('null')}, ...args));`,
  ``,
  cm('// ── ADTs ─────────────────────────────────────────────────'),
  `${kw('const')} ${cl('Right')} = v =&gt; ({ map: f =&gt; ${cl('Right')}(f(v)), chain: f =&gt; f(v), fold: (l, r) =&gt; r(v) });`,
  `${kw('const')} ${cl('Left')}  = e =&gt; ({ map: _ =&gt; ${cl('Left')}(e),    chain: _ =&gt; ${cl('Left')}(e), fold: (l, _) =&gt; l(e) });`,
  ``,
  cm('// ── Dominio: procesar un pedido ──────────────────────────'),
  `${kw('const')} validateStock = curry((inventory, order) =&gt;`,
  `  inventory[order.product] &gt;= order.qty`,
  `    ? ${cl('Right')}(order)`,
  `    : ${cl('Left')}(${str('`Sin stock: ${order.product}`')}));`,
  ``,
  `${kw('const')} applyDiscount = curry((rate, order) =&gt;`,
  `  ${cl('Right')}({ ...order, total: order.total * (${num('1')} - rate) }));`,
  ``,
  `${kw('const')} addTax = curry((rate, order) =&gt;`,
  `  ${cl('Right')}({ ...order, total: +(order.total * (${num('1')} + rate)).toFixed(${num('2')}) }));`,
  ``,
  `${kw('const')} formatReceipt = order =&gt;`,
  `  ${str('`Pedido: ${order.product} x${order.qty} → $${order.total}`')};`,
  ``,
  cm('// ── Pipeline ─────────────────────────────────────────────'),
  `${kw('const')} inventory = { laptop: ${num('5')}, mouse: ${num('0')}, desk: ${num('2')} };`,
  ``,
  `${kw('const')} processOrder = order =&gt;`,
  `  ${cl('Right')}(order)`,
  `    .chain(validateStock(inventory))`,
  `    .chain(applyDiscount(${num('0.1')}))`,
  `    .chain(addTax(${num('0.16')}))`,
  `    .map(formatReceipt)`,
  `    .fold(`,
  `      err     =&gt; ${str('`❌ ${err}`')},`,
  `      receipt =&gt; ${str('`✅ ${receipt}`')}`,
  `    );`,
  ``,
  `${kw('const')} orders = [`,
  `  { product: ${str('"laptop"')}, qty: ${num('2')}, total: ${num('2000')} },`,
  `  { product: ${str('"mouse"')},  qty: ${num('1')}, total: ${num('30')}   },`,
  `  { product: ${str('"desk"')},   qty: ${num('1')}, total: ${num('400')}  },`,
  `];`,
  ``,
  `orders.forEach(o =&gt; console.log(processOrder(o)));`,
].join('\n');

// ─────────────────────────────────────────────────────────────────
// EXPORT
// ─────────────────────────────────────────────────────────────────
export const chapters: Chapter[] = [
  {
    id: 'functor',
    num: '01',
    title: 'Functor',
    subtitle: 'Mappeable · Preserva estructura',
    type: 'ADT / Typeclass',
    typeColor: '#c8f542',
    lawTitle: 'Leyes del Functor',
    lawAccent: '#c8f542',
    lawHtml: `
      <p>1. <strong class="text-bright">Identity:</strong>    <code>F.map(x =&gt; x) === F</code></p>
      <p>2. <strong class="text-bright">Composition:</strong> <code>F.map(f).map(g) === F.map(x =&gt; g(f(x)))</code></p>
    `,
    prose: `
      Un <strong class="text-bright">Functor</strong> es cualquier contenedor sobre el que podemos
      aplicar una función con <code>map</code>, sin cambiar la estructura del contenedor.
      El ejemplo más familiar: <code>Array.map</code>.
    `,
    code: functorCode,
    afterHtml: `
      <p class="text-dim leading-loose">
        <code>Array</code>, <code>Promise</code> y <code>Map</code> de JavaScript son Functors
        naturales. La clave: <code>map</code> nunca muta — siempre devuelve un
        <em class="text-bright">nuevo</em> contenedor.
      </p>
    `,
  },
  {
    id: 'monoid',
    num: '02',
    title: 'Monoid',
    subtitle: 'Combinable · Tiene elemento neutro',
    type: 'ADT / Algebra',
    typeColor: '#42f5c8',
    lawTitle: 'Leyes del Monoid',
    lawAccent: '#42f5c8',
    lawHtml: `
      <p>1. <strong class="text-bright">Associativity:</strong>  <code>(a.concat(b)).concat(c) === a.concat(b.concat(c))</code></p>
      <p>2. <strong class="text-bright">Left identity:</strong>  <code>empty.concat(a) === a</code></p>
      <p>3. <strong class="text-bright">Right identity:</strong> <code>a.concat(empty) === a</code></p>
    `,
    prose: `
      Un <strong class="text-bright">Monoid</strong> es un tipo que tiene una operación binaria
      <code>concat</code> y un valor neutro <code>empty</code>. Ejemplos: strings
      (<code>concat + ""</code>), números con suma (<code>+ 0</code>), arrays (<code>concat + []</code>).
    `,
    code: monoidCode,
  },
  {
    id: 'maybe',
    num: '03',
    title: 'Maybe / Option',
    subtitle: 'Null-safety · Computa o ignora',
    type: 'ADT / Container',
    typeColor: '#f5a742',
    prose: `
      <strong class="text-bright">Maybe</strong> modela la posible ausencia de un valor.
      Tiene dos variantes: <code>Just(value)</code> cuando hay valor, y <code>Nothing</code>
      cuando no. Elimina los <code>null checks</code> manuales encadenando operaciones
      que se "cortocircuitan" silenciosamente.
    `,
    code: maybeCode,
    afterHtml: `
      <table class="adt-table">
        <thead><tr><th>Operación</th><th>Just(x)</th><th>Nothing</th></tr></thead>
        <tbody>
          <tr>
            <td><code>map(f)</code></td>
            <td>Aplica <code>f(x)</code>, devuelve <code>Just</code></td>
            <td>Devuelve <code>Nothing</code></td>
          </tr>
          <tr>
            <td><code>chain(f)</code></td>
            <td>Aplica <code>f(x)</code>, sin wrappear</td>
            <td>Devuelve <code>Nothing</code></td>
          </tr>
          <tr>
            <td><code>getOrElse(d)</code></td>
            <td>Devuelve <code>x</code></td>
            <td>Devuelve el default <code>d</code></td>
          </tr>
        </tbody>
      </table>
    `,
  },
  {
    id: 'either',
    num: '04',
    title: 'Either',
    subtitle: 'Right (éxito) · Left (error con info)',
    type: 'ADT / Error Handling',
    typeColor: '#f56042',
    prose: `
      <strong class="text-bright">Either</strong> extiende Maybe: <code>Right(value)</code>
      para el camino feliz, <code>Left(error)</code> para el fallo — pero el Left
      <em class="text-bright">carga información</em>. Ideal para pipelines que pueden fallar
      con mensajes descriptivos.
    `,
    code: eitherCode,
  },
  {
    id: 'monad',
    num: '05',
    title: 'Monad',
    subtitle: 'Functor + chain · Aplana contextos',
    type: 'ADT / Typeclass',
    typeColor: '#c8f542',
    lawTitle: 'Leyes de Monad',
    lawAccent: '#c8f542',
    lawHtml: `
      <p>1. <strong class="text-bright">Left identity:</strong>  <code>M.of(a).chain(f) === f(a)</code></p>
      <p>2. <strong class="text-bright">Right identity:</strong> <code>m.chain(M.of) === m</code></p>
      <p>3. <strong class="text-bright">Associativity:</strong>  <code>m.chain(f).chain(g) === m.chain(x =&gt; f(x).chain(g))</code></p>
    `,
    prose: `
      Una <strong class="text-bright">Monad</strong> es un Functor con <code>chain</code>
      (también llamado <code>flatMap</code> o <code>bind</code>). La diferencia:
      <code>map</code> envuelve el resultado en el mismo contenedor, <code>chain</code>
      espera que la función devuelva un contenedor y lo "aplana" — evitando
      <code>Just(Just(x))</code>.
    `,
    code: monadCode,
  },
  {
    id: 'state',
    num: '06',
    title: 'State Monad',
    subtitle: 'Estado puro · Sin mutación',
    type: 'ADT / Avanzado',
    typeColor: '#a78bfa',
    lawTitle: 'Idea central',
    lawAccent: '#a78bfa',
    lawHtml: `
      <p>
        <code>State(s =&gt; ({ value, state }))</code> — una función que, dado un estado,
        produce un resultado <em class="text-bright">y</em> el estado siguiente.
      </p>
    `,
    prose: `
      El <strong class="text-bright">State Monad</strong> encapsula una función
      <code>state → { value, newState }</code>. Permite manejar estado mutable
      de forma <em class="text-bright">puramente funcional</em>: las funciones no mutan,
      cada una recibe el estado actual y retorna el nuevo.
    `,
    code: stateCode,
  },
  {
    id: 'compose',
    num: '07',
    title: 'Composición',
    subtitle: 'Todo junto · Pipeline real',
    type: 'Patrón',
    typeColor: '#42f5c8',
    prose: `
      La verdadera potencia de FP surge al componer estas piezas. <code>compose</code>
      y <code>pipe</code> son las herramientas de ensamble: cada función toma la salida
      de la anterior, formando pipelines legibles y testeables por partes.
    `,
    code: composeCode,
    afterHtml: `
      <div class="callout mt-8">
        <span class="text-orange mr-2">◈</span>
        <strong class="text-bright">Takeaway:</strong> cada paso del pipeline es una función pura,
        testeable de forma aislada. El flujo de datos es explícito, los errores están representados
        como datos (<code>Left</code>), y no hay excepciones volando.
      </div>

      <h3 class="font-serif text-2xl text-bright mt-12 mb-6">Resumen de ADTs</h3>
      <table class="adt-table">
        <thead>
          <tr><th>ADT</th><th>Qué modela</th><th>Operación clave</th><th>Caso de uso</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="badge badge-green">Functor</span></td>
            <td>Contenedor mappeable</td>
            <td><code>map</code></td>
            <td>Transformar valores en contexto</td>
          </tr>
          <tr>
            <td><span class="badge badge-teal">Monoid</span></td>
            <td>Tipo combinable con neutro</td>
            <td><code>concat + empty</code></td>
            <td>Reducir / acumular</td>
          </tr>
          <tr>
            <td><span class="badge badge-orange">Maybe</span></td>
            <td>Valor opcional</td>
            <td><code>chain + getOrElse</code></td>
            <td>Null-safety sin checks</td>
          </tr>
          <tr>
            <td><span class="badge badge-error">Either</span></td>
            <td>Éxito o error con info</td>
            <td><code>fold</code></td>
            <td>Validaciones y pipelines</td>
          </tr>
          <tr>
            <td><span class="badge badge-green">Monad</span></td>
            <td>Functor encadenable</td>
            <td><code>chain (flatMap)</code></td>
            <td>Secuenciar efectos</td>
          </tr>
          <tr>
            <td><span class="badge badge-purple">State</span></td>
            <td>Función s → (v, s)</td>
            <td><code>run + modify</code></td>
            <td>Estado sin mutación</td>
          </tr>
        </tbody>
      </table>
    `,
  },
];
