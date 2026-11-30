var B2 = typeof Build !== 'undefined' ? Build : require('./build.js');
B2.load(String.raw`
# 13|u13-space|vocab|Space, place, room, area, location y square
H Palabra|Significado|Ejemplo
R space|espacio libre; cosmos|_a parking space; travel in space_
R place|lugar en general|_a nice place to live_
R room|habitación; espacio suficiente (incontable)|_There's no room in the car._
R area|zona, superficie|_a residential area_
R location|ubicación exacta|_The hotel has a perfect location._
R square|plaza; cuadrado|_the main square; ten square metres_
E ~There isn't place for me.~ Lo correcto: _There isn't room / space for me._
E ~a place to park~ se entiende, pero el lugar marcado es _a parking space_.
X _Room_ sin artículo es espacio. _A room_ es una habitación. _The space_ (cosmos) no lleva the: _in space_.
X _Take place_ es ocurrir. _Take someone's place_ es reemplazar.
T "No hay lugar" → _room / space_. "Lindo lugar" → _place_. "Zona" → _area_.
C room|Room y space: lugar libre|Si podés decir "entra" o "no entra", es _room_ o _space_.
C place|Place: sitio|Es el comodín de "lugar". También _take place_ (ocurrir) e _in place of_ (en vez de).
C area|Area y location|_Area_ es una zona. _Location_ es el punto del mapa o dónde se filma.
C square|Square|Plaza seca rodeada de edificios. Con medidas: _square metres_.
P Describí en 4 o 5 frases una ciudad inventada. Usá las seis palabras.
M Solana is a quiet place by the sea. The hotel has a great location near the main square. It's a tourist area, so there are few parking spaces. My room is small: there's no room for a desk.
K Room sin artículo para espacio ; Area y location distintas ; Square de plaza
W space|/speɪs/|sustantivo|espacio; cosmos|There's a space next to me.|Hay un lugar al lado mío.|a parking space, outer space|Cercana: room|Cosmos: in space, sin the.
W place|/pleɪs/|sustantivo contable y verbo|lugar; colocar|It's a quiet place.|Es un lugar tranquilo.|take place, in place of|Cercana: spot|No es espacio libre.
W room|/ruːm/|sustantivo|habitación; espacio|Is there room for one more?|¿Hay lugar para uno más?|make room for, room for improvement|Cercana: space|De espacio es incontable.
W area|/ˈeəriə/|sustantivo contable|zona, área|We live in a rural area.|Vivimos en una zona rural.|a residential area|Cercana: district|Lleva an: an area.
W location|/ləʊˈkeɪʃn/|sustantivo contable|ubicación|The shop is in a good location.|El local está bien ubicado.|a central location, on location|Relacionada: locate, located|On location: filmado afuera del estudio.
W square|/skweə/|sustantivo y adjetivo|plaza; cuadrado|We met in the main square.|Nos encontramos en la plaza principal.|the main square, square metres|Relacionada: park (con pasto)|Plaza seca.
W spacious|/ˈspeɪʃəs/|adjetivo|amplio|The kitchen is spacious.|La cocina es amplia.|a spacious flat|Opuesta: cramped|De space, con c.
m room|Is there ___ for one more in the car?|room|place=Place no es espacio libre. ; a room=Con a es una habitación.|Espacio: room.
m place|This is the ___ where they met.|place|room for=No es espacio libre. ; space=Space es un hueco o el cosmos.|Sitio: place.
m square|They met in the main ___, near the fountain.|square|place=Place es lugar en general. ; room=Room es habitación.|Plaza: square.
g area|They live in a quiet residential ___. (area / room)|area|Zona: area.
g room|I can't find a parking ___. (space / square)|space|Parking space.
g place|The concert took ___ in a stadium. (place / room)|place|Take place.
f room|There isn't place for my suitcase in the car.|There isn't room for my suitcase in the car / There isn't space for my suitcase in the car / There isn't any room for my suitcase in the car|Espacio libre.
f area|The film was made in location in Morocco.|The film was made on location in Morocco|On location.
k place|The match will be held on Sunday.|The match will ___ on Sunday.|PLACE|take place|Take place.
k room|We moved the sofa so that the piano would fit.|We moved the sofa ___ the piano.|ROOM|to make room for|Make room for.
w room|They bought a ___ flat with huge rooms.|SPACE|spacious|Adjetivo: spacious.
w area|The hotel is in a very central ___.|LOCATE|location|Sustantivo.
t room|¿Hay lugar para una persona más? (usá room)|Is there room for one more person / Is there room for one more / Is there any room for one more person|Room sin artículo.
t place|Es un lugar tranquilo. (usá quiet)|It is a quiet place / It's a quiet place|Place.
t square|Nos encontramos en la plaza principal. (usá meet)|We met in the main square / We met at the main square|Square.
m area|The island is in a tropical ___.|area|square=Square es plaza. ; room=Room es habitación.|Zona: area.
g square|The flat is sixty ___ metres. (medida)|square|Square metres.
k place|He replaced the goalkeeper in the second half.|He ___ place in the second half.|TOOK|took the goalkeeper's|Take someone's place.
f room|She was the first woman to travel in the space.|She was the first woman to travel in space|Cosmos, sin the.
g room|There's no ___ for mistakes here. (room / place)|room|Espacio (figurado).|place=La frase fija es no room for.
m area|The house is in a perfect ___: five minutes from the beach.|location|space=Space es un hueco. ; square=Square es plaza.|Ubicación: location.
g place|Can you put the book back in its ___? (place / space)|place|Su sitio.
w area|The museum is ___ in the old town.|LOCATE|located|Participio: be located.
f place|The wedding will be took place in June.|The wedding will take place in June|Take place va en activa.
k room|The flat doesn't have enough space for a dog.|There ___ for a dog in the flat.|ROOM|is not enough room / isn't enough room|Enough room.
m room|Your essay is good, but there's ___ for improvement.|room|place=La frase fija es room for improvement. ; area=Area es zona.|Room for improvement.
g area|Smoking is not allowed in this ___. (area / location)|area|Zona delimitada.
k place|You can use honey instead of sugar.|You can use honey ___ sugar.|IN|in place of|In place of.
f square|We sat on a bench in the main place and watched the fountain. (plaza)|We sat on a bench in the main square and watched the fountain|Square.
m place|I know a good ___ to eat near here.|place|room=Room es habitación o espacio. ; square=Square es plaza.|Sitio: place.
g room|Please leave a ___ between your name and the date. (space / place)|space|Hueco: space.
# 13|u13-obligation|grammar|Obligación, necesidad y permiso
H Idea|Presente|Pasado
R obligación (la siente quien habla)|_must_|_had to_
R obligación (regla de afuera)|_have to_|_had to_
R prohibición|_mustn't, can't, not be allowed to_|_couldn't, wasn't allowed to_
R no hace falta|_don't have to, don't need to, needn't_|_didn't have to, didn't need to_
R se hizo y no hacía falta|–|_needn't have + participio_
R permiso|_can, may, be allowed to_|_could, was allowed to_
R consejo|_should, ought to_|_should have + participio_
R debería (acordado)|_be supposed to_|_was supposed to_
L _Let somebody do_ = _allow somebody to do_. _Make somebody do_ = obligar.
E ~You mustn't pay~ para "no hace falta". Lo correcto: _You don't have to pay._
E ~I must to go.~ Must va sin to.
X Permiso puntual en el pasado: _I was allowed to leave early_ (no ~I could leave~).
X _Didn't need to_: no hacía falta, quizás no se hizo. _Needn't have_: se hizo al pedo.
T _Mustn't_ = peligro, no. _Don't have to_ = opcional.
C oblig|Must y have to|Si hay cartel, jefe o ley: _have to_. Si lo siente quien habla: _must_. En pasado y futuro, solo _have to_.
C mustnt|Mustn't o don't have to|Preguntate si hay castigo. Sí: _mustn't_. No pasa nada: _don't have to_.
C permit|Permiso|_Let_ + base. _Allow_ + to. En pasiva solo _be allowed to_.
C should|Consejo, supposed to y needn't have|_Should have_: no se hizo. _Needn't have_: se hizo de más. _Be supposed to_: es lo acordado.
P Escribí en 4 o 5 frases las reglas de un hotel inventado. Usá have to, mustn't, don't have to, be allowed to y should.
M Guests have to leave their keys at the desk. You mustn't smoke in the rooms. You don't have to make your bed. Dogs are allowed to sleep in the garden. You should book dinner before six.
K Mustn't y don't have to distintos ; Be allowed to ; Should
m mustnt|It's free. You ___ pay.|don't have to|mustn't=Prohibiría pagar. ; must=Es gratis.|No hace falta.
m oblig|Last year we ___ wear a uniform.|had to|must=Must no tiene pasado. ; have to=Es pasado.|Pasado: had to.
m permit|My parents let me ___ up late.|stay|to stay=Let va sin to. ; staying=Let pide base.|Let + base.
g permit|We weren't ___ to use our phones during the test. (allow)|allowed|Be allowed to.
g should|You look tired. You ___ go to bed. (consejo, una palabra)|should|Consejo.
g mustnt|You ___ touch that wire: it's dangerous! (prohibición, una palabra)|mustn't / can't / cannot / shouldn't|Prohibición.|needn't=Needn't es que no hace falta.
f mustnt|Tomorrow is Sunday, so you mustn't get up early: you can sleep until noon.|Tomorrow is Sunday, so you don't have to get up early: you can sleep until noon / Tomorrow is Sunday, so you needn't get up early: you can sleep until noon / Tomorrow is Sunday, so you don't need to get up early: you can sleep until noon|No hace falta.
f oblig|I must to finish this today.|I must finish this today / I have to finish this today|Must sin to.
k permit|They didn't let us take photos.|We ___ take photos.|ALLOWED|were not allowed to / weren't allowed to|Be allowed to.
k mustnt|It isn't necessary to book.|You ___ book.|HAVE|do not have to / don't have to|Don't have to.
k should|It was a mistake not to tell her.|You ___ her.|TOLD|should have told / ought to have told|Should have.
k should|It wasn't necessary for you to bring food, but you did.|You ___ food.|BROUGHT|need not have brought / needn't have brought|Needn't have.
t oblig|Tuvimos que esperar.|We had to wait|Had to.
t mustnt|No hace falta que pagues. (usá have)|You do not have to pay / You don't have to pay|Don't have to.
t permit|No nos permitieron entrar. (pasiva con allow; sujeto: we)|We were not allowed to enter / We were not allowed to go in / We weren't allowed to come in / We were not allowed in|Be allowed to.
m should|You ___ have bought milk: we already had plenty.|needn't|mustn't=Mustn't have no se usa así. ; couldn't=Couldn't have dice imposible.|Se hizo de más: needn't have.
g oblig|In Britain you ___ to drive on the left. (have)|have|Ley: have to.
k oblig|They forced me to apologise.|I ___ apologise.|MADE|was made to|Be made to.
f permit|She doesn't allow us smoke here.|She doesn't allow us to smoke here / She doesn't let us smoke here|Allow + to.
g should|We were ___ to meet at six, but he didn't come. (suppose)|supposed|Be supposed to.
m oblig|You ___ have a licence to drive a car: it's the law.|have to|should=Should es consejo. ; might=Might es posibilidad.|Ley: have to.
g mustnt|We've got plenty of time. We ___ hurry. (no hace falta, una palabra)|needn't|No hace falta.|mustn't=Prohibiría apurarse.
k permit|My boss allowed me to leave early.|My boss ___ early.|LET|let me leave|Let + base.
f should|You should to see a doctor.|You should see a doctor / You ought to see a doctor|Should sin to.
g permit|Are visitors ___ to park here? (allow)|allowed|Be allowed to.
m permit|I ___ leave early yesterday because I had finished.|was allowed to|could be=No es permiso. ; must=Must no va en pasado.|Permiso puntual pasado.
g should|I should have ___ to you. You were right. (listen)|listened|Should have + participio.
k should|You're expected to wear a tie.|You ___ wear a tie.|SUPPOSED|are supposed to|Be supposed to.
f oblig|Yesterday I must go to the dentist.|Yesterday I had to go to the dentist|Pasado: had to.
m mustnt|You ___ tell anyone: it's a secret!|mustn't|don't have to=Sería opcional. ; needn't=Sería opcional.|Prohibición.
g oblig|If we miss the bus, we'll ___ to walk. (have)|have|Will have to.
# 13|u13-causative|grammar|Causativo: have / get something done
L Cuando otra persona hace el trabajo por vos.
F have / get + objeto + participio
H Ejemplo|Traducción
R _I cut my hair._|Me corto el pelo (yo).
R _I have my hair cut._|Me corto el pelo (en la peluquería).
R _She's having her car repaired._|Le están arreglando el auto.
R _We got the roof mended._|Hicimos arreglar el techo.
R _He had his phone stolen._|Le robaron el teléfono.
L También con persona: _have somebody do_ / _get somebody to do_.
E ~I had cut my hair.~ Es otra cosa (había cortado). Lo correcto: _I had my hair cut._
E ~I got him fix it.~ Get con persona lleva to: _I got him to fix it._
X Para algo malo que te pasa va _have_: _She had her bag stolen._
T El objeto va en el medio: have + COSA + participio. Conjugá solo el _have_.
C form|Orden y forma|Have/get conjugado, después la cosa, después el participio. La cosa siempre en el medio.
C tense|Tiempos del causativo|El tiempo lo lleva _have_: _is having, has had, will have, had to have_.
C person|Con persona|_Have_ + persona + base. _Get_ + persona + to.
C bad|Algo malo que te pasa|_Have_ + cosa + participio, sin querer: _had his nose broken_.
P Contá en 4 o 5 frases cómo alguien prepara una casa vieja para vivir. Usá have y get causativos.
M Elsa is having her house painted this week. She has already had the windows changed. She got her brother to fix the door. Tomorrow she'll get the garden cleaned. Last month she had her ladder stolen.
K Cosa en el medio ; Participio ; Get + persona + to
m form|I'm going to the hairdresser's to ___.|have my hair cut|have cut my hair=El orden cambia el sentido. ; have my hair to cut=Falta el participio.|Have + cosa + participio.
m person|I got my brother ___ me.|to help|help=Get lleva to. ; helped=Con persona activa va to.|Get + persona + to.
m bad|She had her bag ___ on the train.|stolen|stole=Va participio. ; to steal=Va participio.|Have + cosa + participio.
g form|We had the house ___ last summer. (paint)|painted|Participio.
g tense|She's ___ her car repaired at the moment. (have)|having / getting|Presente continuo.
g person|The teacher had us ___ the poem. (learn)|learn|Have + persona + base.
f form|I had cut my hair at the salon yesterday.|I had my hair cut at the salon yesterday / I got my hair cut at the salon yesterday|Cosa en el medio.
f person|Can you get someone help us?|Can you get someone to help us|Get + persona + to.
k form|A mechanic repairs his car every year.|He ___ every year.|HAS|has his car repaired|Have + cosa + participio.
k bad|Somebody stole Tina's phone.|Tina ___.|HAD|had her phone stolen|Algo malo: have.
k tense|A dentist is going to take out my tooth.|I'm going ___ out.|HAVE|to have my tooth taken / to have a tooth taken|To have + cosa + participio.
k person|I persuaded Max to drive us there.|I ___ us there.|GOT|got Max to drive|Get + persona + to.
t form|Me corté el pelo en la peluquería. (usá have; at the hairdresser's)|I had my hair cut at the hairdresser's|Have + cosa + participio.
t bad|Le robaron el teléfono a él. (usá have, pasado)|He had his phone stolen / He has had his phone stolen|Algo malo.
t tense|Ella está haciendo pintar su casa. (usá have)|She is having her house painted / She's having her house painted / She is having her home painted|Presente continuo.
m tense|I must ___ before the trip.|have my passport renewed|have renewed my passport=Cambia el sentido y el orden. ; have my passport renew=Falta el participio.|Must have + cosa + participio.
g form|Where did you get your photo ___? (take)|taken|Participio.
k tense|A painter has just painted our kitchen.|We have just ___.|HAD|had our kitchen painted|Have had + cosa + participio.
f bad|He had broken his nose by a rival player.|He had his nose broken by a rival player|Cosa en el medio.
g person|How did you get the baby ___ sleeping? (stop)|to stop|Get + persona + to.
m form|We ___ every month.|have the windows cleaned|have cleaned the windows=Diría que limpiamos nosotros. ; have the windows clean=Falta el participio.|Have + cosa + participio.
g tense|She will have the dress ___ by Friday. (finish)|finished|Participio.
k form|Someone delivers their shopping.|They ___.|GET|get their shopping delivered|Get + cosa + participio.
f tense|I'm have my computer fixed.|I'm having my computer fixed / I have my computer fixed|Presente continuo.
g bad|They had their windows ___ in the storm. (break)|broken|Participio.
m person|I'll have the waiter ___ us the menu.|bring|to bring=Have con persona va sin to. ; brought=Con persona activa va base.|Have + persona + base.
g form|You should get your eyes ___. (test)|tested|Participio.
k bad|Her application was rejected.|She ___ rejected.|APPLICATION|had her application|Algo malo.
f form|They want to have their roof mend.|They want to have their roof mended|Participio.
m tense|He ___ when I called.|was having his portrait painted|was having painted his portrait=La cosa va en el medio. ; had painting his portrait=Forma incorrecta.|Pasado continuo.
g person|I got the plumber ___ the pipe. (fix)|to fix|Get + persona + to.
`);
