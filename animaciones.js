/* Animaciones y técnica. Sin dependencias. CSS inyectado desde aquí. */
(function () {
  'use strict';
  // Fotogramas (vista lateral): cabeza, hombro, cadera, rodilla, tobillo, codo, mano
  const TOBILLO = [90, 198];
  const TIPOS = {
    sentadilla: {
      dur: 3000,
      pasos: [
        [[94,35],[92,53],[90,108],[90,153],TOBILLO,[122,57],[149,57]],
        [[108,101],[99,118],[64,160],[109,157],TOBILLO,[129,122],[156,122]]
      ],
      consejos: ['Pies al ancho de hombros y talones apoyados.', 'Cadera atrás y abajo, rodillas en la dirección de los pies.', 'Espalda neutra y pecho alto.'],
      error: 'Que las rodillas se hundan hacia dentro o se levanten los talones.'
    },
    swing: {
      dur: 1900, pesa: true,
      pasos: [
        [[124,100],[108,107],[58,129],[95,154],TOBILLO,[92,132],[76,155]],
        [[118,48],[103,60],[80,110],[91,153],TOBILLO,[115,87],[126,112]],
        [[94,35],[92,53],[90,108],[90,153],TOBILLO,[122,54],[150,55]]
      ],
      consejos: ['Es una bisagra de cadera, no una sentadilla.', 'El impulso sale de glúteos; los brazos solo guían.', 'Arriba, cuerpo recto y abdomen firme sin arquear.'],
      error: 'Levantar la pesa con los hombros o redondear la espalda.'
    },
    remo: {
      dur: 2400, pesa: true, apoyo: true,
      pasos: [
        [[130,86],[114,95],[66,122],[96,155],TOBILLO,[114,125],[114,153]],
        [[130,86],[114,95],[66,122],[96,155],TOBILLO,[89,88],[91,116]]
      ],
      consejos: ['Torso inclinado y espalda plana.', 'Lleva el codo hacia la cadera, pegado al cuerpo.', 'Baja despacio hasta estirar el brazo.'],
      error: 'Girar el torso o tirar con impulso.'
    }
  };
  // Identificador único por ejercicio. Los datos guardados siguen usando el nombre.
  const EJERCICIOS = {
    'Sentadillas': { id: 'sentadilla-libre', tipo: 'sentadilla' },
    'Goblet squat': { id: 'sentadilla-goblet', tipo: 'sentadilla', goblet: true },
    'Swing a dos manos': { id: 'kb-swing-2m', tipo: 'swing' },
    'Remo a un brazo': { id: 'kb-remo-1b', tipo: 'remo' },
    'Remo inclinado': { id: 'kb-remo-inclinado', tipo: 'remo', sinApoyo: true }
  };
  // Más familias: [cabeza, hombro, cadera, rodilla, tobillo, codo, mano, (rodilla2, tobillo2)]
  const A = TOBILLO, PIE = [[94,35],[92,53],[90,108],[90,153],A];
  const de = (e, m) => PIE.concat([e, m]);
  const nuevo = (tipo, dur, pasos, ...consejos) => { TIPOS[tipo] = { dur, pasos, error: consejos.pop(), consejos }; };
  nuevo('muerto', 2800, [de([92,83],[93,111]), [[130,95],[113,100],[60,122],[96,155],A,[112,128],[111,156]]], 'Cadera atrás y espalda plana.', 'La carga sube pegada a las piernas.', 'Redondear la espalda.');
  nuevo('rumano', 2800, [de([92,83],[93,111]), [[128,82],[110,90],[62,115],[86,156],A,[110,118],[110,146]]], 'Rodillas apenas flexionadas.', 'Baja hasta notar los isquios.', 'Convertirlo en sentadilla.');
  nuevo('zancada', 2800, [de([92,83],[92,111]).concat([[90,153],A]), [[90,63],[88,81],[86,136],[128,155],[126,198],[88,111],[88,139],[72,180],[35,192]]], 'Paso amplio y torso alto.', 'Empuja con el pie de delante.', 'Golpear el suelo con la rodilla.');
  nuevo('flexion', 2200, [[[165,115],[148,125],[100,150],[65,171],[30,192],[148,160],[148,196]], [[168,166],[150,172],[100,179],[65,186],[30,192],[124,165],[148,196]]], 'Cuerpo en línea recta.', 'Codos a unos 45 grados del cuerpo.', 'Hundir la cadera.');
  const PL = [[167,152],[148,160],[100,172],[65,182],[30,192],[148,196],[174,196]];
  nuevo('plancha', 3000, [PL, PL.map((q,i) => i < 3 ? [q[0], q[1] - 2] : q)], 'Codos bajo los hombros.', 'Aprieta abdomen y glúteos.', 'Subir o hundir la cadera.');
  nuevo('press', 2400, [de([108,82],[108,55]), de([98,27],[101,9])], 'Abdomen y glúteos firmes.', 'Termina con el brazo junto a la oreja.', 'Arquear la zona lumbar.');
  nuevo('curl', 2200, [de([93,83],[95,111]), de([95,83],[112,62])], 'Codo pegado al costado.', 'Baja despacio.', 'Balancear el cuerpo.');
  const TUM = (cad, rod) => [[28,188],[46,192],cad,rod,[140,198],[74,196],[100,197]];
  nuevo('puente', 2400, [TUM([100,193],[128,155]), TUM([98,162],[140,153])], 'Empuja con los talones.', 'Aprieta glúteos arriba.', 'Arquear la espalda.');
  nuevo('abdominal', 2200, [[[28,188],[46,192],[102,192],[134,160],[150,198],[48,170],[32,178]], [[58,140],[68,156],[102,192],[134,160],[150,198],[92,162],[74,144]]], 'Sube despegando los omóplatos.', 'Mira al techo, cuello relajado.', 'Tirar de la cabeza.');
  nuevo('piernas', 3000, [[[28,188],[46,192],[100,192],[145,190],[190,188],[72,196],[98,197]], [[28,188],[46,192],[100,192],[104,147],[108,102],[72,196],[98,197]]], 'Zona lumbar pegada al suelo.', 'Baja con control.', 'Despegar la espalda.');
  const PS = (e, m) => [[28,188],[46,192],[100,193],[128,155],[140,198],e,m];
  nuevo('pecho', 2400, [PS([68,196],[68,168]), PS([52,163],[54,135])], 'Muñeca recta sobre el codo.', 'Baja hasta que el codo roce el suelo.', 'Dejar caer el brazo.');
  nuevo('thruster', 2800, [[[108,101],[99,118],[64,160],[109,157],A,[110,143],[112,116]], de([98,27],[101,9])], 'Sentadilla completa con el peso al pecho.', 'Usa el impulso de piernas para empujar.', 'Empujar antes de extender la cadera.');
  nuevo('clean', 2400, [[[130,95],[113,100],[60,122],[96,155],A,[108,128],[100,154]], de([106,80],[108,55])], 'Impulso de cadera.', 'Codo pegado al recibir la pesa.', 'Que la pesa golpee el antebrazo.');
  TIPOS.americano = { ...TIPOS.swing, pasos: TIPOS.swing.pasos.concat([de([99,27],[103,6])]) };
  const ES = (k1, a1, k2, a2) => [[167,115],[148,125],[100,150],k1,a1,[148,160],[148,196],k2,a2];
  nuevo('escalador', 1200, [ES([128,172],[100,192],[65,171],[30,192]), ES([65,171],[30,192],[128,172],[100,192])], 'Hombros sobre las manos.', 'Alterna las rodillas al pecho.', 'Levantar mucho la cadera.');

  const mas = (tipo, nombres, extra) => nombres.split(',').forEach(n => {
    EJERCICIOS[n] = { id: n.toLowerCase().replace(/ /g, '-'), tipo, ...extra };
  });
  mas('sentadilla', 'Sentadilla sumo,Sentadilla profunda');
  mas('sentadilla', 'Sentadilla frontal', { goblet: true });
  mas('swing', 'Swing a una mano,Swing alterno');
  mas('americano', 'Swing americano');
  mas('muerto', 'Peso muerto,Peso muerto sumo', { pesa: true });
  mas('rumano', 'Peso muerto rumano', { pesa: true });
  mas('zancada', 'Zancada atrás,Zancadas atrás');
  mas('flexion', 'Flexiones,Flexiones diamante');
  mas('plancha', 'Plancha');
  mas('press', 'Press de hombro', { pesa: true });
  mas('curl', 'Curl de bíceps', { pesa: true });
  mas('puente', 'Puente de glúteos');
  mas('puente', 'Puente de glúteo con peso');
  mas('abdominal', 'Abdominales');
  mas('piernas', 'Elevación de piernas');
  mas('pecho', 'Press de pecho en suelo', { pesa: true });
  mas('thruster', 'Thruster,Sentadilla con press', { pesa: true });
  mas('clean', 'Clean', { pesa: true });
  mas('escalador', 'Escaladores');

  // Movilidad
  const CU = h => [h,[135,151],[80,151],[80,196],[35,196],[135,175],[135,198]];
  nuevo('gato', 5000, [CU([150,176]), CU([158,130])], 'Mueve la columna vértebra a vértebra.', 'Acompaña con la respiración.', 'Forzar el cuello.');
  TIPOS.gato.lomo = [-28, 18];
  const PERRO = [[142,174],[132,156],[94,112],[73,154],[52,196],[150,177],[167,198]];
  nuevo('perro', 5000, [PERRO, [[140,178],[129,160],[92,107],[72,152],[52,196],[149,180],[167,198]]], 'Empuja el suelo y eleva la cadera.', 'Flexiona rodillas si hace falta.', 'Redondear la espalda.');
  nuevo('cobra', 6000, [PERRO, [[158,122],[144,142],[100,188],[65,193],[30,196],[146,171],[156,198]]], 'Pasa despacio de una postura a otra.', 'Hombros lejos de las orejas.', 'Comprimir la zona lumbar.');
  nuevo('nino', 6000, [CU([154,148]), [[140,190],[122,180],[70,175],[110,196],[65,196],[150,192],[176,197]]], 'Glúteos hacia los talones.', 'Respira y suelta la espalda.', 'Forzar las rodillas.');
  const ZB = (cab, hom, cad, cod, man) => [cab,hom,cad,[135,155],[135,198],cod,man,[65,196],[25,196]];
  nuevo('zbaja', 5000, [ZB([94,97],[92,115],[93,170],[105,140],[130,153]), ZB([108,103],[106,121],[108,176],[116,146],[134,155])], 'Adelanta la cadera poco a poco.', 'Torso alto y glúteo de atrás activo.', 'Arquear la zona lumbar.');
  const LG = ZB([152,152],[135,158],[90,172],[130,178],[125,197]);
  nuevo('lagarto', 5000, [LG, ZB([154,172],[137,174],[90,178],[126,196],[151,197])], 'Manos por dentro del pie.', 'Deja caer la cadera.', 'Hundir los hombros.');
  nuevo('estiramiento', 5000, [LG, ZB([150,148],[135,158],[90,172],[135,131],[135,104])], 'Gira desde la parte alta de la espalda.', 'Mira la mano que sube.', 'Girar solo el brazo.');
  const PA = (cab, hom, cod, man) => [cab,hom,[90,181],[132,192],[100,196],cod,man,[55,191],[14,196]];
  nuevo('paloma', 7000, [PA([98,110],[95,128],[104,158],[112,196]), PA([157,176],[139,172],[146,195],[176,197])], 'Cadera cuadrada hacia delante.', 'Baja el torso solo hasta donde puedas.', 'Sentir dolor en la rodilla.');
  nuevo('abrazo', 5000, [TUM([100,192],[128,155]), [[28,188],[46,192],[100,190],[80,153],[122,160],[66,172],[86,157]]], 'Acerca las rodillas con las manos.', 'Relaja hombros y cuello.', 'Tirar con brusquedad.');
  const RT = (cod, man) => [[108,121],[96,138],[70,178],[116,164],A,cod,man];
  nuevo('rotacion', 4000, [RT([108,166],[106,195]), RT([96,109],[96,82])], 'Talones apoyados.', 'Abre el pecho al subir el brazo.', 'Dejar caer las rodillas hacia dentro.');
  nuevo('pistol', 3600, [de([122,57],[149,57]).concat([[90,153],A]), [[110,113],[100,130],[66,172],[108,157],A,[128,133],[155,133],[111,172],[155,176]]], 'Sujétate a un apoyo estable.', 'Baja con control, talón en el suelo.', 'Que la rodilla se hunda hacia dentro.');
  mas('gato', 'Gato-vaca');
  mas('perro', 'Perro boca abajo');
  mas('cobra', 'Perro a cobra');
  mas('nino', 'Postura del niño');
  mas('zbaja', 'Zancada baja');
  mas('lagarto', 'Postura del lagarto');
  mas('estiramiento', 'Gran estiramiento del mundo');
  mas('paloma', 'Postura de la paloma');
  mas('abrazo', 'Abrazo de rodillas');
  mas('rotacion', 'Sentadilla profunda con rotación');
  mas('pistol', 'Pistol squat asistida');

  // Resto de ejercicios visibles de perfil (la técnica sale de la descripción de la app)
  const an = (nombres, dur, pasos, extra) => { const k = 'x' + Object.keys(TIPOS).length; TIPOS[k] = { dur, pasos, consejos: [], error: '' }; mas(k, nombres, extra); };
  const P = { pesa: true }, U = [94,35], H = [92,53], C = [90,108], R = [90,153];
  const PLA = [[165,115],[148,125],[100,150],[65,171],[30,192],[148,160],[148,196]];
  an('Push press', 2600, [de([105,80],[108,55]), [[102,45],[100,63],[86,117],[104,157],A,[113,90],[116,65]], de([98,27],[101,9])], P);
  an('Extensión de tríceps', 2400, [de([98,27],[80,40]), de([98,27],[101,9])], P);
  an('Remo vertical', 2200, [de([92,83],[93,111]), de([72,56],[100,74])], P);
  const paso = (e, m) => [[U,H,C,[105,152],[115,196],e,m,[80,152],[62,194]], [U,H,C,[80,152],[62,194],e,m,[105,152],[115,196]]];
  an('Paseo del granjero,Paseo de maleta', 1800, paso([92,83],[93,111]), P);
  an('Paseo en rack', 1800, paso([105,80],[108,55]), P);
  an('Sentadilla con salto', 1800, [[[108,101],[99,118],[64,160],[109,157],A,[129,122],[156,122]], [[94,15],[92,33],[90,88],[90,133],[90,178],[92,63],[93,91]]]);
  an('Sentadilla búlgara', 2800, [[[104,45],[102,63],[100,118],[108,162],[110,198],[102,93],[103,121],[78,155],[40,165]], [[108,85],[104,103],[92,156],[130,165],[110,198],[104,133],[105,161],[72,190],[40,165]]]);
  const PAR = [[62,93],[62,111],[64,165],[108,165],[108,198],[75,140],[100,158]];
  an('Sentadilla isométrica en pared', 3000, [PAR, PAR]);
  an('Rodillas altas', 800, [[U,H,C,[132,112],[128,156],[110,80],[130,62],R,A], [U,H,C,R,A,[80,80],[78,108],[132,112],[128,156]]]);
  an('Talones al glúteo', 800, [[U,H,C,R,[52,132],[110,80],[130,62],R,A], [U,H,C,R,A,[80,80],[78,108],R,[52,132]]]);
  an('Burpees', 3600, [de([92,83],[93,111]), [[135,140],[118,148],[75,165],[118,162],[90,196],[130,172],[140,196]], PLA]);
  an('Plancha con toque de hombro', 2000, [PLA, [...PLA.slice(0,5),[132,158],[143,130]]]);
  an('Superman', 3000, [[[165,188],[147,192],[92,194],[60,196],[25,196],[172,196],[195,196]], [[166,162],[147,175],[92,194],[58,188],[22,170],[172,166],[196,156]]]);
  an('Bird dog', 4000, [[[158,142],[135,151],[80,151],[80,196],[35,196],[135,175],[135,198],[80,196],[35,196]], [[158,142],[135,151],[80,151],[40,150],[5,150],[164,148],[192,145],[80,196],[35,196]]]);
  an('Bicho muerto', 3600, [[[30,188],[47,192],[102,192],[102,147],[145,147],[47,164],[47,136],[102,147],[145,147]], [[30,188],[47,192],[102,192],[145,178],[188,186],[24,184],[5,174],[102,147],[145,147]]]);
  const HO = [[40,162],[55,172],[105,192],[145,180],[185,168],[30,158],[6,146]];
  an('Hollow hold', 3000, [HO, HO]);
  an('V-ups', 2400, [[[30,188],[47,192],[102,192],[145,194],[188,195],[25,192],[4,192]], [[62,132],[72,148],[105,194],[128,160],[150,126],[98,140],[124,134]]]);
  const BI = (a,b,c,d) => [[50,165],[62,175],[105,192],a,b,[80,156],[52,154],c,d];
  an('Bicicleta abdominal', 1800, [BI([95,150],[135,160],[148,180],[188,182]), BI([148,180],[188,182],[95,150],[135,160])]);
  an('Fondos en banco', 2400, [[[86,70],[86,88],[96,142],[140,158],[170,198],[72,114],[70,140]], [[86,98],[86,116],[96,170],[140,160],[170,198],[56,128],[70,140]]]);
  an('Flexiones inclinadas', 2200, [[[160,76],[143,87],[103,124],[72,155],[40,192],[148,118],[155,150]], [[170,104],[154,115],[109,143],[75,166],[40,192],[130,128],[155,150]]]);
  an('Pike push-up', 2600, [[[148,152],[135,135],[97,96],[76,145],[55,195],[150,166],[165,198]], [[166,180],[148,164],[104,114],[79,153],[55,195],[132,184],[165,198]]]);
  an('Peso muerto a una pierna,Peso muerto a una pierna sin peso', 3200, [de([92,83],[93,111]).concat([R,A]), [[152,108],[135,112],[82,116],[86,156],A,[135,140],[135,168],[44,120],[6,124]]], P);
  EJERCICIOS['Peso muerto a una pierna sin peso'].pesa = false;
  const OSO = (a,b,c,d) => [[156,135],[140,146],[85,150],a,b,[150,172],[158,198],c,d];
  an('Paseo de oso', 1400, [OSO([108,178],[75,196],[88,184],[48,196]), OSO([88,184],[48,196],[108,178],[75,196])]);
  mas('sentadilla', 'Sentadilla Zercher', { goblet: true });
  mas('zancada', 'Zancada caminando,Zancadas caminando');
  mas('press', 'Press con base arriba', { pesa: true });
  mas('pistol', 'Sentadilla a una pierna asistida');

  // ---- Yoga ----
  const MO = de([92,83],[93,111]), UP = de([96,27],[99,2]);
  const FW = [[116,174],[108,160],[82,112],[90,155],A,[108,178],[106,196]];
  const CH = [[166,166],[150,172],[100,178],[65,186],[30,192],[128,166],[148,196]];
  const UD = [[158,122],[144,142],[100,188],[65,193],[30,196],[146,171],[156,198]];
  const UT = [[108,60],[103,78],[72,132],[112,158],A,[110,52],[118,26]];
  const G1 = [[103,52],[101,70],[99,125],[135,155],[135,198],[103,42],[105,14]];
  const SE = (cab, hom, cod, man) => [cab,hom,[80,192],[125,194],[170,196],cod,man];
  const PAS = SE([134,172],[120,175],[146,188],[170,192]);
  const LOTO = (e, m) => [[90,126],[90,139],[90,193],[130,190],[96,197],e,m];
  const HAL = [[35,188],[55,192],[62,138],[30,152],[6,195],[80,196],[105,197]];
  const NAV = [[55,130],[65,142],[92,192],[125,165],[160,138],[95,150],[122,150]];
  const TAD = [[40,162],[55,172],[105,192],[145,180],[185,168],[30,158],[6,146]];
  const yoga = [];
  // [nombre, pasos (null = solo técnica), descripción, segundos, por lados]
  const Y = (nombre, pasos, desc, seg = 40, lados = false) => {
    nm([nombre + '|N||' + desc]); M.push(nombre); if (lados) LADOS.push(nombre);
    yoga.push([nombre, seg]);
    if (!pasos) return;
    const k = 'y' + M.length;
    if (pasos.length === 1) pasos = [pasos[0], pasos[0].map((q, i) => i < 2 ? [q[0], q[1] - 3] : q)];
    TIPOS[k] = { dur: pasos.length > 2 ? pasos.length * 1400 : 5000, lineal: pasos.length > 2, pasos, consejos: [], error: '' };
    EJERCICIOS[nombre] = { id: 'yoga-' + M.length, tipo: k };
  };
  // Ashtanga, primera serie (posturas principales)
  Y('Surya Namaskar A', [MO,UP,FW,CH,UD,PERRO,FW,UP,MO], 'Saludo al sol A: enlaza cada movimiento con una respiración.', 120);
  Y('Surya Namaskar B', [MO,UT,FW,CH,UD,PERRO,G1,CH,UD,PERRO,FW,UT,MO], 'Saludo al sol B: añade silla y guerrero.', 150);
  Y('Padangusthasana', [FW], 'Flexión de pie sujetando los dedos gordos; rodillas suaves.');
  Y('Padahastasana', [FW], 'Flexión de pie con las manos bajo los pies.');
  Y('Utthita Trikonasana', null, 'Triángulo: piernas abiertas, una mano a la espinilla y la otra al cielo.', 60, true);
  Y('Utthita Parsvakonasana', null, 'Ángulo lateral: rodilla flexionada y brazo alargado sobre la oreja.', 60, true);
  Y('Prasarita Padottanasana', [FW], 'Piernas muy abiertas y torso hacia el suelo.');
  Y('Parsvottanasana', [FW.concat([[70,155],[52,196]])], 'Una pierna delante y torso sobre ella, caderas alineadas.', 60, true);
  Y('Utkatasana', [UT], 'Silla: cadera atrás y brazos arriba.', 30);
  Y('Virabhadrasana A', [G1.concat([[68,162],[40,198]])], 'Guerrero I: rodilla delantera sobre el tobillo, brazos arriba.', 60, true);
  Y('Virabhadrasana B', [[[99,58],[99,75],[99,128],[135,155],[135,198],[128,76],[156,76],[68,164],[40,198]]], 'Guerrero II: brazos en cruz y mirada al frente.', 60, true);
  Y('Dandasana', [SE([80,126],[80,139],[82,167],[86,196])], 'Sentado con piernas rectas y espalda larga.', 30);
  Y('Paschimottanasana', [PAS], 'Flexión sentada: alarga la espalda antes de bajar.', 60);
  Y('Purvottanasana', [[[40,126],[58,136],[105,155],[140,175],[176,196],[58,166],[58,198]]], 'Plancha invertida: cadera arriba y pecho abierto.', 30);
  Y('Janu Sirsasana', [PAS.concat([[115,187],[92,196]])], 'Una pierna doblada y flexión sobre la estirada.', 60, true);
  Y('Marichyasana', [PAS.concat([[100,155],[112,196]])], 'Una rodilla arriba; flexión o torsión sin forzar.', 60, true);
  Y('Navasana', [NAV], 'Barco: equilibrio sobre los isquiones, pecho alto.', 60);
  Y('Kurmasana', [[[138,188],[120,186],[80,192],[122,178],[170,196],[145,196],[176,197]]], 'Tortuga: avanzada; no la fuerces.', 30);
  Y('Baddha Konasana', null, 'Plantas de los pies juntas y rodillas hacia los lados.', 60);
  Y('Upavistha Konasana', null, 'Sentado con piernas abiertas, inclina el torso.', 45);
  Y('Setu Bandhasana', [TUM([98,162],[140,153])], 'Puente: empuja con los pies y eleva la cadera.', 30);
  Y('Urdhva Dhanurasana', [[[72,182],[74,164],[106,130],[140,158],[142,198],[60,180],[52,198]]], 'Rueda: avanzada; calienta bien hombros y espalda.', 30);
  Y('Sarvangasana', [[[35,188],[55,192],[62,138],[62,95],[62,52],[78,196],[62,166]]], 'Vela: peso en hombros, no en el cuello. Aprende con profesor.', 60);
  Y('Halasana', [HAL], 'Arado: no gires el cuello.', 40);
  Y('Matsyasana', [[[40,196],[56,178],[103,194],[145,195],[188,197],[58,196],[86,196]]], 'Pez: abre el pecho con apoyo en los codos.', 30);
  Y('Sirsasana', [[[100,186],[100,162],[100,108],[100,64],[100,22],[122,196],[98,198]]], 'Postura sobre la cabeza: solo si la dominas, con profesor.', 60);
  Y('Padmasana', [LOTO([98,170],[122,184])], 'Loto o piernas cruzadas; respira tranquilo.', 60);
  Y('Savasana', [[[30,190],[48,193],[103,195],[145,196],[188,197],[75,197],[102,198]]], 'Relajación tumbado boca arriba.', 180);
  const nAsh = yoga.length;
  // Kundalini
  Y('Flexión de columna sentado', [LOTO([104,166],[124,188]), LOTO([98,166],[122,188])], 'Inhala sacando el pecho y exhala redondeando.', 90);
  TIPOS['y' + M.length].lomo = [-14, 14];
  Y('Molino sufí', null, 'Sentado, dibuja círculos con el torso en ambos sentidos.', 90);
  Y('Ego eradicator', [LOTO([108,116],[122,90])], 'Brazos en V y pulgares arriba, con respiración suave.', 60);
  Y('Respiración de fuego', [LOTO([98,170],[122,184])], 'Exhalaciones rápidas por la nariz. Evítala en embarazo o si te mareas.', 60);
  Y('Rana', [[[136,142],[120,150],[76,166],[118,162],[92,196],[130,174],[140,196]], FW], 'Desde cuclillas, sube la cadera y vuelve a bajar.', 60);
  Y('Postura de estiramiento', [TAD], 'Tumbado, eleva cabeza y talones unos centímetros.', 45);
  Y('Estiramiento del nervio vital', [SE([80,126],[80,139],[104,162],[126,178]), PAS], 'Flexión sentada: baja al exhalar y sube al inhalar.', 90);
  Y('Arco', [[[172,150],[156,162],[102,194],[60,180],[76,154],[116,158],[82,154]]], 'Boca abajo, sujeta los tobillos y abre el pecho.', 45);
  Y('Sat Kriya', [[[112,115],[110,129],[100,182],[140,196],[95,197],[113,101],[115,74]]], 'Sentado sobre los talones, brazos arriba y ritmo constante.', 180);

  if (typeof pc !== 'undefined') {
    const card = document.createElement('div');
    card.className = 'card'; card.dataset.tab = 1; card.style.display = 'none';
    card.innerHTML = '<b>Yoga</b>';
    [['Ashtanga · primera serie (resumida)', yoga.slice(0, nAsh)],
     ['Kundalini · sesión suave', yoga.slice(nAsh).map(([n, seg]) => [n, seg * 1.5]).concat([['Savasana', 300]])]].forEach(([titulo, lista]) => {
      const b = document.createElement('button');
      b.textContent = titulo;
      b.style.cssText = 'display:block;width:100%;margin-top:8px;text-align:left';
      b.onclick = () => {
        S.r = 1; S.d = 0; S.e = lista.map(([n, seg]) => [n, seg, 5]);
        R.value = 1; D.value = 0; Q.value = 5; draw(); save(); tab(0);
      };
      card.append(b);
    });
    pc.before(card);
  }

  // Grupos propios de yoga en el desplegable de cada ejercicio
  const grupos = [['Yoga · Ashtanga', yoga.slice(0, nAsh)], ['Yoga · Kundalini', yoga.slice(nAsh)]];
  const agrupar = () => document.querySelectorAll('#list select').forEach(sel => {
    if (sel.dataset.yoga) return;
    sel.dataset.yoga = 1;
    const valor = sel.value;
    grupos.forEach(([titulo, lista]) => {
      const g = document.createElement('optgroup');
      g.label = titulo;
      lista.forEach(([n]) => { const o = [...sel.options].find(x => x.value === n); if (o) g.append(o); });
      sel.append(g);
    });
    sel.value = valor;
  });
  const lista = document.getElementById('list');
  if (lista) new MutationObserver(agrupar).observe(lista, { childList: true, subtree: true });

  // Al salir del yoga se recuperan series, descansos y tiempos de entrenamiento
  const esYoga = () => S.e.some(e => yoga.some(y => y[0] === e[0]));
  const ajustes = () => {
    S.r = 3; S.d = 60;
    [['R', 3], ['D', 60], ['W', 40], ['Q', 15]].forEach(([id, v]) => { const c = document.getElementById(id); if (c) c.value = v; });
  };
  // La pantalla Entrenar no arranca con yoga: rutina sencilla de cuerpo completo
  if (!S.e.length || esYoga()) {
    ajustes();
    S.e = ['Goblet squat', 'Flexiones', 'Remo a un brazo', 'Swing a dos manos', 'Plancha'].map(n => [n, 40, 15]);
    save();
  }

  // Yoga en «Rellenar al azar»
  const tipoSel = document.getElementById('T'), rellenar = window.fill;
  if (tipoSel && rellenar) {
    tipoSel.add(new Option('Yoga'));
    window.fill = () => {
      if (tipoSel.value !== 'Yoga') { if (esYoga()) ajustes(); return rellenar(); }
      const n = Math.max(1, +document.getElementById('N').value || 6);
      S.r = 1; S.d = 0; R.value = 1; D.value = 0;
      S.e = yoga.slice().sort(() => Math.random() - 0.5).slice(0, n).map(([nombre]) => [nombre, 60, 5]);
      draw(); save();
    };
  }

  const porId = id => Object.keys(EJERCICIOS).find(n => EJERCICIOS[n].id === id);

  const css = document.createElement('style');
  css.textContent = '.anm-b{width:100%;margin-top:8px;background:#7c3aed}' +
    '#anm{position:fixed;inset:0;z-index:20;background:#000d;display:flex;align-items:center;justify-content:center;padding:calc(env(safe-area-inset-top) + 10px) 12px calc(env(safe-area-inset-bottom) + 10px)}' +
    '#anm[hidden]{display:none}#anm .caja{color:#eee;font-family:system-ui,sans-serif;background:#1c1c1e;border-radius:18px;padding:14px;width:100%;max-width:420px;max-height:100%;overflow:auto;box-sizing:border-box}' +
    '#anm svg{width:100%;height:36vh;background:#111;border-radius:12px}#anm h3{margin:0 0 8px}#anm li{margin:4px 0}#anm .ctr{display:flex;gap:8px;margin-top:8px}#anm .ctr button{flex:1}';
  document.head.append(css);

  const modal = document.createElement('div');
  modal.id = 'anm';
  modal.hidden = true;
  modal.innerHTML = '<div class="caja" role="dialog" aria-modal="true"><h3 id="anm-t"></h3><svg id="anm-s" viewBox="0 0 200 215"></svg>' +
    '<div class="ctr"><button id="anm-p">Pausa</button><button id="anm-v">Lento</button><button id="anm-x">Cerrar</button></div>' +
    '<ul id="anm-c"></ul><div class="g" id="anm-e"></div></div>';
  document.body.append(modal);
  const $ = id => document.getElementById(id);

  let actual, raf = 0, fase = 0, antes = 0, parado = false, lento = false;
  const linea = (p, color, ancho) => '<polyline fill="none" stroke="' + color + '" stroke-width="' + ancho +
    '" stroke-linecap="round" stroke-linejoin="round" points="' + p.map(q => q.join(',')).join(' ') + '"/>';

  function pintar(svg, actual, fase) {
    const tipo = TIPOS[actual.tipo], n = tipo.pasos.length - 1;
    // Ida y vuelta con aceleración suave
    const x = tipo.lineal ? fase * n : (1 - Math.cos(fase * 2 * Math.PI)) / 2 * n;
    const i = Math.min(Math.floor(x), n - 1), f = x - i;
    const [cab, hom, cad, rod, tob, cod, man] = tipo.pasos[i].map((a, j) =>
      a.map((v, k) => v + (tipo.pasos[i + 1][j][k] - v) * f));
    let s = linea([[10, 204], [190, 204]], '#444', 3);
    if (tipo.apoyo && !actual.sinApoyo) s += linea([hom, [104, 120], rod], '#777', 7);
    const p2 = tipo.pasos[i][7] && [7, 8].map(j => tipo.pasos[i][j].map((v, k) => v + (tipo.pasos[i + 1][j][k] - v) * f));
    if (p2) s += linea([cad, p2[0], p2[1]], '#2f5f99', 9);
    s += linea([tob[1] > 185 ? [tob[0] + 22, 200] : [tob[0] + 10, tob[1]], tob, rod, cad], '#60a5fa', 10) + (tipo.lomo ? '<path fill="none" stroke="#eee" stroke-width="12" stroke-linecap="round" d="M' + cad + ' Q' + [(cad[0] + hom[0]) / 2, hom[1] + tipo.lomo[i] + (tipo.lomo[i + 1] - tipo.lomo[i]) * f] + ' ' + hom + '"/>' : linea([cad, hom], '#eee', 12)) +
      '<circle cx="' + cab[0] + '" cy="' + cab[1] + '" r="12" fill="#eee"/>';
    const brazo = actual.goblet ? [hom, [hom[0] + 8, hom[1] + 29], [hom[0] + 18, hom[1] + 8]] : [hom, cod, man];
    s += linea(brazo, '#f59e0b', 7);
    if (tipo.pesa || actual.pesa || actual.goblet) {
      const m = brazo[2];
      s += '<circle cx="' + m[0] + '" cy="' + (m[1] + 10) + '" r="10" fill="#ef4444"/>';
    }
    svg.innerHTML = s;
  }

  function ciclo(ahora) {
    if (!parado) fase = (fase + Math.max(0, Math.min(ahora - antes, 100)) / (TIPOS[actual.tipo].dur * (lento ? 2 : 1))) % 1;
    antes = ahora;
    pintar($('anm-s'), actual, fase);
    raf = requestAnimationFrame(ciclo);
  }

  function cerrar() {
    cancelAnimationFrame(raf);
    modal.hidden = true;
  }

  function open(id) {
    const soloTexto = id.startsWith('d:');
    const nombre = soloTexto ? id.slice(2) : porId(id);
    if (!nombre) return;
    cerrar();
    const desc = typeof DS !== 'undefined' && DS[nombre] || '';
    $('anm-s').style.display = $('anm-p').style.display = $('anm-v').style.display = soloTexto ? 'none' : '';
    $('anm-t').textContent = nombre;
    if (soloTexto) { $('anm-c').innerHTML = '<li>' + desc + '</li>'; $('anm-e').textContent = ''; modal.hidden = false; return; }
    actual = EJERCICIOS[nombre];
    const tipo = TIPOS[actual.tipo];
    fase = 0; parado = false; lento = false;
    $('anm-t').textContent = nombre;
    $('anm-p').textContent = 'Pausa';
    $('anm-v').textContent = 'Lento';
    $('anm-c').innerHTML = (tipo.consejos.length ? tipo.consejos : [desc]).map(c => '<li>' + c + '</li>').join('');
    $('anm-e').textContent = tipo.error ? 'Evita: ' + tipo.error : '';
    modal.hidden = false;
    antes = performance.now();
    raf = requestAnimationFrame(ciclo);
  }

  $('anm-x').onclick = cerrar;
  modal.onclick = e => { if (e.target === modal) cerrar(); };
  $('anm-p').onclick = () => { parado = !parado; $('anm-p').textContent = parado ? 'Seguir' : 'Pausa'; };
  $('anm-v').onclick = () => { lento = !lento; $('anm-v').textContent = lento ? 'Normal' : 'Lento'; };

  window.Anim = {
    lista: () => Object.keys(EJERCICIOS),
    open,
    button(nombre) {
      const e = EJERCICIOS[nombre];
      return e ? '<button class="anm-b" onclick="Anim.open(\'' + e.id + '\')">Ver animación y técnica</button>' :
        '<button class="anm-b" onclick="Anim.open(\'d:' + nombre + '\')">Ver técnica</button>';
    }
  };

  // Latido de la cuenta atrás en los últimos 3 segundos
  const t = $('t');
  if (t) new MutationObserver(() => {
    if (/^0:0[1-3]$/.test(t.textContent) && t.animate) t.animate([{ transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 600 });
  }).observe(t, { childList: true });

  // Animación en la pantalla de entrenamiento (solo durante el trabajo)
  const run = $('run'), ph = $('ph'), ring = $('ring') || t;
  if (run && ph && ring) {
    const vista = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    vista.id = 'anm-r';
    vista.setAttribute('viewBox', '0 0 200 215');
    ring.before(vista);
    css.textContent += '#run #anm-r{display:none;width:100%;height:18dvh;flex-shrink:0}#run.work.anim #anm-r{display:block}' +
      '#run.work.anim #ring{width:min(180px,20dvh);height:min(180px,20dvh)}#run.work.anim #t{font-size:min(64px,8dvh)}';
    let ex, f = 0, prev = 0, id = 0;
    const paso = ahora => {
      if (!ex || run.style.display === 'none') { id = 0; return; }
      if (!run.classList.contains('pz')) f = (f + Math.max(0, Math.min(ahora - prev, 100)) / TIPOS[ex.tipo].dur) % 1;
      prev = ahora;
      pintar(vista, ex, f);
      id = requestAnimationFrame(paso);
    };
    new MutationObserver(() => {
      const nuevo = ph.textContent.startsWith('TRABAJO') ? EJERCICIOS[$('s').textContent] : null;
      if (nuevo !== ex) f = 0;
      ex = nuevo;
      run.classList.toggle('anim', !!ex);
      if (ex && !id) { prev = performance.now(); id = requestAnimationFrame(paso); }
    }).observe(ph, { childList: true });
  }

  // La app ya pintó las tarjetas antes de cargar este archivo: se repintan con el botón
  if (typeof window.draw === 'function') window.draw();
})();

// Uso sin conexión
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

// Calendario y rachas (pestaña Progreso). Usa el historial H de la app.
(function () {
  if (typeof H === 'undefined' || !document.getElementById('pr')) return;
  const progreso = document.getElementById('pr');
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.tab = 2;
  card.style.display = 'none';
  progreso.after(card);
  const css = document.createElement('style');
  css.textContent = '.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center;margin-top:8px}.cal span{font-size:12px;color:#8e8e93}' +
    '.cal button{padding:0;height:38px;border-radius:19px;background:none;font-size:14px}.cal button.si{background:#30d158;color:#000;font-weight:700}.cal button.hoy{box-shadow:inset 0 0 0 2px #fff}' +
    '.cab{display:flex;justify-content:space-between;align-items:center;text-transform:capitalize}.cab button{padding:6px 14px;background:#333}';
  document.head.append(css);

  const inicio = x => { const d = new Date(x); d.setHours(0, 0, 0, 0); return d; };
  const sumar = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };
  const lunes = d => sumar(d, -((d.getDay() + 6) % 7));
  let mes = inicio(new Date()); mes.setDate(1);

  // Racha actual: sigue viva aunque el periodo de ahora aún esté sin entrenar
  function racha(marcas, desde, paso) {
    let d = desde, n = 0;
    if (!marcas.has(d.getTime())) d = sumar(d, -paso);
    while (marcas.has(d.getTime())) { n++; d = sumar(d, -paso); }
    return n;
  }

  function pintarCal() {
    const hechos = H.filter(h => h.d);
    const dias = new Set(hechos.map(h => inicio(h.d).getTime()));
    const semanas = new Set(hechos.map(h => lunes(inicio(h.d)).getTime()));
    let mejor = 0;
    dias.forEach(t => {
      if (dias.has(sumar(t, -1).getTime())) return;
      let n = 0;
      while (dias.has(sumar(t, n).getTime())) n++;
      mejor = Math.max(mejor, n);
    });
    const hoy = inicio(new Date()), total = new Date(mes.getFullYear(), mes.getMonth() + 1, 0).getDate();
    let celdas = [...'LMXJVSD'].map(x => '<span>' + x + '</span>').join('') + '<span></span>'.repeat((mes.getDay() + 6) % 7);
    for (let i = 0; i < total; i++) {
      const t = sumar(mes, i).getTime();
      celdas += '<button data-t="' + t + '" class="' + (dias.has(t) ? 'si ' : '') + (t === hoy.getTime() ? 'hoy' : '') + '">' + (i + 1) + '</button>';
    }
    card.innerHTML = '<b>Rachas</b><div class="kp" style="margin:8px 0 14px"><div><b>' + racha(dias, hoy, 1) + '</b>días seguidos</div><div><b>' +
      racha(semanas, lunes(hoy), 7) + '</b>semanas seguidas</div><div><b>' + mejor + '</b>mejor racha (días)</div></div>' +
      '<div class="cab"><button data-m="-1">‹</button><b>' + mes.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }) + '</b><button data-m="1">›</button></div>' +
      '<div class="cal">' + celdas + '</div><div class="g" id="cal-d">Toca un día marcado para ver el entreno.</div>';
  }

  card.onclick = ev => {
    const b = ev.target.closest('button');
    if (!b) return;
    if (b.dataset.m) { mes.setMonth(mes.getMonth() + Number(b.dataset.m)); pintarCal(); return; }
    const lista = H.filter(h => h.d && inicio(h.d).getTime() === Number(b.dataset.t));
    document.getElementById('cal-d').textContent = lista.length ?
      lista.map(h => Math.round(h.t / 60) + ' min: ' + h.e.join(', ')).join(' | ') : 'Sin entreno ese día.';
  };
  new MutationObserver(pintarCal).observe(progreso, { childList: true });
  pintarCal();
})();

// Pantalla Entrenar más clara: tiempo total arriba y bloques plegados
(function () {
  const tt = document.getElementById('tt'), n = document.getElementById('N'), lista = document.getElementById('list');
  const ajustes = document.querySelector('details');
  if (!tt || !n || !lista || !ajustes) return;
  ajustes.before(tt);
  ajustes.open = false;

  const azar = document.createElement('details'), titulo = document.createElement('summary'), caja = n.parentElement;
  azar.className = 'card';
  azar.dataset.tab = 0;
  titulo.textContent = 'Generar rutina al azar';
  caja.before(azar);
  azar.append(titulo, caja);
  delete caja.dataset.tab;
  caja.className = '';
  caja.style.cssText = 'margin-top:10px';

  const cab = document.createElement('h3');
  cab.textContent = 'Tu rutina';
  cab.dataset.tab = 0;
  cab.style.margin = '20px 4px 6px';
  lista.before(cab);

  const css = document.createElement('style');
  css.textContent = '#tt{font-size:30px;font-weight:800;color:#fff;background:linear-gradient(135deg,#14532d,#1c1c1e);padding:18px}' +
    '#tt small{display:block;font-size:14px;font-weight:400;color:#a7f3d0;margin-top:4px}summary{font-weight:600}';
  document.head.append(css);
})();

// Nombre de la rutina, resumen final y orden de ejercicios
(function () {
  const $id = id => document.getElementById(id);
  const tt = $id('tt'), lista = $id('list'), stp = $id('stp'), run = $id('run');
  if (!tt || !lista || !stp || !run || typeof S === 'undefined') return;
  const css = document.createElement('style');
  css.textContent = '#nr{font-size:20px;font-weight:700;margin:6px 4px}#list .card{position:relative}#list .hd{padding-right:140px}' +
    '.mv{position:absolute;right:56px;top:10px;display:flex;gap:4px}.mv button{padding:6px 11px;background:#333}' +
    '#run.fin #ring,#run.fin #i3,#run.fin #anm-r{display:none!important}';
  document.head.append(css);

  // Nombre: se guarda junto a los ejercicios; si cambian, pasa a «Rutina personalizada»
  const firma = () => S.e.map(e => e[0]).sort().join('|');
  const BASE = ['Goblet squat', 'Flexiones', 'Remo a un brazo', 'Swing a dos manos', 'Plancha'].sort().join('|');
  const nr = document.createElement('div');
  nr.id = 'nr';
  nr.dataset.tab = 0;
  tt.before(nr);
  const nombrar = () => {
    let g = {};
    try { g = JSON.parse(localStorage.nombre4 || '{}'); } catch (e) {}
    const f = firma();
    nr.textContent = g.f === f ? g.n : f === BASE ? 'Cuerpo completo básico' : 'Rutina personalizada';
  };
  document.addEventListener('click', ev => {
    const b = ev.target.closest('button');
    if (!b || b.classList.contains('x') || !b.parentElement) return;
    const titulo = b.closest('.card')?.querySelector('b')?.textContent;
    if (!b.closest('#favs') && titulo !== 'Sesiones preparadas' && titulo !== 'Yoga') return;
    const n = b.textContent;
    setTimeout(() => { localStorage.nombre4 = JSON.stringify({ n, f: firma() }); nombrar(); });
  }, true);
  const antes = save;
  save = function () { antes(); nombrar(); };
  nombrar();

  // Flechas para reordenar
  const flechas = () => [...lista.children].forEach((c, i) => {
    if (c.querySelector('.mv')) return;
    const m = document.createElement('div');
    m.className = 'mv';
    [['↑', -1, 'Subir'], ['↓', 1, 'Bajar']].forEach(([texto, d, etiqueta]) => {
      const b = document.createElement('button');
      b.textContent = texto;
      b.setAttribute('aria-label', etiqueta);
      b.onclick = () => {
        const j = i + d;
        if (j < 0 || j >= S.e.length) return;
        [S.e[i], S.e[j]] = [S.e[j], S.e[i]];
        draw();
        save();
      };
      m.append(b);
    });
    c.append(m);
  });
  new MutationObserver(flechas).observe(lista, { childList: true });
  flechas();

  // Resumen al terminar
  new MutationObserver(() => {
    const fin = stp.textContent === 'Cerrar';
    run.classList.toggle('fin', fin);
    if (!fin) return;
    const dias = new Set(H.filter(h => h.d).map(h => new Date(h.d).toDateString()));
    let d = new Date(), racha = 0;
    while (dias.has(d.toDateString())) { racha++; d.setDate(d.getDate() - 1); }
    $id('i2').textContent = S.e.length + ' ejercicios · ' + S.r + (S.r === 1 ? ' serie' : ' series');
    $id('dsr').textContent = 'Racha: ' + racha + (racha === 1 ? ' día' : ' días') + ' · ' + nr.textContent;
  }).observe(stp, { childList: true });
})();
