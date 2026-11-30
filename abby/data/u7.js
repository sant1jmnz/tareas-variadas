var B2 = typeof Build !== 'undefined' ? Build : require('./build.js');
B2.load(String.raw`
# 7|u7-adventure|vocab|Verbos y actividades de aventura
L Cada deporte pide su verbo. Estos son los que más se usan.
H Verbo|Con|Ejemplo
R go|actividades en -ing|_go climbing, go skydiving, go surfing_
R do|artes marciales, gimnasia, general|_do karate, do yoga, do sport_
R play|juegos con pelota o reglas|_play tennis, play chess_
R take|riesgo, fotos, parte|_take risks, take part in_
R face / meet|desafíos|_face a challenge, meet a challenge_
R break / set|récords|_break a record, set a record_
R win / beat|partido o premio / rival|_win a race, beat a rival_
E ~win the other team~. Se gana un partido (_win_), y se le gana a alguien (_beat_).
E ~make sport~. Lo correcto: _do sport_.
X _Go_ no va con juegos: ~go tennis~. Pero sí _go bowling_, que termina en -ing.
T ¿Termina en -ing? _Go_. ¿Se juega contra alguien? _Play_. ¿Es entrenamiento? _Do_.
C gdp|Go, do y play|-ing → _go_. Juego → _play_. Entrenamiento o arte marcial → _do_.
C risk|Take, face, overcome|_Take_ a risk (te animás). _Face_ a challenge (lo enfrentás). _Overcome_ a fear (lo superás).
C win|Win, beat, break y set|_Win_ + premio o partido. _Beat_ + persona o equipo. _Break_ + récord viejo. _Set_ + récord nuevo.
C act|Nombres de actividades|Mirá dónde pasan. Aire: _skydiving, paragliding_. Agua: _rafting, scuba diving_. Montaña: _climbing, trekking_.
P Contá en 4 o 5 frases la aventura de un personaje inventado. Usá go, take, face y break o beat.
M Sofia decided to go rafting in Mendoza. She took a risk, because she couldn't swim well. She faced her fear and the team beat their rivals. They even broke the local record.
K Go + -ing ; Take risks o take part ; Win y beat bien usados
W take part in|/teɪk ˈpɑːt ɪn/|expresión verbal|participar en|Forty runners took part in the race.|Cuarenta corredores participaron de la carrera.|take part in a competition|Cercana: participate in|Lleva in.
W take a risk|/teɪk ə ˈrɪsk/|expresión verbal|arriesgarse|He took a risk and jumped.|Se arriesgó y saltó.|take risks, run a risk|Opuesta: play safe|No es make a risk.
W face a challenge|/feɪs ə ˈtʃælɪndʒ/|expresión verbal|enfrentar un desafío|The climbers faced a huge challenge.|Los escaladores enfrentaron un gran desafío.|face a difficult challenge|Cercana: meet a challenge|Face no lleva preposición.
W overcome|/ˌəʊvəˈkʌm/|verbo|superar|She overcame her fear of heights.|Superó su miedo a las alturas.|overcome a fear, overcome a problem|Cercana: get over|Overcome, overcame, overcome.
W beat|/biːt/|verbo|ganarle a; derrotar|They beat us 3-1.|Nos ganaron 3 a 1.|beat a rival, beat a team|Cercana: defeat|Beat, beat, beaten. Con premio va win.
W break a record|/breɪk ə ˈrekɔːd/|expresión verbal|batir un récord|She broke the world record.|Batió el récord mundial.|break a world record|Relacionada: set a record|Sustantivo REcord; verbo reCORD.
W skydiving|/ˈskaɪdaɪvɪŋ/|sustantivo incontable|paracaidismo|They went skydiving in May.|Hicieron paracaidismo en mayo.|go skydiving|Relacionada: parachute|Va con go.
W white-water rafting|/ˌwaɪt wɔːtə ˈrɑːftɪŋ/|sustantivo incontable|rafting|We went white-water rafting.|Hicimos rafting.|go white-water rafting|Relacionada: kayaking|White-water son los rápidos.
W scuba diving|/ˈskuːbə daɪvɪŋ/|sustantivo incontable|buceo con tanque|He goes scuba diving in Brazil.|Bucea en Brasil.|go scuba diving|Cercana: snorkelling (sin tanque)|Va con go.
W abseiling|/ˈæbseɪlɪŋ/|sustantivo incontable|rapel|Abseiling needs a strong rope.|El rapel necesita una soga fuerte.|go abseiling|EE. UU.: rappelling|Es bajar con soga.
m gdp|We ___ climbing every summer.|go|do=Las actividades en -ing van con go. ; play=Play va con juegos.|Go + -ing.
m win|They ___ the other team by two points.|beat|won=Win va con el partido o premio. ; earned=Earn es ganar dinero.|A un rival: beat.
p act|skydiving=saltar de un avión ; abseiling=bajar con soga ; scuba diving=nadar con tanque ; white-water rafting=bajar rápidos en bote|Actividades y lo que se hace.
g gdp|My cousin ___ karate twice a week. (do / go / play)|does|Arte marcial: do.|goes=Karate no es -ing. ; plays=No es un juego.
g risk|He's a careful man: he never ___ risks. (take)|takes|Take risks, tercera persona.
g win|She ran so fast that she ___ the world record. (superó el anterior: break)|broke|Break a record.
f gdp|I make a lot of sport.|I do a lot of sport|Do sport.
f win|Our team won the champions.|Our team beat the champions|A un rival: beat.
k risk|Three hundred people participated in the marathon.|Three hundred people ___ the marathon.|PART|took part in|Take part in.
k risk|She's no longer afraid of flying.|She has ___ of flying.|OVERCOME|overcome her fear|Overcome a fear.
w act|He's a professional ___. He goes up Everest every year.|CLIMB|climber|Persona: -er.
w risk|Skydiving can be a ___ activity.|RISK|risky|Adjetivo: risky.
t gdp|Fuimos a escalar. (usá go)|We went climbing|Go climbing.
t risk|Él se arriesgó. (usá take)|He took a risk|Take a risk.
t win|Nos ganaron 3 a 1. (sujeto: they)|They beat us 3-1 / They beat us three one|Beat + rival.
m gdp|They ___ chess after lunch.|play|do=Chess es un juego. ; go=No es -ing.|Juego: play.
g win|Who ___ the race yesterday? (win / beat)|won|Carrera: win.|beat=Beat va con un rival.
k risk|You shouldn't do anything dangerous.|You shouldn't ___ risks.|ANY|take any|Take risks.
f gdp|Let's do surfing this weekend.|Let's go surfing this weekend|Go + -ing.
w win|The ___ of the race received a medal.|WIN|winner / winners|Persona: winner.
m risk|The team will ___ a difficult challenge.|face|face to=Face no lleva preposición. ; do=No se dice do a challenge.|Face a challenge.
g gdp|She ___ scuba diving last July. (go)|went|Go, en pasado.
k win|We lost to them in the final.|They ___ the final.|US|beat us in|Beat somebody.
f risk|I took part on a competition.|I took part in a competition|Take part in.
w risk|It was a ___ climb, but they enjoyed it.|CHALLENGE|challenging|Adjetivo: desafiante.|challenged=-ed es quien lo siente.
m win|He ___ a new world record: nobody had ever jumped so high.|set|beat=Beat a new record no va: el nuevo se establece. ; won=Un récord no se gana con win.|Récord nuevo: set.
g act|You need a parachute to go ___. (caer desde un avión)|skydiving / parachuting|Del avión con paracaídas.
f win|They win us every year.|They beat us every year|A un rival: beat.
k risk|Taking part in the race was dangerous for him.|He took ___ taking part in the race.|RISK|a risk by / a risk in / a big risk by|Take a risk by + -ing.
m gdp|She ___ yoga before breakfast.|does|goes=Yoga no es -ing. ; plays=No es un juego.|Entrenamiento: do.
w act|The trip was full of ___ and danger.|EXCITE|excitement|Sustantivo después de of.
# 7|u7-look|vocab|Look, see y watch
F see = percibir con la vista / look (at) = dirigir la vista / watch = mirar algo que se mueve o pasa
H Verbo|Ejemplo|Traducción
R see|_I can see the sea from here._|Desde acá veo el mar.
R look at|_Look at this photo._|Mirá esta foto.
R watch|_We watched the match._|Miramos el partido.
L _See_ también es entender (_I see_), visitar (_see a doctor_) y ver una película u obra en el cine.
L Con verbo detrás: _I saw him cross the road_ (lo vi entero) / _I saw him crossing_ (estaba en medio).
E ~Look me!~ Falta _at_: _Look at me!_
E ~I'm seeing a bird.~ De percepción no va en continuous: _I can see a bird._
X _I'm seeing the dentist at five_ sí va: ahí es una cita.
X _Look + adjetivo_ es "parecer": _You look tired._ No lleva at.
T _See_ pasa solo. _Look_ lo decidís. _Watch_ lleva tiempo.
C see|See: percibir|No hace falta esfuerzo: los ojos abiertos alcanzan. Suele ir con _can_.
C look|Look at: dirigir la mirada|Imaginá un dedo que señala: _look <b>at</b>_. Sin objeto no lleva at: _Look!_
C watch|Watch: seguir algo que pasa|Si se mueve, cambia o dura (partido, tele, chicos jugando), es _watch_.
C pv|Frases con look, see y watch|_Look for_ buscar, _look after_ cuidar, _look like_ parecerse. _See off_ despedir. _Watch out_ cuidado.
P Describí en 4 o 5 frases lo que alguien hizo en un parque. Usá look at, see y watch.
M From the bench, Leo could see the whole lake. He watched two ducks for a while. Then he looked at his phone. When he looked up, he saw a child falling off a bike.
K Look at con objeto ; See para percibir ; Watch para algo que pasa
W see|/siː/|verbo|ver|Can you see that star?|¿Ves esa estrella?|see a film, see a doctor|Cercana: notice|See, saw, seen. De percepción no va en -ing.
W look at|/lʊk æt/|verbo con preposición|mirar|Look at the board, please.|Miren el pizarrón, por favor.|look at a photo|Cercana: stare at|Sin objeto no lleva at.
W watch|/wɒtʃ/|verbo|mirar (algo que pasa)|We watched the sunset.|Miramos el atardecer.|watch TV, watch a match|Cercana: observe|Watch out es "cuidado".
W stare at|/steə æt/|verbo con preposición|mirar fijo|Don't stare at people.|No mires fijo a la gente.|stare at somebody|Cercana: gaze at|Suele ser descortés.
W glance at|/ɡlɑːns æt/|verbo con preposición|echar un vistazo|She glanced at her watch.|Echó un vistazo al reloj.|glance at, take a glance|Opuesta: stare at|Es rápido.
W notice|/ˈnəʊtɪs/|verbo|darse cuenta, notar|I noticed a strange smell.|Noté un olor raro.|notice that|Cercana: realise|No es noticia (news).
W look forward to|/lʊk ˈfɔːwəd tə/|phrasal verb|esperar con ganas|I'm looking forward to seeing you.|Tengo ganas de verte.|look forward to + -ing|Cercana: be excited about|To es preposición: pide -ing.
m look|___ at this photo!|Look|See=See no lleva at. ; Watch=Watch no lleva at.|Look at.
m watch|We ___ the match on TV last night.|watched|looked=Look pide at, y acá se sigue algo. ; looked at=Un partido se sigue: watch.|Algo que pasa: watch.
m see|It's so dark that I can't ___ anything.|see|look=Look es dirigir la vista. ; watch=Watch es seguir algo.|Percibir: see.
g look|Why are you looking ___ me like that?|at|Look at.
g watch|She sat in the park and ___ the children playing for an hour. (watch / see / look: pasado)|watched|Siguió la acción durante una hora.|looked=Falta at, y además se sigue la acción. ; saw=Durante una hora, con atención: watch.
g pv|I'm looking ___ my keys. I can't find them anywhere.|for|Look for: buscar.
f look|Look me when I'm talking to you.|Look at me when I'm talking to you|Look at.
f see|I'm seeing a rainbow over there!|I can see a rainbow over there / I see a rainbow over there|Percepción: sin continuous.
k pv|I can't wait to see you.|I'm looking ___ you.|FORWARD|forward to seeing|Look forward to + -ing.
k pv|My grandmother takes care of my dog.|My grandmother ___ dog.|AFTER|looks after my|Look after.
g look|You ___ tired. Are you OK? (look / see / watch)|look|Look + adjetivo: parecer.
k pv|Be careful!|Watch ___ bus!|THE|out for the|Watch out for.
t look|Mirá esta foto.|Look at this photo / Look at this picture|Look at.
t watch|Miramos el partido.|We watched the match / We watched the game|Watch.
t see|Desde acá veo el mar. (usá can)|I can see the sea from here / From here I can see the sea|Percepción: can see.
m see|I haven't ___ that film yet. Is it still on at the cinema?|seen|looked=Look pide at y no va con films. ; looked at=Un film no se "look at".|See a film en el cine.
g watch|Can you ___ my bag for a minute? (vigilar)|watch / guard / mind|Vigilar: watch.
f pv|I look forward to meet you.|I look forward to meeting you|To + -ing.
k pv|He resembles his father.|He ___ his father.|LOOKS|looks like / looks just like / looks a lot like|Look like.
g see|You should ___ a doctor about that cough. (see / look / watch)|see|See a doctor.
m look|She ___ quickly at her watch.|glanced|watched=Watch no lleva at. ; saw=See no lleva at.|Vistazo: glance at.
g watch|Do you ___ a lot of TV? (look / watch)|watch|Watch TV.|look=Falta at, y con TV va watch.
f look|Don't stare to people.|Don't stare at people|Stare at.
k see|He was crossing the road when I saw him.|I saw ___ the road.|HIM|him crossing|See + persona + -ing: en medio.
g see|Oh, I ___. Now I understand.|see|I see: entiendo.
m watch|___ out! There's a car coming.|Watch|See=No existe see out con ese sentido. ; Stare=No existe stare out así.|Watch out.
g pv|I look forward to ___ from you soon. (hear)|hearing|To + -ing.
f see|I looked a strange bird in the garden this morning. (la vio de casualidad)|I saw a strange bird in the garden this morning|Percibir sin buscar: see.
k pv|We went to the airport to say goodbye to her.|We went to the airport to ___ off.|SEE|see her|See somebody off.
m look|She looked ___ when she got the news.|sad|sadly=Look de parecer pide adjetivo. ; at sad=Look + adjetivo, sin at.|Look + adjetivo.
g look|We ___ at the map for a moment, but we were still lost. (look: pasado)|looked|Look at.
# 7|u7-listen|vocab|Listen y hear
F hear = percibir un sonido / listen (to) = prestar atención
H Verbo|Ejemplo|Traducción
R hear|_I heard a noise._|Oí un ruido.
R listen to|_I listen to music._|Escucho música.
R listen (sin objeto)|_Listen! Someone's coming._|¡Escuchá! Viene alguien.
L _Hear of_ = saber que existe. _Hear about_ = enterarse. _Hear from_ = recibir noticias.
L _I can hear music_ para lo que suena ahora. _I hear (that) you've moved_: "me enteré de que".
E ~I listen music.~ Falta _to_: _I listen to music._
E ~I'm hearing a noise.~ Lo correcto: _I can hear a noise._
X En un recital vale _hear_: _We heard her sing live_.
T _Hear_ entra solo. _Listen to_ lo elegís.
C hear|Hear: percibir|Aunque no quieras, entra por el oído. Suele ir con _can_.
C listen|Listen to: atención|Siempre _to_ si nombrás qué. Si no nombrás nada, sin _to_.
C prep|Hear of, about y from|_From_ + quien te escribe. _About_ + la noticia. _Of_ + existencia.
P Contá en 4 o 5 frases una noche con ruidos. Usá hear, listen to y hear from o about.
M Rita was listening to music when she heard a strange noise. She turned it off and listened. She could hear footsteps. She phoned her brother, but she hadn't heard from him for days.
K Listen to con objeto ; Can hear o heard para percibir ; Una frase con hear from, of o about
W hear|/hɪə/|verbo|oír|Can you hear me?|¿Me oís?|hear a noise, hear from|Relacionada: hearing|Hear, heard, heard /hɜːd/.
W listen to|/ˈlɪsn tə/|verbo con preposición|escuchar|She listens to podcasts.|Escucha podcasts.|listen to music, listen carefully|Relacionada: listener|La t no suena.
W hear from|/hɪə frɒm/|verbo con preposición|tener noticias de|Have you heard from Pia?|¿Tuviste noticias de Pia?|hear from somebody|Cercana: be in touch|Es noticia que manda esa persona.
W hear of|/hɪə əv/|verbo con preposición|saber que existe|I've never heard of that band.|Nunca oí hablar de esa banda.|never hear of|Cercana: know of|Hear about es enterarse de una noticia.
W sound|/saʊnd/|verbo y sustantivo|sonar; sonido|That sounds great.|Suena genial.|sound like, make a sound|Relacionada: noise|Sound + adjetivo: sounds good.
W noise|/nɔɪz/|sustantivo|ruido|Don't make so much noise.|No hagas tanto ruido.|make a noise, loud noise|Relacionada: noisy|Se dice make, no do.
m listen|I love ___ to music.|listening|hearing=Hear no lleva to. ; sounding=Sound es sonar.|Listen to.
m hear|Did you ___ that noise?|hear|listen=Listen pide to y es prestar atención. ; sound=Sound es sonar.|Percibir: hear.
m prep|Have you heard ___ Tom? He promised to write.|from|of=Of es saber que existe. ; at=No existe hear at.|Noticias de alguien: from.
g listen|She never listens ___ my advice.|to|Listen to.
g hear|Speak up! I can't ___ you. (hear / listen)|hear|Percibir.|listen=Listen pide to, y acá es percibir.
g prep|I've never heard ___ that singer. Is she famous?|of|Existencia: of.
f listen|My brother listens rock music all day.|My brother listens to rock music all day|Listen to.
f hear|I'm hearing a strange noise now.|I can hear a strange noise now / I hear a strange noise now|Percepción sin continuous.
k prep|Pat hasn't written to me for months.|I ___ Pat for months.|HEARD|have not heard from / haven't heard from|Hear from.
k listen|Pay attention to what I'm saying.|Listen ___ saying.|TO|to what I am / to what I'm|Listen to what.
w listen|The radio show has a million ___.|LISTEN|listeners|Personas, plural.
w hear|He has lost his sense of ___.|HEAR|hearing|El sentido: hearing.
t listen|Escucho música. (hábito)|I listen to music|Listen to.
t hear|Oí un ruido. (usá a noise)|I heard a noise|Hear.
t prep|Nunca oí hablar de esa banda. (usá have)|I have never heard of that band / I've never heard of that band|Hear of.
m hear|We could ___ the neighbours arguing through the wall.|hear|listen=Falta to, y no era a propósito. ; sound=Sound es sonar.|Percibir.
g listen|___ ! Someone's at the door. (listen / hear)|Listen|Sin objeto, pedir atención.|hear=Para pedir atención va listen.
k prep|What news have you had from Lucy?|Have you ___ Lucy?|HEARD|heard from|Hear from.
f prep|I look forward to hearing of you soon.|I look forward to hearing from you soon|Recibir respuesta: from.
w hear|The street was too ___ to sleep.|NOISE|noisy|Adjetivo: noisy.
m listen|I was ___ to the radio when you rang.|listening|hearing=Hear no lleva to. ; listened=Con was va -ing.|Listen to.
g prep|Have you heard ___ the accident on Main Street?|about / of|Noticia: about (también of).
f hear|Can you listen that bird?|Can you hear that bird / Can you listen to that bird|Percibir: hear. Con atención: listen to.
k hear|She was singing when I heard her.|I heard ___.|HER|her singing|Hear + persona + -ing.
g hear|That idea ___ great. Let's do it! (sound)|sounds|Sound + adjetivo.
m prep|Who? I've never heard ___ him.|of|from=From es recibir noticias. ; to=No existe hear to.|Existencia: of.
g listen|You should listen more ___ . (careful)|carefully|Adverbio con listen.|careful=Listen pide adverbio.
k prep|Does anyone know that company?|Has anyone ___ that company?|HEARD|heard of / ever heard of|Hear of.
f listen|Please listen me. This is important.|Please listen to me. This is important|Listen to + objeto.
m hear|I ___ that you've moved house. Congratulations!|hear|listen=Enterarse es hear. ; sound=Sound es sonar.|I hear that: me enteré.
g hear|Suddenly we ___ a loud bang. (hear)|heard|Hear, heard.
# 7|u7-inf|grammar|Infinitivo y -ing
L Lo que decide es la palabra de adelante.
H Va|Después de|Ejemplo
R to + inf.|_want, hope, decide, agree, refuse, manage, offer, promise, learn, afford_|_He refused to pay._
R to + inf.|adjetivos; propósito|_It's easy to use. I came to help._
R -ing|_enjoy, mind, avoid, finish, suggest, deny, admit, keep, practise, risk, imagine_|_She avoids driving._
R -ing|preposiciones; sujeto|_good at cooking; Swimming is healthy._
R -ing|_can't help, it's no use, it's worth, be used to, look forward to_|_It's worth seeing._
R inf. sin to|modales, _let, make, had better, would rather_|_They made me wait._
H Cambia el sentido|+ to|+ -ing
R remember / forget|_Remember to lock it_ (tarea)|_I remember locking it_ (recuerdo)
R stop|_stopped to smoke_ (para fumar)|_stopped smoking_ (dejó)
R try|_tried to open it_ (esfuerzo)|_try pushing it_ (probá)
R regret|_regret to say_ (lamento)|_regret saying_ (me arrepiento)
R mean|_meant to call_ (intención)|_it means waiting_ (implica)
R need|_need to clean_|_needs cleaning_ (pasivo)
E ~I enjoy to read.~ Lo correcto: _I enjoy reading._ ~She suggested to go~: _She suggested going._
X _Make_ en pasiva recupera el to: _I was made to wait._ Después de _to_ preposición va -ing: _used to driving_.
T -ing mira atrás o en general. _To_ mira adelante, a algo que falta hacer.
C to|Verbos con to|Casi todos miran al futuro: querer, esperar, decidir, prometer. Falta hacerlo: _to_.
C ing|Verbos y frases con -ing|Memorizá el grupo con una frase: _I enjoy, avoid and don't mind cooking_. Con preposición, siempre -ing.
C bare|Infinitivo sin to|_Make, let, had better, would rather_ y modales: verbo pelado.
C change|Verbos que cambian|_To_ = después (tarea pendiente). _-ing_ = antes o actividad.
P Contá en 4 o 5 frases cómo alguien intentó cambiar un hábito. Usá stop, try, manage, avoid y remember.
M Ivan wanted to stop eating sweets. He tried drinking tea instead. At first he avoided going to the shop. He managed to last a month. He still remembers eating that last chocolate.
K To después de want, manage ; -ing después de avoid ; Un verbo que cambia bien usado
m to|She decided ___ early.|to leave|leaving=Decide pide to. ; leave=Falta to.|Decide to.
m ing|Do you mind ___ the window?|opening|to open=Mind pide -ing. ; open=Mind pide -ing.|Mind + -ing.
m bare|They made us ___ for an hour.|wait|to wait=Make activo va sin to. ; waiting=Make pide infinitivo sin to.|Make + base.
g to|He refused ___ the bill. (pay)|to pay|Refuse to.
g ing|I'm not very good at ___ names. (remember)|remembering|Preposición + -ing.
g change|I must remember ___ the dog tonight. (feed)|to feed|Tarea pendiente: to.|feeding=-ing sería un recuerdo.
f ing|She suggested to take a taxi.|She suggested taking a taxi / She suggested that we take a taxi / She suggested that we should take a taxi|Suggest + -ing.
f bare|You had better to see a doctor.|You had better see a doctor|Had better + base.
k ing|It isn't difficult for me to get up early; I do it every day.|I'm ___ up early.|USED|used to getting|Be used to + -ing.
k change|He doesn't smoke any more.|He has ___.|STOPPED|stopped smoking|Stop + -ing: dejar.
k bare|My parents don't allow me to drive.|My parents don't ___.|LET|let me drive|Let + base.
k to|In the end I was able to open the jar.|In the end I ___ the jar.|MANAGED|managed to open|Manage to.
t ing|Ella disfruta leer. (usá enjoy)|She enjoys reading|Enjoy + -ing.
t to|Él se negó a pagar. (usá refuse)|He refused to pay|Refuse to.
t change|Él dejó de fumar. (usá stop)|He stopped smoking / He has stopped smoking|Stop + -ing.
m change|On the way home we stopped ___ petrol.|to buy|buying=Stop buying sería dejar de comprar. ; buy=Falta to.|Propósito: to.
g ing|It's no use ___ about it now. (cry)|crying|It's no use + -ing.
k ing|I'd like to see you very soon.|I'm looking forward ___ you very soon.|SEEING|to seeing|Look forward to + -ing.
f to|We can't afford buying a new car.|We can't afford to buy a new car|Afford to.
g bare|I'd rather ___ at home tonight. (stay)|stay|Would rather + base.
m ing|He denied ___ the money.|stealing|to steal=Deny pide -ing. ; steal=Deny pide -ing.|Deny + -ing.
g to|They promised ___ me next week. (call)|to call|Promise to.
k bare|They forced him to apologise.|They ___ apologise.|MADE|made him|Make + persona + base.
g change|I clearly remember ___ the door, so it must be locked. (lock)|locking|Recuerdo: -ing.|to lock=To sería una tarea pendiente.
f ing|I'm interested in learn Japanese.|I'm interested in learning Japanese|Preposición + -ing.
m bare|I was made ___ the whole page again.|to write|write=Make en pasiva lleva to. ; writing=Make en pasiva lleva to.|Be made to.
k change|Someone should wash these windows.|These windows ___.|NEED|need washing / need to be washed|Need + -ing: pasivo.
g ing|___ is the best exercise for your back. (swim)|swimming|Sujeto: -ing.
k ing|I couldn't stop myself laughing.|I ___ laughing.|HELP|could not help / couldn't help|Can't help + -ing.
g to|It's dangerous ___ without a helmet. (ride)|to ride|Adjetivo + to.
f change|I regret to say that to her. I was horrible.|I regret saying that to her. I was horrible / I regret saying that to her|Arrepentirse: -ing.
`);
