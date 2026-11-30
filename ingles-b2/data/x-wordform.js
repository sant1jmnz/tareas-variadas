var B2 = typeof Build !== 'undefined' ? Build : require('./build.js');
B2.load(String.raw`
# 15|x-wordform|vocab|Word formation: formación de palabras
L Es la Parte 3 del Use of English: ocho huecos y una palabra base para cada uno.
F 1. Qué clase de palabra pide el hueco / 2. ¿Negativo? / 3. ¿Plural? / 4. Ortografía
H Necesito|Sufijos|Ejemplos
R sustantivo de verbo|-ion, -ment, -ance, -al, -ing|_decision, agreement, appearance, refusal_
R sustantivo de adjetivo|-ness, -ity, -th, -ence|_kindness, ability, strength, patience_
R persona|-er, -or, -ist, -ian, -ant|_driver, actor, scientist, musician, assistant_
R adjetivo|-ful, -less, -able, -ous, -y, -al, -ive|_useful, careless, reliable, dangerous_
R adverbio|-ly|_quickly, happily, fortunately_
R verbo|-ise, -en, en-, -ify|_modernise, widen, enlarge, simplify_
E ~arrivement, decidation~. Cada base tiene su sufijo fijo: _arrival, decision_.
E ~a success person~. Antes de un sustantivo va adjetivo: _a successful person_.
X Cambios de raíz: _strong / strength, long / length, choose / choice, die / death, poor / poverty_.
X Ortografía: _happy / happiness, beauty / beautiful, true / truly, reason / reasonable_.
X -_ing_ describe la cosa y -_ed_ la persona: _a boring film, a bored child_.
T Mirá qué hay pegado al hueco. Detrás de _a / the_ + adjetivo va sustantivo. Detrás de _be_ va adjetivo. Junto a un verbo va adverbio.
C noun|Sustantivos|Cosa o idea: -ion, -ment, -ness, -ity, -th. Acordate del plural.
C person|Personas|-er, -or, -ist, -ian, -ant. Plural si el verbo lo pide.
C adj|Adjetivos|-ful y -less son opuestos. -ing es la cosa, -ed la persona. Puede pedir prefijo negativo.
C adv|Adverbios y verbos|Adverbio: adjetivo + -ly. Verbo: -ise, -en, en-.
P Escribí 4 o 5 frases con estas palabras transformadas: strong, decide, danger, fortunate y science.
M The climb was dangerous, so Iris made a decision. She didn't have the strength to go on. Unfortunately, the weather got worse. A scientist at the base called for help.
K Un sustantivo, un adjetivo y un adverbio por lo menos ; Ortografía revisada ; Prefijo negativo donde haga falta
m noun|Her ___ surprised all of us.|decision|decide=Es verbo. ; decisive=Es adjetivo.|Her + sustantivo.
m adj|It's a very ___ road. Drive slowly.|dangerous|danger=Es sustantivo. ; dangerously=Es adverbio.|Antes de road va adjetivo.
m adv|She answered the question ___.|politely|polite=Es adjetivo. ; politeness=Es sustantivo.|Cómo contestó: adverbio.
w noun|You need a lot of ___ to lift this box.|STRONG|strength|Strong / strength.
w person|She wants to be a ___ and work in a laboratory.|SCIENCE|scientist|-ist.
w adj|This old map is completely ___. Throw it away.|USE|useless|-less.
f adj|He is a very success writer.|He is a very successful writer|Adjetivo en -ful.
f adv|She speaks English perfect.|She speaks English perfectly|Adverbio en -ly.
w noun|I'll never forget his ___ to me when I was ill.|KIND|kindness|-ness.
w adj|The children were ___ because there was nothing to do.|BORE|bored|Persona: -ed.
w adv|___, nobody was hurt in the fire.|FORTUNE|fortunately|Adverbio de opinión.
w person|All the ___ in the orchestra are under twenty.|MUSIC|musicians|-ian y plural.
t noun|Tomamos una decisión. (usá make)|We made a decision / We've made a decision|Make a decision.
t adj|Es una ruta peligrosa.|It's a dangerous road / It's a dangerous route / This is a dangerous road|Dangerous.
t adv|Desafortunadamente, llovió.|Unfortunately, it rained / Unfortunately it rained|Un- y -ly.
m person|We interviewed the ___ of the new app.|inventor|invention=Es la cosa. ; inventive=Es adjetivo.|Persona: -or.
w adv|They want to ___ the road to reduce traffic jams.|WIDE|widen|Verbo en -en.
k noun|They decided to sell the house.|They made ___ sell the house.|DECISION|a decision to / the decision to|Make a decision to.
f noun|The long of the river is 200 km.|The length of the river is 200 km|Long / length.
w adj|The bus service here is ___: it's always late.|RELY|unreliable|Prefijo y -able.
w noun|There is a growing ___ between the two teams.|RIVAL|rivalry|-ry.
w person|Two hundred ___ took part in the race.|COMPETE|competitors|-or y plural.
k adv|His reply was very angry.|He ___.|ANGRILY|replied very angrily|Adverbio.
f adj|It was a very excited match.|It was a very exciting match|Cosa: -ing.
w adj|It was ___ of you to leave the gas on.|CARE|careless|-less.
m noun|The ___ between the two towns is 40 km.|distance|distant=Es adjetivo. ; distantly=Es adverbio.|The + sustantivo.
w noun|Many families in the area live in ___.|POOR|poverty|Poor / poverty.
w adv|He ___ closed the door without making a noise.|CARE|carefully|-ful y -ly.
f person|My cousin is a good music in a jazz band.|My cousin is a good musician in a jazz band|Persona: -ian.
w adj|The museum has an ___ collection of old coins.|IMPRESS|impressive|-ive.
w person|Every ___ for the job must send a photo.|APPLY|applicant|-ant.
`);
