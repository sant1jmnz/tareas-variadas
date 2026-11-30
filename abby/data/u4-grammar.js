(function (root) {
'use strict';
const { mc, gap, kwt, fix, tr, match, topic } = typeof module !== 'undefined' && module.exports ? require('./build.js') : root.Build;

const sosuch = topic(4, 'u4-sosuch', 'grammar', 'So y such', {
  lesson: `
<p>Las dos intensifican: equivalen a "tan", "tanto" o "un... tan". Lo que decide cuál va es <b>la palabra que sigue</b>.</p>
<div class="formula">so + adjetivo o adverbio<br>so + much / many / little / few (+ sustantivo)<br>such + a/an + (adjetivo) + sustantivo contable singular<br>such + (adjetivo) + plural o incontable</div>
<table><tr><th>Sigue...</th><th>Va</th><th>Ejemplo</th><th>Traducción</th></tr>
<tr><td>solo un adjetivo</td><td>so</td><td lang="en">The soup was so hot.</td><td>La sopa estaba tan caliente.</td></tr>
<tr><td>un adverbio</td><td>so</td><td lang="en">He eats so quickly.</td><td>Come tan rápido.</td></tr>
<tr><td>a/an + sustantivo</td><td>such</td><td lang="en">It was such a long queue.</td><td>Era una cola tan larga.</td></tr>
<tr><td>plural</td><td>such</td><td lang="en">They serve such small portions.</td><td>Sirven porciones tan chicas.</td></tr>
<tr><td>incontable</td><td>such</td><td lang="en">It was such good advice.</td><td>Era un consejo tan bueno.</td></tr>
<tr><td>much/many/few/little</td><td>so</td><td lang="en">There were so many people.</td><td>Había tanta gente.</td></tr></table>
<h3>Con consecuencia: "tan... que"</h3>
<p lang="en">The café was <b>so</b> noisy <b>(that)</b> we couldn't talk. / It was <b>such</b> a noisy café <b>(that)</b> we couldn't talk.</p>
<p>Las dos dicen lo mismo: "Había tanto ruido en el café que no podíamos hablar". <i>That</i> se puede sacar.</p>
<h3>So o very</h3>
<p><i>Very</i> no arma consecuencia: <span class="no" lang="en">It was very cold that we left</span> está mal. Con <i>that</i> va <i>so</i> o <i>such</i>.</p>
<div class="warn"><b>Error más común:</b> <span class="no" lang="en">so nice day</span> y <span class="no" lang="en">a such nice day</span>. Lo correcto: <span lang="en">such a nice day</span>. El artículo va <b>después</b> de <i>such</i>.</div>
<div class="warn"><b>Excepción:</b> <i>a lot of</i> va con <i>such</i> (<span lang="en">such a lot of food</span>), pero <i>much/many</i> va con <i>so</i> (<span lang="en">so much food</span>).</div>
<div class="tip"><b>Truco:</b> tapá el adjetivo. Si queda un sustantivo, va <i>such</i>. Si no queda nada, va <i>so</i>.</div>`,
  concepts: {
    adj: { name: 'So + adjetivo o adverbio', alt: 'Mirá la última palabra del bloque. <span lang="en">so <b>tired</b></span>: "tired" describe y no nombra nada, va <i>so</i>. <span lang="en">such a tired <b>waiter</b></span>: "waiter" nombra a alguien, va <i>such</i>.' },
    noun: { name: 'Such + (a/an) + sustantivo', alt: 'Armalo en dos pasos. 1: escribí la frase sin intensificar: <span lang="en">a lovely meal</span>. 2: poné <i>such</i> adelante de todo: <span lang="en"><b>such</b> a lovely meal</span>. Si no había <i>a/an</i> en el paso 1 (<span lang="en">lovely food</span>), tampoco lo agregues.' },
    quant: { name: 'So much / many / little / few', alt: 'Much, many, little y few son cantidades: siempre <i>so</i>, aunque atrás haya un sustantivo. Contable → <span lang="en">so many plates / so few seats</span>. Incontable → <span lang="en">so much sugar / so little time</span>. Solo <i>a lot of</i> pide <i>such</i>.' },
    result: { name: 'So/such... that (consecuencia)', alt: 'Pensalo como causa y efecto. Causa con <i>so/such</i> + efecto con <i>that</i>. Para pasar de una a otra, mové el sustantivo: <span lang="en">The cake was so good that...</span> → <span lang="en">It was such a good cake that...</span>' }
  },
  prod: { task: 'Contá en inglés, en 4 o 5 frases, una comida que salió muy mal o muy bien. Usá so + adjetivo, such a, so much o so many, y una consecuencia con that.',
    model: "Last summer my cousin cooked for the whole family. It was such a hot day that nobody wanted soup, but she made it anyway. She used so much salt that we had to drink three jugs of water. Still, she had worked so hard that we finished every bowl.",
    check: ['Hay un so + adjetivo o adverbio', 'Hay un such a/an + sustantivo', 'Hay un so much o so many con el sustantivo correcto', 'Hay una consecuencia con that', 'Los verbos están en el mismo tiempo'] },
  q: [
    mc('p01', 1, 'adj', 'This curry is ___ spicy.', ['so', ['such', 'Such necesita un sustantivo después. "Spicy" es adjetivo solo.'], ['such a', 'Such a pide un sustantivo singular, y acá no hay.']], 'Adjetivo solo: so. "Este curry está tan picante."'),
    mc('p02', 1, 'noun', "It's ___ lovely restaurant.", ['such a', ['so', 'So + adjetivo no puede ir antes de un sustantivo así. Hay sustantivo: restaurant.'], ['such', 'Restaurant es contable singular: falta el artículo a.']], 'Contable singular: such + a + adjetivo + sustantivo.'),
    mc('p03', 1, 'quant', 'There were ___ people in the queue.', ['so many', ['so much', 'People es plural contable: many, no much.'], ['such many', 'Con many siempre va so.']], 'People es plural: so many. "Había tanta gente en la cola."'),
    gap('p04', 2, 'noun', 'They gave us ___ good advice about where to eat. (so / such / such a)', 'such', 'Advice es incontable: such sin artículo.', { 'such a': 'Advice es incontable en inglés: no lleva a.', so: 'Hay un sustantivo (advice), así que va such.' }),
    gap('p05', 2, 'adj', 'The waiter spoke ___ quickly that I missed half the menu.', 'so', 'Quickly es adverbio: so.', { such: 'Such pide un sustantivo. Quickly es adverbio.', very: 'Con that de consecuencia no va very, va so.', too: 'Too no se combina con that. Con that va so.' }),
    gap('p06', 2, 'quant', 'We had ___ little time that we ate standing up.', 'so', 'Little es cantidad: so little time.', { such: 'Con much, many, little y few (cantidad) va so.', very: 'Con that de consecuencia va so.', too: 'Con that de consecuencia va so.' }),
    fix('p07', 3, 'noun', "I've never had a such good breakfast.", ["I've never had such a good breakfast", 'such a good breakfast'], 'El artículo va después de such: such a good breakfast.'),
    kwt('p08', 3, 'result', 'The kitchen was so hot that we opened every window.', 'It ___ that we opened every window.', 'SUCH', 'was such a hot kitchen', 'So + adjetivo pasa a such a + adjetivo + sustantivo.', { 'was such hot kitchen': 'Kitchen es contable singular: falta a.', 'was a such hot kitchen': 'El artículo va después de such.' }),
    mc('p09', 3, 'result', 'It was ___ expensive that we only ordered water.', ['so', ['very', 'Very no se combina con that para dar una consecuencia.'], ['such', 'Expensive es adjetivo sin sustantivo: va so.'], ['too', 'Too usa to + infinitivo: too expensive to order.']], 'Consecuencia con that y adjetivo solo: so.'),
    match('p10', 4, 'result', 'Uní cada comienzo con su final.', [['She was so', 'hungry that she ate two pizzas.'], ['She had such', 'bad luck that the kitchen had just closed.'], ['She ate so', 'much cake that she felt ill.'], ['It was such a', 'small table that we ate in turns.']], 'So + adjetivo o cantidad; such + incontable (luck); such a + contable singular (table).'),
    mc('p11', 4, 'noun', 'We had ___ terrible weather that the picnic was cancelled.', ['such', ['such a', 'Weather es incontable: nunca lleva a. Es una trampa clásica.'], ['so', 'Terrible describe a weather, que es sustantivo: such.'], ['so much', 'So much mide cantidad. Acá intensificamos terrible.']], 'Weather es incontable: such terrible weather.'),
    mc('p12', 4, 'quant', 'She put ___ lot of chilli in it that nobody could eat it.', ['such a', ['so a', 'So nunca va antes de a lot.'], ['so', 'A lot of es la excepción: pide such.'], ['such', 'Falta el artículo: a lot.']], 'Excepción: such a lot of. Con much sería so much.'),
    kwt('p13', 5, 'result', "The portions were so small that I was still hungry.", 'They served ___ that I was still hungry.', 'SUCH', 'such small portions', 'Plural: such sin artículo.', { 'such a small portions': 'Portions es plural: no lleva a.' }),
    gap('p14', 5, 'quant', 'Completá el mensaje: "Sorry we left early! There were ___ few free tables that we would have waited an hour."', 'so', 'Few es cantidad: so few tables. "Había tan pocas mesas libres."', { such: 'Aunque tables es sustantivo, manda few: va so.', very: 'Con that de consecuencia va so.' }),
    tr('p15', 5, 'result', 'Traducí: "Fue una comida tan cara que no pedimos postre." (usá meal y order)', ["It was such an expensive meal that we didn't order dessert", "It was such an expensive meal that we didn't order a dessert", "It was such an expensive meal that we didn't order any dessert", "It was such an expensive meal we didn't order dessert", "It was such an expensive meal we didn't order any dessert", "The meal was so expensive that we didn't order dessert", "The meal was so expensive that we didn't order any dessert", "The meal was so expensive we didn't order dessert"], 'Meal es contable y expensive empieza con vocal: such an expensive meal.'),

    mc('a01', 2, 'adj', 'Your lasagne always smells ___ good!', ['so', ['such', 'Good es adjetivo solo, sin sustantivo.'], ['such a', 'No hay sustantivo singular después.'], ['so much', 'So much no va antes de un adjetivo simple.']], 'Smell + adjetivo: so good.'),
    gap('a02', 2, 'noun', 'He is ___ experienced chef that other cooks ask him for help. (2 palabras)', 'such an', 'Contable singular y experienced empieza con vocal: such an.', { 'such a': 'Experienced empieza con sonido vocal: an.' }),
    mc('a03', 3, 'quant', 'I had never seen ___ sugar in one drink.', ['so much', ['so many', 'Sugar es incontable acá: much.'], ['such much', 'Con much va so.'], ['such a', 'Sugar es incontable: no lleva a.']], 'Incontable: so much sugar.'),
    kwt('a04', 4, 'result', 'It was such a dark dining room that we used our phones to read the menu.', 'The dining room ___ we used our phones to read the menu.', 'SO', ['was so dark that', 'was so dark'], 'Sin sustantivo después: so dark (that).'),
    fix('a05', 4, 'noun', 'The company gave us so useful information about allergies.', ['The company gave us such useful information about allergies', 'such useful information'], 'Information es incontable y es sustantivo: such useful information.'),

    mc('b01', 2, 'noun', 'You make ___ delicious sandwiches!', ['such', ['so', 'Hay sustantivo plural: such.'], ['such a', 'Sandwiches es plural: no lleva a.'], ['so many a', 'Esa combinación no existe.']], 'Plural: such delicious sandwiches.'),
    gap('b02', 2, 'adj', 'Why are you eating ___ slowly today? (so / such)', 'so', 'Slowly es adverbio: so.', { such: 'Such pide sustantivo. Slowly es adverbio.' }),
    gap('b03', 3, 'quant', 'There was ___ furniture in the dining room that we could hardly move. (2 palabras)', 'so much', 'Furniture es incontable: so much furniture.', { 'so many': 'Furniture es incontable: much.', 'such a': 'Furniture es incontable: no lleva a.' }),
    kwt('b04', 4, 'result', 'The fish tasted so strange that I left it.', 'The fish had ___ that I left it.', 'TASTE', 'such a strange taste', 'Con sustantivo contable (taste): such a strange taste.', { 'so strange taste': 'Con sustantivo va such a.', 'such strange taste': 'Taste acá es contable: falta a.' }),
    mc('b05', 4, 'noun', 'Nobody expected ___ from a school canteen.', ['such good food', ['such a good food', 'Food es incontable acá: sin a.'], ['so good food', 'Hay sustantivo: such.'], ['a such good food', 'Such nunca va después del artículo, y food no lo lleva.']], 'Food incontable: such good food.'),

    kwt('m1a', 4, 'result', 'The bread was so hard that nobody could cut it.', 'It ___ nobody could cut it.', 'SUCH', ['was such hard bread that', 'was such hard bread'], 'Bread es incontable: such hard bread.'),
    mc('m1b', 3, 'quant', 'We have ___ few customers on Mondays that we close early.', ['so', ['such', 'Few es cantidad: so.'], ['such a', 'A few cambia el sentido y few pide so.'], ['too', 'Too no arma consecuencia con that.']], 'Cantidad: so few.'),
    fix('m2a', 4, 'noun', 'It was so boring party that we went home at nine.', ['It was such a boring party that we went home at nine', 'such a boring party'], 'Party es contable singular: such a boring party.'),
    gap('m2b', 3, 'adj', 'The instructions were written ___ badly that we burned the first batch.', 'so', 'Badly es adverbio: so.'),
    mc('m3a', 4, 'noun', 'It took ___ long time to get a table that we ate at home.', ['such a', ['so', 'Hay un sustantivo contable: time en "a long time". So long iría sin time.'], ['such', 'Falta a: a long time.'], ['so much', 'Long time no se mide con so much.']], 'Such a long time.'),
    kwt('m3b', 4, 'result', 'There was such a lot of food that we took some home.', 'There was ___ we took some home.', 'MUCH', ['so much food that', 'so much food'], 'Such a lot of = so much con incontable.')
  ]
});

const tooenough = topic(4, 'u4-tooenough', 'grammar', 'Too y enough', {
  lesson: `
<p><b>Too</b> es "demasiado": sobra y es un problema. <b>Enough</b> es "suficiente": alcanza. La clave está en <b>dónde va cada una</b>.</p>
<div class="formula">too + adjetivo o adverbio<br>too much + incontable / too many + plural<br>adjetivo o adverbio + enough<br>enough + sustantivo</div>
<table><tr><th>Estructura</th><th>Ejemplo</th><th>Traducción</th></tr>
<tr><td>too + adj</td><td lang="en">The tea is too hot.</td><td>El té está demasiado caliente.</td></tr>
<tr><td>too much</td><td lang="en">There's too much salt.</td><td>Hay demasiada sal.</td></tr>
<tr><td>too many</td><td lang="en">You ate too many chips.</td><td>Comiste demasiadas papas.</td></tr>
<tr><td>adj + enough</td><td lang="en">Is it warm enough?</td><td>¿Está lo bastante caliente?</td></tr>
<tr><td>enough + sust</td><td lang="en">We haven't got enough eggs.</td><td>No tenemos huevos suficientes.</td></tr></table>
<h3>Con for y to</h3>
<div class="formula">too / enough + (for + persona) + to + verbo</div>
<p lang="en">The soup was <b>too hot for me to eat</b>.</p><p>La sopa estaba demasiado caliente para que yo la tomara.</p>
<p lang="en">She isn't <b>old enough to drive</b>.</p><p>No tiene edad suficiente para manejar.</p>
<h3>Too o very</h3>
<p><i>Very</i> solo intensifica. <i>Too</i> dice que hay un problema. <span lang="en">The coffee is very hot</span> (quema, pero lo puedo tomar). <span lang="en">The coffee is too hot</span> (no lo puedo tomar).</p>
<div class="warn"><b>Error más común:</b> <span class="no" lang="en">enough old</span> → <span lang="en">old enough</span>. Y <span class="no" lang="en">too much expensive</span> → <span lang="en">too expensive</span>.</div>
<div class="warn"><b>Error de B2:</b> repetir el objeto. <span class="no" lang="en">The soup was too hot to drink it</span> → <span lang="en">too hot to drink</span>.</div>
<div class="warn"><b>Excepciones:</b> si hay <i>the/my/this</i>, va <i>of</i>: <span lang="en">enough of the cake, too much of my time</span>. <i>Too much</i> puede ir solo después del verbo: <span lang="en">He talks too much</span>. Y sí existe <i>much too</i> + adjetivo (muchísimo más de lo debido): <span lang="en">much too salty</span>.</div>
<div class="tip"><b>Truco:</b> <i>enough</i> va <b>antes</b> de cosas (enough money) y <b>después</b> de cómo son (rich enough).</div>`,
  concepts: {
    too: { name: 'Too, too much y too many', alt: 'Preguntate qué sigue. ¿Describe? → <i>too</i> solo: <span lang="en">too sweet</span>. ¿Se cuenta? → <i>too many</i>: <span lang="en">too many olives</span>. ¿No se cuenta? → <i>too much</i>: <span lang="en">too much oil</span>.' },
    pos: { name: 'Dónde va enough', alt: 'Enough se para al lado del sustantivo por adelante y del adjetivo por atrás: <span lang="en"><b>enough</b> time</span>, pero <span lang="en">fast <b>enough</b></span>. Si aparecen los dos, mirá a cuál modifica: <span lang="en">a big enough kitchen</span> (la cocina es lo bastante grande) / <span lang="en">enough big kitchens</span> (hay cocinas grandes en cantidad suficiente).' },
    inf: { name: 'Too/enough + for + to', alt: 'Armalo por piezas: cualidad → persona → acción. <span lang="en">too heavy | for her | to carry</span>. No uses <i>that</i>, y no repitas el objeto al final: ya lo dijiste en el sujeto.' },
    very: { name: 'Too, very y so', alt: 'Agregá mentalmente "y por eso no se puede". Si encaja, es <i>too</i>. Si solo es "muy", es <i>very</i>. Si atrás viene <i>that</i>, es <i>so</i>.' }
  },
  prod: { task: 'Escribí 4 o 5 frases quejándote de un restaurante. Usá too + adjetivo, too much o too many, adjetivo + enough, enough + sustantivo y too/enough + to.',
    model: "I was disappointed with my visit last Saturday. The room was too dark for us to read the menu, and there were too many tables in a small space. My steak wasn't hot enough, and they didn't bring enough bread for four people. Frankly, the meal wasn't good enough to recommend.",
    check: ['Hay un too + adjetivo', 'Hay un too much o too many bien elegido', 'Enough va después del adjetivo', 'Enough va antes del sustantivo', 'En la frase con to no se repite el objeto'] },
  q: [
    mc('p01', 1, 'too', 'This coffee is ___ sweet for me.', ['too', ['too much', 'Too much va con sustantivos incontables. Sweet es adjetivo.'], ['too many', 'Too many va con plurales.']], 'Adjetivo: too solo.'),
    mc('p02', 1, 'pos', 'Is the water ___ to make tea?', ['hot enough', ['enough hot', 'Enough va después del adjetivo.'], ['enough of hot', 'Esa combinación no existe.']], 'Adjetivo + enough.'),
    mc('p03', 1, 'too', "Don't put ___ salt in the sauce.", ['too much', ['too many', 'Salt es incontable: much.'], ['too', 'Too solo va con adjetivos o adverbios.']], 'Incontable: too much.'),
    gap('p04', 2, 'too', 'There are too ___ onions in this salad.', 'many', 'Onions es plural: too many.', { much: 'Onions se cuenta: many.' }),
    gap('p05', 2, 'inf', "I'm not hungry enough ___ eat a whole pizza.", 'to', 'Enough + to + verbo.', { for: 'For va antes de una persona o cosa. Antes del verbo va to.', that: 'Enough no lleva that, lleva to.' }),
    mc('p06', 2, 'pos', "We haven't got ___ for everyone.", ['enough plates', ['plates enough', 'Con sustantivo, enough va antes.'], ['enough of plates', 'Of solo va si hay the, my, these...']], 'Enough + sustantivo.'),
    fix('p07', 3, 'inf', 'The soup was too hot to drink it.', ['The soup was too hot to drink', 'too hot to drink'], 'El objeto (the soup) ya está: no se repite con it.'),
    kwt('p08', 3, 'inf', "The box was so heavy that I couldn't lift it.", 'The box was ___ lift.', 'TOO', 'too heavy for me to', 'Too + adjetivo + for + persona + to. Sin it.', { 'too heavy to': 'Falta quién no puede: for me.' }),
    mc('p09', 3, 'very', "The steak is ___ expensive, but I'm happy to pay for it.", ['very', ['too', 'Too significa que no se puede o no conviene. Acá lo paga contenta.'], ['too much', 'Too much no va antes de un adjetivo.'], ['enough', 'Enough iría después del adjetivo.']], 'Solo intensifica y no hay problema: very.'),
    match('p10', 4, 'pos', 'Uní cada comienzo con su final.', [["We haven't got enough", 'money for dessert.'], ["The oven isn't hot", 'enough to bake bread.'], ['You added too much', 'pepper to the stew.'], ['You peeled too many', 'potatoes for two people.']], 'Enough + sustantivo; adjetivo + enough; too much + incontable; too many + plural.'),
    mc('p11', 4, 'pos', "We need ___ to seat twelve people.", ['a big enough table', ['an enough big table', 'Enough va después de big.'], ['a table enough big', 'Enough va después de big, no antes.'], ['enough a big table', 'Enough no va antes de a.']], 'A + adjetivo + enough + sustantivo.'),
    gap('p12', 4, 'pos', "Have you eaten enough ___ the vegetables I made?", 'of', 'Con the va of: enough of the vegetables.', { from: 'Con enough va of.' }),
    kwt('p13', 5, 'inf', "The kitchen is too small for us to cook in together.", "The kitchen isn't ___ cook in together.", 'ENOUGH', ['big enough for us to', 'large enough for us to'], 'Too small = not big enough. Se mantiene for us to.', { 'enough big for us to': 'Enough va después del adjetivo.', 'small enough for us to': 'Al negar hay que usar el opuesto: big enough.' }),
    mc('p14', 5, 'very', "Leé: \"We queued for two hours and gave up. The place was ___ crowded.\" ¿Qué opción expresa que por eso no pudieron comer ahí?", ['far too', ['very much', 'Very much no va antes de este adjetivo.'], ['too much', 'Too much no va antes de un adjetivo.'], ['enough', 'Enough iría después y significaría que alcanzaba.']], 'Far too = excesivamente, y eso causa el problema.'),
    tr('p15', 5, 'inf', 'Traducí: "Esta sopa está demasiado salada para que la tome mi hermana." (usá eat)', ['This soup is too salty for my sister to eat'], 'Too + adjetivo + for + persona + to, sin it al final.'),

    mc('a01', 2, 'too', 'You drink ___ fizzy drinks.', ['too many', ['too much', 'Drinks es plural: many.'], ['too', 'Too solo no va antes de adjetivo + sustantivo plural.'], ['enough many', 'Esa combinación no existe.']], 'Plural: too many.'),
    gap('a02', 2, 'pos', "He didn't cook the rice for long ___, so it was hard.", 'enough', 'Long + enough.', { time: 'Long time necesitaría a. Acá falta la idea de suficiente.' }),
    kwt('a03', 4, 'inf', "Leo is too young to work in a bar.", "Leo isn't ___ in a bar.", 'OLD', 'old enough to work', 'Too young = not old enough.', { 'enough old to work': 'Enough va después del adjetivo.' }),
    fix('a04', 3, 'too', 'This dessert is too much sweet.', ['This dessert is too sweet', 'This dessert is much too sweet', 'too sweet', 'much too sweet'], 'Con adjetivo va too. También existe much too sweet.'),
    mc('a05', 4, 'very', 'It was ___ late to book a table, so we cooked at home.', ['too', ['so', 'So pediría that. Acá hay to + verbo con un problema.'], ['very', 'Very no arma la idea de "para poder + verbo".'], ['enough', 'Enough iría después: late enough.']], 'Too + adjetivo + to.'),

    gap('b01', 2, 'too', "I can't finish this: there's too ___ rice.", 'much', 'Rice es incontable: too much.', { many: 'Rice es incontable en inglés.' }),
    mc('b02', 2, 'pos', 'Did you leave ___ to eat before class?', ['enough time', ['time enough of', 'Ese orden con of no existe.'], ['enough of time', 'Of solo va con the, my, this...'], ['enough times', 'Times significa veces.']], 'Enough + sustantivo.'),
    kwt('b03', 4, 'inf', 'The sauce was so thick that she had to add water. It was impossible to pour.', 'The sauce was ___ pour.', 'TOO', ['too thick to', 'too thick for her to'], 'Too + adjetivo + (for her) to, sin objeto al final.'),
    fix('b04', 3, 'pos', "The knife isn't enough sharp to cut meat.", ["The knife isn't sharp enough to cut meat", 'sharp enough', "isn't sharp enough"], 'Enough va después de sharp.'),
    mc('b05', 4, 'inf', 'The instructions were clear enough ___.', ['for everyone to follow', ['for everyone follow', 'Después de for + persona va to + verbo.'], ['for everyone to follow them', 'Se repite el objeto: instructions ya está en el sujeto.'], ['to everyone follow', 'El orden es for + persona + to + verbo.']], 'Enough + for + persona + to, sin repetir objeto.'),

    kwt('m1a', 4, 'inf', "The plates were so hot that the children couldn't hold them.", 'The plates were too ___ hold.', 'FOR', 'hot for the children to', 'Too + adjetivo + for + persona + to.'),
    mc('m1b', 3, 'too', 'The chef spent ___ time decorating it, and it went cold.', ['too much', ['too many', 'Time es incontable acá.'], ['too', 'Hay un sustantivo: falta much.'], ['enough', 'Enough diría que el tiempo alcanzó; acá fue un exceso.']], 'Incontable: too much time.'),
    gap('m2a', 4, 'too', 'I think you spend too much ___ your money on takeaways.', 'of', 'Con your va of.'),
    fix('m2b', 4, 'inf', 'These mussels are too old for us to eat them.', ['These mussels are too old for us to eat', 'too old for us to eat'], 'No se repite el objeto: se saca them.'),
    mc('m3a', 4, 'pos', "We didn't get there ___ to get a seat by the window.", ['early enough', ['enough early', 'Enough va después del adverbio.'], ['too early', 'Cambia el sentido: no llegamos demasiado temprano.'], ['so early', 'So no se combina con to + verbo de esta forma.']], 'Adverbio + enough + to.'),
    kwt('m3b', 4, 'inf', 'The pan is too small to cook all these eggs in.', "The pan isn't ___ all these eggs in.", 'BIG', 'big enough to cook', 'Too small = not big enough + to.')
  ]
});

const list = [sosuch, tooenough];
if (typeof module !== 'undefined' && module.exports) module.exports = list; else root.TOPICS.push(...list);
})(typeof window !== 'undefined' ? window : globalThis);
