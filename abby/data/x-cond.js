var B2 = typeof Build !== 'undefined' ? Build : require('./build.js');
B2.load(String.raw`
# 15|x-cond0|grammar|Condicional cero
L Para lo que siempre pasa: verdades, reglas, hábitos.
F if / when + presente, presente
H Uso|Ejemplo|Traducción
R hecho|_If you heat ice, it melts._|Si calentás hielo, se derrite.
R hábito|_If I drink coffee, I don't sleep._|Si tomo café, no duermo.
R instrucción|_If the alarm rings, leave the room._|Si suena la alarma, salí.
L La coma va solo cuando _if_ está primero. _Unless_ = si no (_if not_).
E ~If you will heat ice, it melts.~ Después de if no va will: _If you heat ice_.
X _When_ dice que seguro pasa. _If_ deja la duda. En hechos fijos valen los dos.
T Cambiá _if_ por "cada vez que". Si tiene sentido, es cero.
C form|Presente + presente|Los dos verbos van en presente. Revisá la -s: _if water boil<b>s</b>, it turn<b>s</b>..._
C imp|Con imperativo|Instrucción: _if_ + presente, verbo solo: _press, call, don't touch_.
C unless|Unless y when|_Unless_ ya trae el no: _unless you water it_ = _if you don't water it_.
P Escribí 4 reglas o hechos de un lugar inventado. Usá if, when, unless y un imperativo.
M If you visit the old library, you leave your bag at the door. When the bell rings, everyone goes out. Books don't go home unless they have a red label. If you find a torn page, tell the librarian.
K Presente en las dos partes ; Un imperativo ; Unless sin doble negación
m form|If you mix red and white, you ___ pink.|get|got=Es un hecho general: presente. ; would get=No es imaginario.|Hecho: presente.
m imp|If you feel ill, ___ the nurse.|call|calling=El imperativo va en base. ; will call=Es una instrucción.|Imperativo.
m unless|Plants die ___ you water them.|unless|if=Con if diría que regarlas las mata. ; when=Diría que regarlas las mata.|Si no las regás: unless.
g form|Water ___ if you heat it to 100 degrees. (boil)|boils|Hecho: presente, con -s.
g imp|If the light is red, ___ move! (don't / won't)|don't|Imperativo negativo.
g unless|I never eat breakfast ___ I'm really hungry.|unless|Excepto si.
f form|If my dog will hear thunder, it hides.|If my dog hears thunder, it hides|Después de if no va will.
f unless|Unless you don't study, you fail. (queremos decir: si no estudiás, desaprobás)|Unless you study, you fail / If you don't study, you fail|Unless ya es negativo.
k unless|If you don't have a ticket, you can't enter.|You can't enter ___ ticket.|UNLESS|unless you have a|Unless + afirmativo.
k form|Eating nuts makes me ill.|I get ill ___ nuts.|IF|if I eat|Presente + presente.
k imp|Don't open the door unless you know the visitor.|Don't open the door ___ know the visitor.|DO|if you do not|Unless = if not.
g form|If people ___ sleep enough, they get ill. (do, negativo)|don't|Presente negativo plural.
t form|Si calentás hielo, se derrite. (usá heat, melt)|If you heat ice it melts / Ice melts if you heat it|Presente + presente.
t imp|Si suena la alarma, salí del edificio. (usá ring, leave)|If the alarm rings leave the building / Leave the building if the alarm rings|Imperativo.
t unless|Las plantas mueren si no las regás. (usá unless)|Plants die unless you water them / Unless you water them plants die|Unless.
m form|When it ___, the streets get wet.|rains|will rain=Después de when no va will. ; rain=It pide -s.|Presente con -s.
g imp|If you find a lost wallet, ___ it to the police. (give / gives)|give|Imperativo: base.
k unless|The machine only works if you put in a coin.|The machine doesn't work ___ in a coin.|PUT|unless you put|Only if = not unless.
f form|If you would touch fire, you get burnt.|If you touch fire, you get burnt|Hecho: presente.
g form|My brother gets angry if he ___ a game. (lose)|loses|Tercera persona.
m unless|The shop opens every day ___ it's a holiday.|unless|if=Diría que solo abre los feriados. ; that=No une condición.|Excepto si.
g form|If you ___ not eat, you get hungry. (do)|do|Presente.
f imp|If you see smoke, to call this number.|If you see smoke, call this number|Imperativo sin to.
k form|My skin always goes red in the sun.|If I sit in the sun, my skin ___ red.|GOES|always goes|Siempre: presente.
g unless|He doesn't speak ___ somebody asks him something.|unless|Excepto si.
m imp|If it hurts, ___ do it.|don't|doesn't=El imperativo usa don't. ; not=Falta don't.|Imperativo negativo.
g form|What ___ if you press this button? (happen, presente simple)|happens|What sujeto: happens.
k unless|If nobody helps him, he can't walk.|He can't walk ___ him.|SOMEBODY|unless somebody helps|Unless + afirmativo.
f form|Metal expand if it gets hot.|Metal expands if it gets hot|Singular: -s.
g imp|If the baby cries, ___ her some milk. (give)|give|Imperativo.
m form|If I ___ late, I always miss the bus.|get up|will get up=Después de if no va will. ; got up=Es un hábito actual.|Hábito: presente.
# 15|x-cond1|grammar|Primer condicional
L Una condición posible en el futuro y su resultado.
F if + presente, will / can / may / might / imperativo
H Ejemplo|Traducción
R _If it rains, we'll stay in._|Si llueve, nos quedamos.
R _If you hurry, you might catch it._|Si te apurás, quizás lo alcances.
R _Take a coat in case it's cold._|Llevá abrigo por si hace frío.
L En lugar de _if_: _unless_ (salvo que), _as long as / provided (that)_ (siempre que), _in case_ (por las dudas). _When, as soon as, until_ también piden presente.
E ~If it will rain, I'll stay.~ Después de if va presente: _If it rains_.
X _If you will wait here_ existe en pedidos formales: ahí _will_ es "si tuviera la amabilidad".
T _If_ y _will_ no comparten casa: si una parte tiene _if_, _will_ va en la otra.
C form|If + presente, will|Pintá de un color la parte con _if_: ahí va presente. La otra lleva _will_ o un modal.
C time|When, as soon as, until|Se comportan como _if_: presente, aunque hablen del futuro.
C link|Unless, as long as, provided, in case|_In case_ es prevenir: lo hacés antes. _If_ es reaccionar: lo hacés después.
P Escribí 4 o 5 frases con planes de un personaje para el finde. Usá if, unless, as soon as e in case.
M If the weather is good, Alma will go camping. She'll leave as soon as she finishes work. She'll take a torch in case the moon isn't bright. Unless her brother calls, she'll go alone.
K Presente después de if ; Will o modal en el resultado ; In case para prevenir
m form|If you ___ now, you'll catch the train.|leave|will leave=Después de if no va will. ; left=Es una condición real futura.|If + presente.
m time|I'll text you as soon as I ___.|arrive|will arrive=As soon as pide presente. ; arrived=Es futuro.|Presente.
m link|Take an umbrella ___ it rains.|in case|unless=Diría "salvo que llueva". ; until=Until es "hasta que".|Prevenir: in case.
g form|If she doesn't study, she ___ fail. (will, futuro)|will / 'll|Resultado: will.
g time|We won't start until everyone ___ here. (be)|is|Until + presente. Everyone es singular.|will be=Until pide presente.
g link|You can borrow the car as ___ as you drive carefully.|long|As long as: siempre que.
f form|If it will be sunny tomorrow, we'll go out.|If it is sunny tomorrow, we'll go out / If it's sunny tomorrow, we'll go out|If + presente.
f time|I'll call you when I will get home.|I'll call you when I get home|When + presente.
k link|We'll miss the bus if we don't run.|We'll miss the bus ___ run.|UNLESS|unless we|Unless + afirmativo.
k link|You can go out if you finish your homework.|You can go out ___ your homework.|LONG|as long as you finish|As long as + presente.
k time|He'll arrive and then we'll eat immediately.|We'll eat ___ arrives.|SOON|as soon as he|As soon as + presente.
k link|It may get cold, so take a jacket.|Take a jacket ___ gets cold.|CASE|in case it|In case + presente.
t form|Si llueve, nos quedaremos en casa. (usá stay)|If it rains we will stay at home / If it rains we'll stay home / We will stay at home if it rains / We'll stay home if it rains|If + presente, will.
t time|Te llamo cuando llegue. (usá will, arrive)|I will call you when I arrive / When I arrive I will call you / I'll phone you when I arrive|When + presente.
t link|Llevá un paraguas por si llueve. (usá take)|Take an umbrella in case it rains|In case.
m link|I won't go ___ you come with me.|unless|if=Cambia el sentido: no voy si venís. ; in case=In case es prevenir.|Salvo que: unless.
g form|If you touch that wire, you ___ get a shock. (will / would)|will|Condición real: will.|would=Would es imaginario.
k form|Hurry or you'll be late.|If you ___ be late.|NOT|do not hurry you'll|Or = if not.
f link|Unless you don't apologise, she won't forgive you.|Unless you apologise, she won't forgive you / If you don't apologise, she won't forgive you|Unless ya es negativo.
g time|After we ___ lunch, we'll go for a walk. (have)|have / have had / 've had|After + presente. Vale también have had.
m form|What will you do if they ___ no?|say|will say=Después de if no va will. ; would say=Es una condición real.|If + presente.
g link|I'll lend you the money ___ that you pay me back. (provided / unless)|provided|Provided that.|unless=Unless no lleva that.
f time|She'll wait here until you will come back.|She'll wait here until you come back|Until + presente.
k link|He'll only help us if we pay him.|He won't help us ___ him.|UNLESS|unless we pay|Only if = not unless.
g form|If I see Paul, I ___ tell him. (will)|will / 'll|Resultado: will.
m time|By the time you ___ this, I'll be in Rome.|read|will read=By the time pide presente. ; are reading=El momento de leer, no en curso.|Presente.
k form|Without more practice, they won't win.|If they ___ more, they won't win.|PRACTISE|do not practise / don't practise|If + presente negativo.
g link|I'll write down the address ___ case I forget it.|in|In case.
f form|We won't go if the weather won't improve.|We won't go if the weather doesn't improve|If + presente.
m link|You may stay ___ you're quiet.|as long as|in case=In case es prevenir. ; unless=Diría salvo que estés callado.|Siempre que.
g time|Once you ___ the rules, you'll love the game. (know)|know|Once + presente.
# 15|x-cond2|grammar|Segundo condicional
L Imagina algo irreal o poco probable, ahora o en el futuro.
F if + pasado simple, would / could / might + base
H Ejemplo|Traducción
R _If I had money, I'd travel._|Si tuviera plata, viajaría.
R _If I were you, I'd wait._|Yo en tu lugar esperaría.
R _If she spoke Greek, she could help._|Si hablara griego, podría ayudar.
L _Were_ vale para todas las personas: _if he were here_. _Was_ se oye, pero en el examen usá _were_.
L Variantes: _Unless I had to_, _What if..._, _I wish I knew_, _It's time you left_.
E ~If I would have money, I would travel.~ Después de if no va would: _If I had_.
X El pasado acá no es pasado: _If I knew_ habla de ahora.
T ¿Es verdad hoy? Si no es verdad, un paso atrás en el tiempo: presente → pasado.
C form|If + pasado, would|El _if_ y el _would_ no comparten parte. If → pasado. Resultado → would + base.
C were|If I were you|Consejo con fórmula fija: _If I were you, I'd..._ Con _be_ usá _were_ siempre.
C real|Primero o segundo|¿Puede pasar de verdad? Primero. ¿Es soñar? Segundo.
C wish|Wish y it's time|_I wish_ + pasado = ojalá ahora. La realidad es al revés del verbo.
P Contá en 4 o 5 frases qué haría un personaje con un año libre. Usá if, could, were y wish.
M If Teo had a free year, he would sail around the world. He could visit five continents. If he were braver, he'd leave tomorrow. He wishes he knew more about boats.
K Pasado después de if ; Would o could + base ; Were con be
m form|If I ___ more time, I'd learn to paint.|had|would have=Después de if no va would. ; have=Con I'd va pasado.|If + pasado.
m were|If I ___ you, I'd apologise.|were|am=Es imaginario: were. ; would be=Después de if no va would.|If I were you.
m real|Look at the sky! If it ___, we'll get wet.|rains|rained=Es posible de verdad y hay will. ; would rain=Después de if no va would.|Will: primero.
g form|If she spoke Chinese, she ___ get the job. (will / would)|would|Imaginario: would.
g wish|I wish I ___ how to swim, but I don't. (know)|knew|Wish + pasado.
g form|What would you do if you ___ a ghost? (see)|saw|If + pasado.
f form|If I would be rich, I would buy a boat.|If I were rich, I would buy a boat / If I was rich, I would buy a boat|If + pasado.
f wish|I wish I have a brother.|I wish I had a brother|Wish + pasado.
k were|I advise you to see a doctor.|If I ___ see a doctor.|WERE|were you I'd / were you I would|If I were you.
k form|I can't buy it because I don't have enough money.|If I ___, I'd buy it.|MONEY|had enough money / had the money|If + pasado.
k wish|It's a pity I can't drive.|I ___ drive.|WISH|wish I could / wish I knew how to|Wish + could.
k form|He's so shy that he doesn't speak in public.|If he ___ shy, he'd speak in public.|WERE|were not so|Were not so.
t form|Si tuviera tiempo, viajaría. (sujeto: I; usá had)|If I had time I would travel / I would travel if I had time|If + pasado, would.
t were|Si yo fuera vos, esperaría.|If I were you I would wait / I would wait if I were you / If I was you I would wait|If I were you.
t wish|Ojalá supiera la respuesta. (sujeto: I)|I wish I knew the answer|Wish + pasado.
m form|If we lived nearer, we ___ visit you more often.|would|will=Con lived va would. ; had=Después va visit: would.|Would + base.
g real|If I ever ___ the president, I'd ask her that. (meet)|met|Con I'd: pasado.
k were|You should change your password.|___ I'd change my password.|YOU|If I were you|If I were you.
f form|She would be happier if she would work less.|She would be happier if she worked less|If + pasado.
g wish|It's time you ___ to bed. (go)|went|It's time + pasado.
m wish|I wish he ___ so loudly. It's annoying.|didn't speak|doesn't speak=Wish pide pasado. ; hasn't spoken=Wish pide pasado.|Wish + pasado.
g were|If he ___ taller, he could reach the shelf. (be)|were / was|Imaginario: were.
k real|She doesn't eat meat, so she won't come to the steak house.|She'd come to the steak house ___ meat.|ATE|if she ate|If + pasado.
f real|If I won the lottery, I will buy an island.|If I won the lottery, I would buy an island / If I win the lottery, I will buy an island|Los dos tiempos deben combinar.
g form|He could win if he ___ harder. (train)|trained|If + pasado.
m were|Were I rich, I ___ travel.|would|will=Were I = if I were: would. ; had=Después va travel.|Inversión: were I.
g wish|I wish we ___ live here for ever, but we can't. (can)|could|Wish + could.
k wish|I'm sorry I don't speak French.|I ___ French.|SPOKE|wish I spoke|Wish + pasado.
f were|If I was you, I will call her.|If I were you, I would call her / If I was you, I would call her|Would en el resultado.
m form|If I didn't have this exam, I ___ to the beach.|might go|may go=Con didn't va might o would. ; will go=Imaginario: might.|Might + base.
g form|Where would you live if you ___ choose any country? (can)|could|If + could.
# 15|x-cond3|grammar|Tercer condicional
L Imagina otro pasado. Ya pasó y no se puede cambiar.
F if + had + participio, would / could / might + have + participio
H Ejemplo|Realidad
R _If I had known, I would have come._|No sabía, no fui.
R _If she hadn't run, she'd have missed it._|Corrió, lo alcanzó.
R _We could have won if we'd trained._|No entrenamos, no ganamos.
L _I wish / If only I had studied_ = ojalá hubiera. _Had I known_ = _If I had known_ (formal).
E ~If I would have known.~ Lo correcto: _If I had known._ El would va en la otra parte.
E ~would of~. Suena parecido, pero se escribe _would have_.
X _'d_ puede ser _had_ o _would_: _If I'd_ (had) _known, I'd_ (would) _have come._
T La realidad es al revés: si la frase afirma, no pasó; si niega, pasó.
C form|If + had + participio, would have|Contá: tres piezas en el resultado: _would + have + participio_.
C real|Entender qué pasó|Dalo vuelta: _If I hadn't overslept_ = me quedé dormido.
C wish|Wish, if only e inversión|_Wish / if only_ + had + participio. _Had I known_: se saca el _if_ y se da vuelta.
P Contá en 4 o 5 frases un día que salió mal y cómo podría haber sido. Usá tres terceros condicionales.
M Clara missed her flight. If she hadn't slept so late, she would have caught it. If she had taken a taxi, she might have arrived on time. She wishes she had set two alarms.
K Had + participio con if ; Would have + participio ; Sin would después de if
m form|If I ___ about the party, I would have gone.|had known|would have known=Después de if no va would. ; knew=Es pasado irreal: had.|If + had.
m real|"If he hadn't helped us, we'd have failed." ¿Qué pasó?|He helped us.|He didn't help us.=La negación en el if se da vuelta. ; We failed.=El resultado también se da vuelta.|La realidad es al revés.
m wish|I wish I ___ harder last year.|had studied|studied=Last year es pasado: had. ; would study=El pasado no se cambia con would.|Wish + had.
g form|If they had left earlier, they would ___ caught the bus.|have|Would have + participio.
g form|She would have passed if she had ___ the book. (read)|read|Had + participio.
g wish|If only I ___ listened to you! (auxiliar)|had|If only + had.
f form|If I would have seen you, I would have said hello.|If I had seen you, I would have said hello|If + had.
f form|You should have called. I would of helped you.|You should have called. I would have helped you|Would have.
k form|I didn't call because I lost your number.|If I hadn't ___ would have called.|LOST|lost your number I|If + had, would have.
k real|We got lost because we didn't have a map.|We wouldn't have got lost if ___ a map.|HAD|we had had / we'd had|Had had.
k wish|I regret telling her the secret.|I wish ___ her the secret.|TOLD|I had not told / I hadn't told|Wish + had not.
k wish|If I had known, I would have waited.|___, I would have waited.|HAD|Had I known|Inversión.
t form|Si hubiera sabido, habría venido. (sujeto: I)|If I had known I would have come / I would have come if I had known|Tercero.
t wish|Ojalá hubiera estudiado. (sujeto: I; usá wish)|I wish I had studied|Wish + had.
t form|Podríamos haber ganado. (usá win)|We could have won|Could have.
m form|If it hadn't rained, we ___ a picnic.|would have had|would had=Falta have. ; had had=El resultado lleva would.|Would have had.
g real|I overslept. If I ___ overslept, I'd have been on time. (auxiliar negativo)|hadn't / had not|Al revés: negativo.
k real|He broke his leg, so he didn't play.|He would have played if he ___ his leg.|BROKEN|had not broken / hadn't broken|Al revés: negativo.
f wish|I wish I didn't eat so much last night.|I wish I hadn't eaten so much last night / I wish I had not eaten so much last night|Last night: had not.
g form|They might have ___ if we'd invited them. (come)|come|Come, came, come.
m wish|___ they asked, we would have agreed.|Had|If=Con if falta had. ; Would=No se invierte con would.|Inversión: had they asked.
g form|What would you ___ done in my place?|have|Would have done.
f form|If she had went to bed earlier, she wouldn't have been tired.|If she had gone to bed earlier, she wouldn't have been tired|Participio: gone.
k form|She didn't win because she fell.|If she ___, she would have won.|FALLEN|had not fallen / hadn't fallen|Al revés: negativo.
g wish|I wish you had ___ me the truth. (tell)|told|Had + participio.
m real|"We could have flown." ¿Qué pasó?|We didn't fly.|We flew.=Could have dice que no pasó. ; We will fly.=Habla del pasado.|No pasó.
g form|If I'd had your address, I would have ___ to you. (write)|written|Write, wrote, written.
k real|Thanks to your help, I finished.|Without your help, I ___ finished.|NOT|would not have / could not have|Would not have.
f wish|If only I bought two tickets yesterday!|If only I had bought two tickets yesterday|If only + had.
m form|He ___ arrested if he hadn't run.|would have been|would be have=Orden: would have been. ; had been=El resultado lleva would.|Would have been + participio.
g real|The road was icy, so we crashed. If it had been dry, we ___ have crashed. (negativo)|wouldn't / would not|Al revés: negativo.
# 15|x-condm|grammar|Condicionales mixtos
L Mezclan dos momentos: la condición es de un tiempo y el resultado de otro.
H Mezcla|Forma|Ejemplo
R pasado → ahora|if + had + part., would + base|_If I had slept, I wouldn't be tired now._
R siempre → pasado|if + pasado simple, would have + part.|_If I weren't so shy, I'd have spoken to her._
L Primera: no dormí, entonces ahora estoy cansado. Segunda: soy tímido, por eso ayer no le hablé.
E ~If I had slept, I wouldn't have been tired now.~ Con _now_ va _wouldn't be_.
X No siempre hay _now_ o _today_: el sentido manda. _If he had taken the job, he'd be rich._
T Preguntá "¿cuándo?" dos veces: una por la condición y una por el resultado. Cada una elige su tiempo.
C pastnow|Pasado con efecto ahora|If → tercero (_had done_). Resultado → segundo (_would do_). Buscá _now, today, still_.
C nowpast|Característica con efecto pasado|If → segundo (_were, knew_). Resultado → tercero (_would have done_). Es algo que siempre es así.
C choose|Mixto o puro|Poné una fecha en cada mitad. Mismo tiempo: puro. Distinto: mixto.
P Contá en 4 o 5 frases cómo sería hoy la vida de alguien si una decisión hubiera sido otra.
M If Ema hadn't moved to Lima, she would still live with her parents. If she didn't speak Spanish, she wouldn't have got the job. If she had stayed, she wouldn't know her best friend.
K Al menos un pasado con efecto ahora ; Al menos una característica con efecto pasado
m pastnow|If I had eaten breakfast, I ___ hungry now.|wouldn't be|wouldn't have been=Now pide would + base. ; won't be=Es imaginario.|Efecto ahora.
m nowpast|If she ___ afraid of flying, she would have come with us last year.|weren't|hadn't been=La característica sigue hoy: weren't. ; isn't=Es imaginario.|Siempre así: segundo.
m choose|If I had known, I ___ you yesterday.|would have called|would call=Yesterday es pasado. ; will call=Es imaginario.|Los dos en pasado: tercero.
g pastnow|If they had saved money, they ___ be rich today. (auxiliar)|would / could / might|Efecto hoy: would + base.
g nowpast|If he weren't so lazy, he would ___ finished yesterday.|have|Efecto pasado.
g pastnow|If you had ___ the medicine, you'd feel better now. (take)|taken|Condición pasada.
f pastnow|If I had studied law, I would have been a lawyer now.|If I had studied law, I would be a lawyer now|Now: would be.
f nowpast|If I would speak German, I would have understood the film.|If I spoke German, I would have understood the film|If + pasado.
k pastnow|I didn't sleep, so I'm tired now.|If I had slept, I ___ tired now.|BE|would not be / wouldn't be|Efecto ahora.
k nowpast|He's not brave, so he didn't jump.|If he ___ have jumped.|BRAVE|were brave he would / was brave he would / were brave he'd|Característica: were.
k pastnow|She broke her leg, so she's in hospital.|She wouldn't be in hospital if she ___ her leg.|BROKEN|had not broken / hadn't broken|Condición pasada.
k nowpast|I don't have a car, so I didn't drive there.|If ___ I would have driven there.|HAD|I had a car|Estado general: pasado simple.
t pastnow|Si hubiera dormido, no estaría cansada ahora. (sujeto: I)|If I had slept I would not be tired now / If I had slept I wouldn't be tired now / I would not be tired now if I had slept|Mixto.
t nowpast|Si fuera alta, habría ganado. (sujeto: she)|If she were tall she would have won / If she was tall she would have won / She would have won if she were tall|Mixto.
t choose|Si hubiera tomado el tren, estaría en casa ahora. (sujeto: I; usá take)|If I had taken the train I would be at home now / If I had taken the train I would be home now / I would be at home now if I had taken the train|Pasado con efecto ahora.
m pastnow|If we hadn't missed the plane, we ___ on the beach now.|would be lying|would have lain=Now pide would be. ; will lie=Es imaginario.|Efecto ahora.
g choose|If I were you, I ___ accept the offer. (will / would)|would|Segundo puro.
k pastnow|I didn't learn to cook, so I eat out every day.|If I had learnt to cook, ___ out every day.|EAT|I would not eat / I wouldn't eat|Efecto actual.
f choose|If it had rained last night, the ground would have been wet now.|If it had rained last night, the ground would be wet now|Now: would be.
g nowpast|If I ___ better at maths, I would have passed the test last week. (be)|were / was|Característica.
m nowpast|If he ___ French, he would have got the job in Paris last month.|spoke|speaks=Es imaginario. ; would speak=Después de if no va would.|Característica: pasado.
g pastnow|If she hadn't won that prize, nobody ___ know her today. (auxiliar)|would|Efecto hoy.
k nowpast|I'm not rich, so I didn't buy the house.|I would have bought the house ___ rich.|WERE|if I were|Característica.
f pastnow|If he didn't have that accident in 2010, he would still be a dancer.|If he hadn't had that accident in 2010, he would still be a dancer / If he had not had that accident in 2010, he would still be a dancer|2010: had.
g choose|If you heat water to 100 degrees, it ___. (boil)|boils|Cero.
m choose|If it ___ tomorrow, we'll cancel the match.|rains|rained=Con will va presente. ; had rained=Es futuro.|Primero.
g pastnow|If we'd brought a map, we ___ be lost now. (negativo)|wouldn't / would not|Efecto ahora.
k pastnow|He lost his passport, so he can't travel now.|If he hadn't lost his passport, he ___ now.|TRAVEL|could travel / would be able to travel|Could + base.
f nowpast|If she isn't so honest, she would have lied.|If she weren't so honest, she would have lied / If she wasn't so honest, she would have lied / If she were not so honest, she would have lied|Característica: weren't.
m pastnow|I ___ in Spain now if I had accepted that job.|would be living|would have lived=Now pide would be. ; had lived=El resultado lleva would.|Efecto ahora.
g nowpast|If I didn't love you, I wouldn't have ___ you. (marry)|married|Would have + participio.
`);
