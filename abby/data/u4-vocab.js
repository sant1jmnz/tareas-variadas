(function (root) {
'use strict';
const { mc, gap, wf, kwt, fix, tr, match, W, topic } = typeof module !== 'undefined' && module.exports ? require('./build.js') : root.Build;

const fooddish = topic(4, 'u4-fooddish', 'vocab', 'Food, dish y meal', {
  lesson: `
<p>En español "comida" sirve para todo. En inglés se parte en tres.</p>
<div class="formula">food = lo que se come, en general<br>dish = un plato preparado de cierta manera<br>meal = el momento de comer, o todo lo que comés en él</div>
<table><tr><th>Palabra</th><th>Ejemplo</th><th>Traducción</th></tr>
<tr><td>food</td><td lang="en">We need to buy food for the week.</td><td>Hay que comprar comida para la semana.</td></tr>
<tr><td>dish</td><td lang="en">Paella is a Spanish dish.</td><td>La paella es un plato español.</td></tr>
<tr><td>meal</td><td lang="en">Breakfast is my favourite meal.</td><td>El desayuno es mi comida favorita.</td></tr></table>
<h3>Singular, plural e incontable</h3>
<p><i>Dish</i> y <i>meal</i> se cuentan: <span lang="en">two dishes, three meals a day</span>. <i>Food</i> casi siempre es incontable: <span lang="en">some food, a lot of food</span>.</p>
<div class="warn"><b>Error más común:</b> <span class="no" lang="en">We had a delicious food last night.</span> Lo correcto: <span lang="en">We had a delicious meal last night.</span></div>
<div class="warn"><b>Excepción:</b> <i>foods</i> existe cuando hablás de <b>tipos</b> de alimento: <span lang="en">fatty foods, frozen foods</span>.</div>
<div class="warn"><b>Ojo con dish y plate:</b> <i>plate</i> es el plato chato de la vajilla. <i>Dish</i> es la preparación, o una fuente. <span lang="en">Do the dishes</span> es "lavar los platos".</div>
<div class="tip"><b>Truco:</b> ¿lo comprás en el súper? <i>Food</i>. ¿Tiene receta? <i>Dish</i>. ¿Tiene horario? <i>Meal</i>.</div>`,
  concepts: {
    food: { name: 'Food: lo que se come en general', alt: 'Cambiá la palabra por "alimento(s)". Si tiene sentido, es <i>food</i>. Va sin <i>a</i>: <span lang="en">healthy food, pet food, fast food</span>.' },
    dish: { name: 'Dish: una preparación', alt: 'Preguntate: ¿puede haber una receta para esto? Entonces es <i>dish</i>: <span lang="en">a vegetarian dish, the main dish, a typical dish</span>.' },
    meal: { name: 'Meal: la ocasión de comer', alt: 'Preguntate: ¿puede ser un desayuno, un almuerzo o una cena? Entonces es <i>meal</i>: <span lang="en">a three-course meal, go out for a meal, skip a meal</span>.' },
    set: { name: 'Palabras de la mesa y la cocina', alt: 'Ordenalas como pasan. <span lang="en">Recipe</span> (la leés), <span lang="en">ingredients</span> (los comprás), <span lang="en">starter, main course, dessert</span> (los comés en ese orden), <span lang="en">bill</span> (la pagás).' },
    form: { name: 'Familias de palabras', alt: 'Mirá qué lugar ocupa el hueco. ¿Es la persona, la cosa o la cualidad? <span lang="en">cook</span> es la persona y <span lang="en">cooker</span> es la cocina (el artefacto).' }
  },
  prod: { task: 'Recomendá en 4 o 5 frases un plato típico. Usá food, dish y meal, y además recipe o ingredients.',
    model: "If you like simple food, you should try humita. It is a traditional dish from the north of Argentina, and the main ingredient is sweetcorn. My neighbour's recipe is quite easy to follow. We usually have it as a starter, but a large portion can be a complete meal.",
    check: ['Food va sin a', 'Dish nombra una preparación', 'Meal nombra la ocasión o la comida completa', 'Recipe e ingredients no están confundidos'] },
  words: [
    W('food', '/fuːd/', 'sustantivo incontable', 'comida, alimento', 'There was plenty of food at the party.', 'Había un montón de comida en la fiesta.', 'fast food, pet food, food shopping', 'Cercana: meal, dish', 'Foods (plural) solo para tipos de alimentos. No digas a food para una comida del día.'),
    W('dish', '/dɪʃ/', 'sustantivo contable', 'plato (preparación); fuente', 'The fish dish was the best thing on the menu.', 'El plato de pescado era lo mejor de la carta.', 'a side dish, a vegetarian dish, do the dishes', 'Cercana: course, plate', 'Plate es la vajilla. Dish es la preparación o una fuente.'),
    W('meal', '/miːl/', 'sustantivo contable', 'comida (ocasión)', 'We had a meal together on Sunday.', 'Comimos juntos el domingo.', 'have a meal, skip a meal, a three-course meal', 'Cercana: snack (algo liviano entre comidas)', 'Con breakfast, lunch y dinner no suele ir artículo: have lunch.'),
    W('course', '/kɔːs/', 'sustantivo contable', 'plato (cada parte de una comida)', 'What are you having for your first course?', '¿Qué vas a pedir de primer plato?', 'main course, first course, a three-course meal', 'Cercana: dish', 'Course marca el orden. Dish, la preparación.'),
    W('starter', '/ˈstɑːtə/', 'sustantivo contable', 'entrada', 'I ordered soup as a starter.', 'Pedí sopa de entrada.', 'as a starter, for a starter', 'EE. UU.: appetizer', 'Británico. Entrée en EE. UU. es el plato principal.'),
    W('main course', '/ˌmeɪn ˈkɔːs/', 'sustantivo contable', 'plato principal', 'The main course came with rice.', 'El plato principal venía con arroz.', 'for the main course', 'EE. UU.: entrée', 'En el restaurante se abrevia main (informal).'),
    W('dessert', '/dɪˈzɜːt/', 'sustantivo', 'postre', 'We shared a dessert.', 'Compartimos un postre.', 'for dessert, have dessert', 'Británico: pudding', 'No confundir con desert /ˈdezət/ (desierto).'),
    W('side dish', '/ˈsaɪd dɪʃ/', 'sustantivo contable', 'guarnición', 'We ordered roast potatoes as a side dish.', 'Pedimos papas al horno de guarnición.', 'order a side dish', 'Cercana: side (informal)', 'No es salad: puede ser cualquier acompañamiento.'),
    W('portion', '/ˈpɔːʃn/', 'sustantivo contable', 'porción', 'The portions here are huge.', 'Acá las porciones son enormes.', 'a large portion, a portion of chips', 'Cercana: serving, helping', 'Helping es cuánto te servís: a second helping.'),
    W('recipe', '/ˈresəpi/', 'sustantivo contable', 'receta de cocina', 'Can you give me the recipe for this cake?', '¿Me das la receta de esta torta?', 'follow a recipe, a recipe for', 'Ninguna exacta', 'La receta médica es prescription. La e final se pronuncia.'),
    W('ingredient', '/ɪnˈɡriːdiənt/', 'sustantivo contable', 'ingrediente', 'Mix all the dry ingredients.', 'Mezclá todos los ingredientes secos.', 'main ingredient, fresh ingredients', 'Ninguna exacta', 'La "di" suena como "di": in-GRII-di-ent.'),
    W('cuisine', '/kwɪˈziːn/', 'sustantivo', 'cocina (estilo de un lugar)', 'They serve Peruvian cuisine.', 'Sirven cocina peruana.', 'local cuisine, traditional cuisine', 'Cercana: cooking', 'Algo formal. El cuarto es kitchen.'),
    W('cook', '/kʊk/', 'verbo y sustantivo', 'cocinar; cocinero/a', 'My uncle is an excellent cook.', 'Mi tío es un excelente cocinero.', 'a good cook, cook dinner', 'Cercana: chef (profesional)', 'Cooker no es una persona: es el artefacto.'),
    W('cooker', '/ˈkʊkə/', 'sustantivo contable', 'cocina (artefacto)', 'We bought an electric cooker.', 'Compramos una cocina eléctrica.', 'a gas cooker, an electric cooker', 'EE. UU.: stove', 'Británico.'),
    W('takeaway', '/ˈteɪkəweɪ/', 'sustantivo contable', 'comida para llevar', "Let's get a takeaway tonight.", 'Pidamos algo para llevar esta noche.', 'get a takeaway, a Chinese takeaway', 'EE. UU.: takeout', 'Británico. También nombra el local.'),
    W('snack', '/snæk/', 'sustantivo y verbo', 'algo para picar', 'I had a snack before the film.', 'Comí algo antes de la película.', 'have a snack, a light snack', 'Opuesta en tamaño: full meal', 'No es una comida completa.'),
    W('leftovers', '/ˈleftəʊvəz/', 'sustantivo plural', 'sobras', 'We ate the leftovers the next day.', 'Comimos las sobras al otro día.', 'eat the leftovers, heat up leftovers', 'Relacionada: left over (sobrante)', 'Siempre plural como sustantivo.'),
    W('bill', '/bɪl/', 'sustantivo contable', 'cuenta', 'Could we have the bill, please?', '¿Nos trae la cuenta, por favor?', 'ask for the bill, split the bill', 'EE. UU.: check', 'Británico. En EE. UU. bill suele ser billete o factura.'),
    W('book a table', '/bʊk ə ˈteɪbl/', 'expresión verbal', 'reservar una mesa', 'We should book a table for six.', 'Tendríamos que reservar mesa para seis.', 'book a table for two / for eight o\'clock', 'EE. UU.: make a reservation', 'Reserve también es correcto, y suena más formal.'),
    W('order', '/ˈɔːdə/', 'verbo y sustantivo', 'pedir; pedido', 'Are you ready to order?', '¿Están listos para pedir?', 'order a pizza, take an order', 'Cercana: ask for', 'Lleva objeto directo: order a pizza, no order for a pizza.')
  ],
  q: [
    mc('p01', 1, 'meal', 'Breakfast is the first ___ of the day.', ['meal', ['food', 'Food es el alimento en general. El desayuno es una ocasión de comer.'], ['dish', 'Dish es una preparación, como una sopa o un guiso.']], 'El desayuno es una ocasión: meal.'),
    mc('p02', 1, 'food', 'I have to buy some ___ for the cat.', ['food', ['meal', 'Meal es la ocasión, y es contable: some meal no va.'], ['dish', 'Dish sería una preparación o una fuente.']], 'Alimento en general, incontable: food.'),
    mc('p03', 1, 'dish', 'Moussaka is a traditional Greek ___.', ['dish', ['food', 'Con a no va food, que acá es incontable.'], ['meal', 'La moussaka es una preparación, no una ocasión de comer.']], 'Una preparación con receta: dish.'),
    gap('p04', 2, 'set', 'Can you give me the ___ for this soup? I want to make it at home.', 'recipe', 'Receta de cocina: recipe.', { receipt: 'Receipt es el ticket de compra.', prescription: 'Prescription es la receta del médico.', receip: 'Se escribe recipe.' }),
    match('p05', 2, 'set', 'Uní cada palabra con su significado.', [['starter', 'what you eat first'], ['bill', 'what you pay at the end'], ['ingredient', 'one of the things you cook with'], ['leftovers', 'what nobody finished']], 'Entrada, cuenta, ingrediente y sobras.'),
    gap('p06', 2, 'food', 'Too much fast ___ is bad for you.', 'food', 'Fast food es una colocación fija.', { meal: 'La colocación es fast food.', dish: 'La colocación es fast food.', foods: 'Con much (incontable) va food.' }),
    fix('p07', 3, 'meal', 'We had a wonderful food at that restaurant last night.', ['We had a wonderful meal at that restaurant last night', 'a wonderful meal', 'We had wonderful food at that restaurant last night', 'wonderful food'], 'Con a va meal. También podés sacar a y dejar wonderful food.'),
    wf('p08', 3, 'form', 'My aunt works in a hotel kitchen. She is an amazing ___.', 'COOK', 'cook', 'La persona es cook.', { cooker: 'Cooker es el artefacto donde se cocina.', cooking: 'Cooking es la actividad.' }),
    mc('p09', 3, 'set', 'The waiter brought our second ___, a fish pie, as soon as we had finished our soup.', ['course', ['plate', 'Plate es la vajilla.'], ['bill', 'Bill es la cuenta que pagás.'], ['portion', 'Portion es la cantidad servida.']], 'Course = cada parte de una comida. First course, second course, main course.'),
    kwt('p10', 4, 'meal', "Let's eat in a restaurant on Friday.", "Let's go ___ on Friday.", 'MEAL', 'out for a meal', 'Go out for a meal = salir a comer.', { 'for a meal out': 'La expresión pedida por el hueco es go out for a meal.', 'out to a meal': 'Va con for: out for a meal.' }),
    mc('p11', 4, 'food', 'Doctors say we should avoid fatty ___.', ['foods', ['dish', 'Dish singular necesitaría un artículo.'], ['meal', 'Meal singular necesitaría un artículo.'], ['course', 'Course es cada parte de una comida.']], 'Foods se usa para tipos de alimentos.'),
    gap('p12', 4, 'set', "If you don't want to cook, we can get a Chinese ___ and eat it at home.", ['takeaway', 'take-away', 'takeout'], 'Británico: takeaway. En EE. UU., takeout.'),
    kwt('p13', 5, 'meal', "She didn't eat lunch or dinner yesterday.", 'She ___ yesterday.', 'SKIPPED', ['skipped two meals'], 'Skip a meal = saltearse una comida. Acá son dos.', { 'skipped two foods': 'Lunch y dinner son meals.', 'skipped two dishes': 'Lunch y dinner son ocasiones: meals.' }),
    tr('p14', 5, 'dish', 'Traducí: "El plato principal era un plato típico de la región." (usá typical y from the region)', ['The main course was a typical dish from the region', 'The main course was a dish typical from the region', 'The main dish was a typical dish from the region'], 'Orden de la comida: main course. Preparación: dish.'),
    mc('p15', 5, 'meal', 'Leé: "The hotel included three ___ a day, but every ___ contained meat, so I bought my own ___." ¿Qué tres palabras completan mejor el texto?', ['meals / dish / food', ['dishes / meal / food', 'Three ... a day habla de ocasiones: meals. Lo que contiene carne acá es cada preparación.'], ['meals / food / dish', 'Every necesita un contable singular, y food es incontable.'], ['foods / dish / meal', 'Foods son tipos de alimentos. Tres veces por día son meals.']], 'Ocasiones, preparación y alimento en general.'),

    mc('a01', 2, 'food', 'There was lots of ___ at the party, but nothing to drink.', ['food', ['meal', 'Lots of pide incontable o plural.'], ['dish', 'Lots of pide incontable o plural.'], ['course', 'Lots of pide incontable o plural.']], 'Incontable: food.'),
    gap('a02', 2, 'meal', 'We ordered a three-course ___ with wine. (food / dish / meal)', 'meal', 'A three-course meal.', { food: 'Con a no va food.', dish: 'Una preparación no tiene tres courses. La comida sí.' }),
    mc('a03', 3, 'set', 'Could we have the ___, please? We need to leave.', ['bill', ['receipt', 'El receipt te lo dan después de pagar.'], ['recipe', 'Recipe es la receta de cocina.'], ['invoice', 'Invoice es una factura comercial.']], 'La cuenta en un restaurante: bill.'),
    wf('a04', 3, 'form', 'We had to eat salad because the electric ___ was broken.', 'COOK', 'cooker', 'El artefacto es cooker.', { cook: 'Cook es la persona.', cooking: 'Se rompió el artefacto: cooker.' }),
    fix('a05', 4, 'dish', 'Feijoada is a famous food of Brazil made with beans.', ['Feijoada is a famous dish of Brazil made with beans', 'Feijoada is a famous dish from Brazil made with beans', 'a famous dish'], 'Es una preparación: a famous dish.'),

    mc('b01', 2, 'dish', "The chef's new ___ is made with lentils and nuts.", ['dish', ['meal', 'Se habla de una preparación con ingredientes, no de una ocasión.'], ['plate', 'Plate es la vajilla.'], ['course', 'Course marca el lugar en la comida, no la preparación.']], 'Preparación: dish.'),
    gap('b02', 2, 'meal', 'I usually have my evening ___ at about eight. (food / dish / meal)', 'meal', 'Evening meal = cena.', { food: 'Es una ocasión del día: meal.', dish: 'Es una ocasión del día: meal.' }),
    mc('b03', 3, 'set', "There's some pasta left over. We can eat the ___ tomorrow.", ['leftovers', ['ingredients', 'Ingredients son lo que usás antes de cocinar.'], ['starters', 'Starters son entradas.'], ['courses', 'Courses son las partes de una comida.']], 'Sobras: leftovers.'),
    fix('b04', 4, 'food', 'She never eats a spicy food because it hurts her stomach.', ['She never eats spicy food because it hurts her stomach', 'spicy food', 'She never eats spicy foods because they hurt her stomach'], 'Food es incontable: sin a.'),
    kwt('b05', 4, 'set', 'Shall I reserve somewhere for us to sit at the restaurant?', 'Shall I ___ at the restaurant?', 'BOOK', ['book a table', 'book us a table', 'book a table for us'], 'Book a table = reservar mesa.'),

    mc('m1a', 3, 'meal', "Don't eat between ___.", ['meals', ['foods', 'Se habla de los momentos del día.'], ['dishes', 'Se habla de los momentos del día.'], ['courses', 'Courses son partes de una misma comida.']], 'Between meals = entre comidas.'),
    kwt('m1b', 4, 'set', 'Tomatoes are the most important thing in this sauce.', 'Tomatoes are the ___ this sauce.', 'INGREDIENT', ['main ingredient in', 'main ingredient of', 'most important ingredient in', 'most important ingredient of', 'key ingredient in', 'key ingredient of'], 'Main ingredient in.'),
    gap('m2a', 3, 'dish', 'Rice is served as a side ___. (food / dish / meal)', 'dish', 'Side dish = guarnición.'),
    mc('m2b', 4, 'food', 'The shop sells frozen ___ of every kind.', ['foods', ['food dishes of', 'Sobra of y la combinación no es natural.'], ['meal', 'Falta un artículo para un contable singular.'], ['dish', 'Falta un artículo para un contable singular.']], 'Tipos de alimentos: foods.'),
    fix('m3a', 4, 'set', 'I followed the receipt, but the cake was a disaster.', ['I followed the recipe, but the cake was a disaster', 'the recipe', 'I followed the recipe'], 'Receta = recipe. Receipt es el ticket.'),
    mc('m3b', 3, 'dish', 'Each vegetarian ___ on the menu has a green leaf next to its name.', ['dish', ['plate', 'Plate es la vajilla.'], ['food', 'Each pide un contable singular.'], ['recipe', 'En la carta elegís platos. La receta es cómo se hacen.']], 'Preparación: dish.')
  ]
});

const foodadj = topic(4, 'u4-foodadj', 'vocab', 'Adjetivos de comida y restaurantes', {
  lesson: `
<p>Elegí el adjetivo según <b>qué describís</b>: el gusto, la textura, el estado, la comida entera o el lugar.</p>
<table><tr><th>Describís</th><th>Positivos o neutros</th><th>Negativos</th></tr>
<tr><td>gusto</td><td lang="en">delicious, tasty, savoury, spicy, sweet, rich</td><td lang="en">bland, bitter, sour</td></tr>
<tr><td>textura</td><td lang="en">crunchy, tender, creamy</td><td lang="en">tough, greasy</td></tr>
<tr><td>estado</td><td lang="en">fresh, homemade, raw</td><td lang="en">stale, overcooked</td></tr>
<tr><td>comida entera</td><td lang="en">filling, substantial, light, balanced</td><td lang="en">heavy</td></tr>
<tr><td>restaurante</td><td lang="en">cosy, lively, welcoming, reasonable</td><td lang="en">crowded, overpriced</td></tr></table>
<h3>Dónde van</h3>
<div class="formula">adjetivo + sustantivo: a filling meal<br>be / taste / smell / look + adjetivo: it tastes bitter</div>
<div class="warn"><b>Error más común:</b> <span class="no" lang="en">It tastes deliciously.</span> Después de <i>taste, smell</i> y <i>look</i> va adjetivo: <span lang="en">It tastes delicious.</span></div>
<div class="warn"><b>Falso amigo:</b> <i>rich</i> no es "rico" de gusto. Es pesado, con mucha manteca, crema o huevo. "Qué rico" es <span lang="en">delicious</span> o <span lang="en">tasty</span>.</div>
<div class="warn"><b>Otra trampa:</b> <i>delicious</i> ya es extremo. Va con <i>absolutely</i> o <i>really</i>. Con <i>tasty</i> sí va <i>very</i>.</div>
<div class="tip"><b>Truco:</b> armá pares opuestos: <span lang="en">tender / tough, fresh / stale, light / heavy, mild / spicy, raw / cooked</span>.</div>`,
  concepts: {
    taste: { name: 'Gusto', alt: 'Asociá cada gusto con una comida fija. <span lang="en">Bitter</span>: café solo. <span lang="en">Sour</span>: limón. <span lang="en">Savoury</span>: empanada. <span lang="en">Bland</span>: arroz sin sal. <span lang="en">Rich</span>: torta con mucha crema.' },
    texture: { name: 'Textura y estado', alt: 'Pensá qué sienten los dientes. <span lang="en">Crunchy</span>: zanahoria cruda. <span lang="en">Tender</span>: carne que se corta fácil. <span lang="en">Tough</span>: carne que no se puede masticar. <span lang="en">Greasy</span>: te quedan los dedos con grasa.' },
    meal: { name: 'La comida entera', alt: 'Preguntate cómo quedás. Llena: <span lang="en">filling</span>. Liviana: <span lang="en">light</span>. Pesada: <span lang="en">heavy</span>. Si habla de nutrientes: <span lang="en">balanced</span>. Si habla de tamaño: <span lang="en">substantial</span>.' },
    place: { name: 'El restaurante', alt: 'Separá en tres. Ambiente: <span lang="en">cosy, lively</span>. Gente: <span lang="en">crowded</span> (cuánta), <span lang="en">welcoming</span> (cómo te trata). Plata: <span lang="en">reasonable, overpriced</span>.' },
    form: { name: 'Formar el adjetivo', alt: 'Mirá la base. Sustantivos cortos suelen tomar -y: <span lang="en">taste → tasty, spice → spicy, grease → greasy</span>. Otros usan -ed o -ing: <span lang="en">crowd → crowded, fill → filling</span>. Over- es exceso: <span lang="en">overpriced</span>.' }
  },
  prod: { task: 'Escribí una reseña de 5 frases de un restaurante inventado. Usá al menos dos adjetivos de gusto o textura, uno de comida entera y dos de restaurante.',
    model: "The Green Door is a cosy little place near the station. The staff were welcoming, although it got crowded after nine. My lamb was so tender that I hardly needed a knife, but the rice was rather bland. It was a filling meal, so I had no room for dessert. I thought the prices were reasonable.",
    check: ['Usé adjetivos de gusto o textura', 'Describí la comida entera', 'Describí el lugar', 'Después de taste/smell/look hay adjetivo', 'No usé rich para decir "rico"'] },
  words: [
    W('delicious', '/dɪˈlɪʃəs/', 'adjetivo', 'riquísimo', 'The soup smells delicious.', 'La sopa huele riquísimo.', 'absolutely delicious, taste delicious', 'Sin.: very tasty. Ant.: disgusting', 'Es extremo: evitá very delicious.'),
    W('tasty', '/ˈteɪsti/', 'adjetivo', 'sabroso', 'That was a very tasty pie.', 'Esa tarta estaba muy sabrosa.', 'very tasty, a tasty snack', 'Sin.: delicious (más fuerte). Ant.: bland, tasteless', 'No uses tasteful: significa "de buen gusto".'),
    W('bland', '/blænd/', 'adjetivo', 'desabrido', 'The rice was bland without salt.', 'El arroz estaba desabrido sin sal.', 'bland food, rather bland', 'Sin.: tasteless. Ant.: tasty', 'No significa blando: eso es soft.'),
    W('spicy', '/ˈspaɪsi/', 'adjetivo', 'picante; especiado', 'Is this curry very spicy?', '¿Este curry es muy picante?', 'spicy food, a spicy sauce', 'Sin.: hot. Ant.: mild', 'Hot es ambiguo: caliente o picante.'),
    W('mild', '/maɪld/', 'adjetivo', 'suave', "I'd prefer a mild sauce.", 'Prefiero una salsa suave.', 'a mild curry, a mild cheese', 'Ant.: spicy, strong', 'También se usa con el clima.'),
    W('savoury', '/ˈseɪvəri/', 'adjetivo', 'salado (no dulce)', 'I prefer savoury snacks to sweet ones.', 'Prefiero picar algo salado antes que dulce.', 'savoury snacks, savoury dishes', 'Ant.: sweet. EE. UU.: savory', 'Salty es con mucha sal. Savoury es "no dulce".'),
    W('bitter', '/ˈbɪtə/', 'adjetivo', 'amargo', 'This coffee tastes bitter.', 'Este café tiene gusto amargo.', 'a bitter taste, bitter chocolate', 'Ant.: sweet', 'También una persona resentida.'),
    W('sour', '/ˈsaʊə/', 'adjetivo', 'ácido, agrio', 'The plums were too sour to eat.', 'Las ciruelas estaban demasiado ácidas para comerlas.', 'sour cream, taste sour, go sour', 'Sin.: acidic. Ant.: sweet', 'Go sour: cortarse la leche.'),
    W('rich', '/rɪtʃ/', 'adjetivo', 'pesado, con mucha crema, manteca o huevo', 'The chocolate cake was too rich for me.', 'La torta de chocolate era muy pesada para mí.', 'a rich sauce, a rich dessert', 'Ant.: light', 'Falso amigo: "qué rico" es delicious.'),
    W('crunchy', '/ˈkrʌntʃi/', 'adjetivo', 'crocante', 'I love crunchy carrots.', 'Me encantan las zanahorias crocantes.', 'crunchy vegetables, crunchy biscuits', 'Cercana: crispy. Ant.: soft', 'Crispy suele ser fino y seco: crispy bacon.'),
    W('tender', '/ˈtendə/', 'adjetivo', 'tierno', 'Cook the meat until it is tender.', 'Cociná la carne hasta que esté tierna.', 'tender meat, until tender', 'Ant.: tough', 'También cariñoso.'),
    W('tough', '/tʌf/', 'adjetivo', 'duro (la carne)', 'The steak was so tough that I left it.', 'El bife estaba tan duro que lo dejé.', 'tough meat, a tough steak', 'Ant.: tender', 'Suena "taf". El pan viejo no es tough: es stale.'),
    W('creamy', '/ˈkriːmi/', 'adjetivo', 'cremoso', 'It had a smooth, creamy texture.', 'Tenía una textura suave y cremosa.', 'a creamy sauce, creamy yoghurt', 'Cercana: smooth', 'Describe textura o gusto.'),
    W('greasy', '/ˈɡriːsi/', 'adjetivo', 'grasoso', 'The chips were cold and greasy.', 'Las papas estaban frías y grasosas.', 'greasy food, greasy chips', 'Cercana: oily, fatty', 'Fatty meat tiene grasa adentro. Greasy, en la superficie.'),
    W('fresh', '/freʃ/', 'adjetivo', 'fresco', 'They bake fresh bread every morning.', 'Hornean pan fresco todas las mañanas.', 'fresh fruit, fresh ingredients', 'Ant.: stale (pan), rotten, frozen', 'Para el clima fresco suele ir cool.'),
    W('stale', '/steɪl/', 'adjetivo', 'viejo, duro (pan, galletitas)', 'The bread has gone stale.', 'El pan se puso viejo.', 'stale bread, go stale', 'Ant.: fresh', 'Para fruta o carne podrida: rotten / off.'),
    W('raw', '/rɔː/', 'adjetivo', 'crudo', 'Sushi often contains raw fish.', 'El sushi suele llevar pescado crudo.', 'raw fish, raw vegetables', 'Sin.: uncooked. Ant.: cooked', 'Rare es poco cocido, no crudo.'),
    W('overcooked', '/ˌəʊvəˈkʊkt/', 'adjetivo', 'pasado de cocción', 'The pasta was overcooked.', 'Los fideos estaban pasados.', 'overcooked vegetables', 'Ant.: undercooked', 'Over- = exceso, under- = falta.'),
    W('homemade', '/ˌhəʊmˈmeɪd/', 'adjetivo', 'casero', 'They sell homemade jam.', 'Venden mermelada casera.', 'homemade bread, homemade cakes', 'Ant.: shop-bought (británico)', 'Se escribe junto o con guion.'),
    W('filling', '/ˈfɪlɪŋ/', 'adjetivo', 'que llena', 'Lentil soup is cheap and filling.', 'La sopa de lentejas es barata y llena.', 'a filling meal', 'Cercana: substantial. Ant.: light', 'Como sustantivo es "relleno".'),
    W('substantial', '/səbˈstænʃl/', 'adjetivo', 'abundante', 'We had a substantial breakfast.', 'Tomamos un desayuno abundante.', 'a substantial meal', 'Ant.: light', 'Más formal que big.'),
    W('light', '/laɪt/', 'adjetivo', 'liviano', 'I only want a light lunch.', 'Solo quiero un almuerzo liviano.', 'a light meal, a light snack', 'Ant.: heavy, rich', 'No quiere decir dietético.'),
    W('heavy', '/ˈhevi/', 'adjetivo', 'pesado', 'I slept badly after such a heavy meal.', 'Dormí mal después de una comida tan pesada.', 'a heavy meal', 'Ant.: light', 'Para lluvia: heavy rain.'),
    W('balanced', '/ˈbælənst/', 'adjetivo', 'equilibrado', 'Try to eat a balanced diet.', 'Tratá de comer equilibrado.', 'a balanced diet, a balanced meal', 'Ant.: unbalanced', 'Viene de balance.'),
    W('cosy', '/ˈkəʊzi/', 'adjetivo', 'acogedor, calentito', 'We found a cosy café by the river.', 'Encontramos un café acogedor junto al río.', 'a cosy atmosphere, a cosy corner', 'Cercana: comfortable. EE. UU.: cozy', 'Describe lugares. Las personas son welcoming.'),
    W('lively', '/ˈlaɪvli/', 'adjetivo', 'animado', 'It is a lively place at weekends.', 'Es un lugar animado los fines de semana.', 'a lively atmosphere', 'Ant.: quiet, dull', 'Termina en -ly, pero es adjetivo.'),
    W('crowded', '/ˈkraʊdɪd/', 'adjetivo', 'lleno de gente', 'The café gets crowded at lunchtime.', 'El café se llena al mediodía.', 'get crowded, crowded with tourists', 'Sin.: packed. Ant.: empty', 'Va con with: crowded with.'),
    W('welcoming', '/ˈwelkəmɪŋ/', 'adjetivo', 'amable, hospitalario', 'The waiters were very welcoming.', 'Los mozos fueron muy amables.', 'welcoming staff, a welcoming atmosphere', 'Sin.: friendly. Ant.: unwelcoming', 'Sirve para personas y lugares.'),
    W('reasonable', '/ˈriːznəbl/', 'adjetivo', 'razonable (precio)', 'The prices are reasonable.', 'Los precios son razonables.', 'reasonable prices', 'Sin.: fair. Ant.: unreasonable', 'Reasonably priced: a precio razonable.'),
    W('overpriced', '/ˌəʊvəˈpraɪst/', 'adjetivo', 'demasiado caro para lo que es', 'The drinks were overpriced.', 'Las bebidas estaban carísimas para lo que eran.', 'overpriced food', 'Ant.: good value', 'Expensive puede valer lo que cuesta. Overpriced no.')
  ],
  q: [
    mc('p01', 1, 'taste', 'This lemon tastes really ___.', ['sour', ['tough', 'Tough describe la carne dura.'], ['crowded', 'Crowded describe lugares con mucha gente.']], 'El limón es ácido: sour.'),
    mc('p02', 1, 'texture', 'The meat was so ___ that it fell off the bone.', ['tender', ['tough', 'Es lo contrario: tough es dura.'], ['stale', 'Stale es para pan o galletitas viejas.']], 'Tierna: tender.'),
    mc('p03', 1, 'place', 'It was so ___ that we had to stand by the door.', ['crowded', ['raw', 'Raw es crudo.'], ['balanced', 'Balanced es equilibrado.']], 'Lleno de gente: crowded.'),
    match('p04', 2, 'texture', 'Uní cada palabra con su opuesta.', [['tender', 'tough'], ['fresh', 'stale'], ['raw', 'cooked'], ['spicy', 'mild']], 'Tierno y duro, fresco y viejo, crudo y cocido, picante y suave.'),
    wf('p05', 2, 'form', 'The soup was very ___. I had two bowls.', 'TASTE', 'tasty', 'Comida sabrosa: tasty.', { tasteful: 'Tasteful es "de buen gusto", por ejemplo una decoración.', tasteless: 'Tasteless es sin gusto. Repitió el plato, así que le gustó.', tasted: 'Va un adjetivo: tasty.' }),
    mc('p06', 2, 'meal', 'I only want a ___ snack. I had a huge lunch.', ['light', ['heavy', 'Comió mucho: quiere algo liviano.'], ['substantial', 'Substantial es abundante.'], ['raw', 'Raw es crudo y no habla del tamaño.']], 'Algo liviano: light.'),
    fix('p07', 3, 'taste', 'Your lasagne tastes deliciously.', ['Your lasagne tastes delicious', 'tastes delicious', 'delicious'], 'Después de taste va adjetivo.'),
    mc('p08', 3, 'taste', "I couldn't finish the cake. With all that butter and cream, it was too ___.", ['rich', ['bland', 'Bland es desabrido. Con tanta crema no lo sería.'], ['stale', 'Stale es vieja. No se dice eso.'], ['crunchy', 'La manteca y la crema no la hacen crocante.']], 'Con mucha manteca y crema: rich.'),
    wf('p09', 3, 'form', 'The chips were cold and ___.', 'GREASE', 'greasy', 'Grease pierde la e y toma -y: greasy.', { greased: 'Greased es "engrasado a propósito", como un molde.' }),
    mc('p10', 4, 'place', "The food was average and a sandwich cost twenty pounds. It's really ___.", ['overpriced', ['reasonable', 'Reasonable es lo contrario.'], ['substantial', 'Substantial es abundante.'], ['welcoming', 'Welcoming es el trato.']], 'Caro para lo que es: overpriced.'),
    kwt('p11', 4, 'texture', 'They make all their own bread at the café.', 'All the bread at the café ___.', 'HOMEMADE', 'is homemade', 'Bread es incontable: verbo en singular.', { 'are homemade': 'Bread es incontable: is.' }),
    mc('p12', 4, 'taste', "I don't have a sweet tooth. I prefer ___ snacks, such as cheese or olives.", ['savoury', ['rich', 'Rich es pesado, y puede ser dulce.'], ['sour', 'El queso no es ácido. Se opone a dulce.'], ['bland', 'Nadie prefiere algo desabrido por no ser dulce.']], 'Lo contrario de dulce: savoury.'),
    tr('p13', 5, 'place', 'Traducí: "Es un restaurante acogedor con precios razonables."', ["It's a cosy restaurant with reasonable prices", "It's a cozy restaurant with reasonable prices", 'This is a cosy restaurant with reasonable prices', "It's a welcoming restaurant with reasonable prices"], 'Cosy o welcoming + reasonable prices.'),
    wf('p14', 5, 'form', "The vegetables were so ___ that they had lost all their colour. Next time, I'd take them off the heat earlier.", 'COOK', 'overcooked', 'Exceso de cocción: over- + cooked.', { cooked: 'La pista es que hubo exceso.', undercooked: 'Es lo contrario: perdieron el color por exceso.', uncooked: 'Uncooked es crudo.' }),
    mc('p15', 5, 'meal', 'Leé: "It was cheap, and I wasn\'t hungry again until the next morning, although my sister said it needed salt and spices." ¿Cómo era la comida?', ['filling but bland', ['light but spicy', 'Llenó mucho y le faltaban especias.'], ['filling but sour', 'Le faltaba sal y especias: no era ácida.'], ['balanced but overpriced', 'Dice que era barata y no habla de nutrientes.']], 'Llena (filling), pero desabrida (bland).'),

    mc('a01', 2, 'taste', 'Dark chocolate with no sugar is ___.', ['bitter', ['bland', 'Tiene un gusto fuerte.'], ['tender', 'Tender describe textura.'], ['greasy', 'Greasy es grasoso.']], 'Amargo: bitter.'),
    wf('a02', 3, 'form', 'Be careful! This sauce is extremely ___.', 'SPICE', 'spicy', 'Spice pierde la e: spicy.', { spiced: 'Spiced es "condimentado". Extremely y be careful piden picante: spicy.' }),
    mc('a03', 3, 'texture', 'We had to throw the bread away because it had gone ___.', ['stale', ['tough', 'Tough se usa con la carne.'], ['raw', 'Raw es crudo.'], ['overcooked', 'Go overcooked no se usa: algo se pasa al cocinarlo.']], 'Pan viejo: stale.'),
    fix('a04', 4, 'taste', 'The coffee smelled wonderfully, but it was cold.', ['The coffee smelled wonderful, but it was cold', 'smelled wonderful', 'wonderful', 'The coffee smelled wonderful'], 'Después de smell va adjetivo.'),
    mc('a05', 4, 'place', 'With music, dancing and people chatting, the restaurant has a ___ atmosphere.', ['lively', ['bland', 'Con música y baile no es apagado.'], ['lonely', 'Lonely es solitario.'], ['raw', 'Raw es crudo.']], 'Animado: lively. Termina en -ly pero es adjetivo.'),

    mc('b01', 2, 'texture', 'I like ___ biscuits that make a noise when you bite them.', ['crunchy', ['creamy', 'Lo cremoso no hace ruido.'], ['tender', 'Tender es tierno.'], ['sour', 'Sour es gusto.']], 'Crocante: crunchy.'),
    wf('b02', 3, 'form', 'A bowl of porridge is cheap and very ___.', 'FILL', 'filling', 'Que llena: filling.', { filled: 'Filled es "relleno de algo".', full: 'Full es cómo quedás vos, no la comida.' }),
    mc('b03', 3, 'meal', 'A ___ diet includes fruit, vegetables, protein and carbohydrates.', ['balanced', ['heavy', 'Heavy es pesada.'], ['rich', 'Rich es con mucha grasa o crema.'], ['crowded', 'Crowded se usa con lugares.']], 'Equilibrada: balanced.'),
    fix('b04', 4, 'texture', 'The steak was too stale to chew.', ['The steak was too tough to chew', 'too tough to chew', 'too tough', 'tough'], 'Carne dura: tough. Stale es para pan.'),
    kwt('b05', 4, 'place', 'The café was full of tourists.', 'The café ___ tourists.', 'CROWDED', 'was crowded with', 'Crowded with = lleno de.', { 'was crowded of': 'Crowded va con with.', 'was crowded by': 'Crowded va con with.' }),

    wf('m1a', 4, 'form', "The staff weren't very ___. Nobody even said hello.", 'WELCOME', 'welcoming', 'Amable: welcoming.', { welcomed: 'Welcomed es "bien recibido". Se habla de cómo recibe el personal.' }),
    mc('m1b', 3, 'texture', 'Is the fish ___? No, it has been cooked in lemon juice and butter.', ['raw', ['tough', 'La respuesta habla de si está cocido.'], ['stale', 'La respuesta habla de si está cocido.'], ['mild', 'Mild es suave. La respuesta habla de cocción.']], 'Crudo: raw.'),
    mc('m2a', 3, 'taste', 'Could I have a ___ curry, please? I hate hot food.', ['mild', ['spicy', 'Es lo contrario de lo que pide.'], ['raw', 'Raw es crudo.'], ['stale', 'Stale es viejo.']], 'Suave, poco picante: mild.'),
    wf('m2b', 4, 'form', 'Two euros for soup and bread? That seems quite ___.', 'REASON', 'reasonable', 'Precio justo: reasonable.', { unreasonable: 'El precio es bajo: positivo.' }),
    fix('m3a', 4, 'taste', 'The sauce tastes strangely to me.', ['The sauce tastes strange to me', 'tastes strange', 'strange'], 'Después de taste va adjetivo.'),
    wf('m3b', 4, 'form', 'We paid forty pounds for two terrible sandwiches. The place is badly ___.', 'PRICE', 'overpriced', 'Demasiado caro: overpriced.', { priced: 'Falta la idea de exceso: overpriced.' })
  ]
});

const list = [fooddish, foodadj];
if (typeof module !== 'undefined' && module.exports) module.exports = list; else root.TOPICS.unshift(...list);
})(typeof window !== 'undefined' ? window : globalThis);
