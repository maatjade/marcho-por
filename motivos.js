/*
  MOTIVOS DE MARCHO POR
  Para agregar un motivo, copia un bloque { ... } dentro de MOTIVOS, pégalo antes del "];" final y cambia sus datos.
  - id: palabra corta sin espacios ni tildes (será el enlace: marchopor.com/#tu-id)
  - cat: una de las secciones de CATEGORIAS (seguridad, transporte, congreso, justicia, mujeres, educacion, salud, economia, clima, ambiente)
  - regiones: una o más de REGIONES
  - frase: lo que sale grande en el cartel (máximo ~8 palabras)
  - dato: la cifra o hecho, con fecha
  - contexto: la otra versión o la aclaración
  - fuentes: la primera es la que va en el QR del cartel
*/
const REGIONES = ["Nacional", "Lima y Callao", "Norte", "Sur andino", "Amazonía"];
const CATEGORIAS = [
  { id: "seguridad", nombre: "Seguridad ciudadana", desc: "Extorsión, sicariato y miedo cotidiano" },
  { id: "transporte", nombre: "Transporte", desc: "Choferes, paros y gremios" },
  { id: "congreso", nombre: "Congreso y leyes", desc: "Normas aprobadas o en debate" },
  { id: "justicia", nombre: "Justicia y derechos humanos", desc: "Víctimas, fiscales y tribunales" },
  { id: "mujeres", nombre: "Mujeres", desc: "Violencia de género y feminicidio" },
  { id: "educacion", nombre: "Educación", desc: "Presupuesto, docentes y escuelas" },
  { id: "salud", nombre: "Salud", desc: "Atención, medicinas y niñez" },
  { id: "economia", nombre: "Economía y costo de vida", desc: "Pobreza, empleo y precios" },
  { id: "clima", nombre: "Clima y desastres", desc: "El Niño, incendios y prevención" },
  { id: "ambiente", nombre: "Ambiente y agua", desc: "Minería ilegal, derrames y agua potable" }
];
const MOTIVOS = [
  {
    id: "extorsion", cat: "seguridad", regiones: ["Nacional"], tema: "Extorsión",
    frase: "Queremos vivir sin pagar cupos",
    dato: "La Fiscalía registró cerca de 14 mil denuncias por extorsión en el Perú entre enero y julio de 2026.",
    contexto: "La PNP sostiene que homicidios y extorsiones bajaron frente al mismo periodo de 2025. Aun así, el volumen de denuncias sigue siendo muy alto.",
    fuentes: [
      { medio: "América Noticias", fecha: "2026", titulo: "Fiscalía reporta 14 mil casos de extorsión en 2026", url: "https://www.americatv.com.pe/noticias/actualidad/fiscalia-reporta-14-mil-casos-extorsion-2026-n522272" },
      { medio: "Caretas", fecha: "mayo 2026", titulo: "Extorsiones y secuestros disminuyeron en 2026, según reportes policiales", url: "https://caretas.pe/nacional/seguridad-ciudadana-extorsiones-y-secuestros-disminuyeron-en-2026-segun-reportes-policiales/" }
    ]
  },
  {
    id: "presos", cat: "seguridad", regiones: ["Nacional"], tema: "Extorsión",
    frase: "Más extorsión, casi los mismos presos",
    dato: "Según el Observatorio del Crimen y la Violencia, las personas encarceladas por extorsión aumentaron en apenas 475 desde 2024, mientras el delito sigue expandiéndose.",
    contexto: "El mismo observatorio registra una evolución preocupante de homicidios y homicidios fallidos en los primeros ocho meses de 2026.",
    fuentes: [
      { medio: "Gestión", fecha: "2026", titulo: "Extorsión se expande pero los presos apenas crecen: solo 475 más desde 2024", url: "https://gestion.pe/peru/inseguridad-en-peru-extorsion-se-expande-pero-los-presos-apenas-crecen-solo-475-mas-desde-2024-segun-observatorio-del-crimen-y-la-violencia-noticia/" }
    ]
  },
  {
    id: "ansiedad", cat: "seguridad", regiones: ["Nacional"], tema: "Salud mental",
    frase: "El miedo también enferma",
    dato: "El 36% de adultos dice que la inseguridad aumentó su ansiedad y estrés en 2026. En 2025 la cifra era 29%.",
    contexto: "Es una encuesta del Observatorio del Crimen y la Violencia del BCP y Credicorp. Según el mismo reporte, 45% de peruanos conoce negocios que cerraron o redujeron su actividad por la inseguridad.",
    fuentes: [
      { medio: "Infomercado", fecha: "2026", titulo: "45% de peruanos conoce negocios que cerraron o restringieron sus actividades por la inseguridad", url: "https://infomercado.pe/45-de-peruanos-conoce-negocios-que-cerraron-o-restringieron-sus-actividades-por-la-inseguridad/" }
    ]
  },
  {
    id: "choferes", cat: "transporte", regiones: ["Nacional", "Lima y Callao"], tema: "Choferes",
    frase: "Ni un chofer más asesinado",
    dato: "Según la Policía Nacional, 64 choferes fueron asesinados por presuntos sicarios y extorsionadores en lo que va de 2026.",
    contexto: "Los gremios de transporte exigen acciones contra la extorsión; el Ejecutivo ha anunciado nuevas medidas de seguridad.",
    fuentes: [
      { medio: "Caretas", fecha: "2026", titulo: "Más de 60 choferes fueron asesinados en lo que va del 2026, según la PNP", url: "https://caretas.pe/?p=829452" }
    ]
  },
  {
    id: "paro-transporte", cat: "transporte", regiones: ["Lima y Callao"], tema: "Gremios",
    frase: "Manejar no debería costar la vida",
    dato: "El Ministerio Público registró 167 atentados contra el transporte público en Lima y Callao en el primer semestre de 2026. El 10 de noviembre, más de 50 empresas suspendieron su servicio para marchar al Congreso contra la extorsión.",
    contexto: "Los gremios ya habían convocado un paro en agosto. El Ministerio del Interior anunció más inteligencia policial y despliegue militar contra la extorsión en el transporte, y el 3 de diciembre informó que la PNP capturó a 77 presuntos extorsionadores que atentaron contra el transporte público en noviembre.",
    fuentes: [
      { medio: "El Búho", fecha: "9 nov 2026", titulo: "«No más extorsión ni asesinatos». Transportistas anuncian movilización este martes 10", url: "https://elbuho.pe/2026/11/no-mas-extorsion-ni-asesinatos-transportistas-anuncian-movilizacion-este-martes-10/" },
      { medio: "El Peruano", fecha: "3 dic 2026", titulo: "Policía Nacional captura a 77 extorsionadores", url: "https://elperuano.pe/noticia/310217-policia-nacional-captura-a-77-extorsionadores" },
      { medio: "El Peruano", fecha: "oct 2026", titulo: "Ministro Astudillo anuncia mayor inteligencia policial y despliegue militar contra la extorsión", url: "https://elperuano.pe/noticia/307773-ministro-astudillo-anuncia-mayor-inteligencia-policial-y-despliegue-militar-contra-la-extorsion-en-el-transporte" },
      { medio: "El Búho", fecha: "18 ago 2026", titulo: "Transportistas de Lima y Callao convocan a paro el 25 de agosto", url: "https://elbuho.pe/?p=432832" }
    ]
  },
  {
    id: "leyes-crimen", cat: "congreso", regiones: ["Nacional"], tema: "Crimen organizado",
    frase: "Leyes que no protejan al crimen",
    dato: "El fiscal Jorge Chávez Cotrina pidió una comisión para revisar normas como la Ley 32108, que según él dejó unos 35 delitos fuera de la figura de crimen organizado.",
    contexto: "En 2024 el propio Congreso ajustó esa norma con la Ley 32138. En agosto de 2026, una diputada de Juntos por el Perú anunció un proyecto para derogar estas leyes.",
    fuentes: [
      { medio: "La República", fecha: "1 mar 2026", titulo: "Fiscal Jorge Chávez pide creación de una comisión para revisar leyes pro crimen", url: "https://larepublica.pe/politica/2026/03/01/fiscal-jorge-chavez-pide-creacion-de-una-comision-para-revisar-leyes-pro-crimenhnews-1378972" },
      { medio: "La República", fecha: "1 ago 2026", titulo: "Diputada de Juntos por el Perú presentará proyecto para derogar leyes procrimen", url: "https://larepublica.pe/politica/2026/08/01/diputada-de-juntos-por-el-peru-presentara-proyecto-de-ley-para-derogar-leyes-procrimen-hnews-1555456" }
    ]
  },
  {
    id: "fuero-militar", cat: "congreso", regiones: ["Nacional"], tema: "Fuero militar",
    frase: "Justicia ordinaria para todos",
    dato: "Expertos de la ONU pidieron al Perú no aprobar un proyecto que amplía el fuero militar policial y limita el papel de los jueces ordinarios en casos con policías y militares.",
    contexto: "Su principal defensor, Fernando Rospigliosi, sostiene que estas normas buscan evitar la persecución judicial contra policías y militares.",
    fuentes: [
      { medio: "El Búho", fecha: "19 jun 2026", titulo: "La ONU exhorta al Congreso a frenar la ley que amplía el fuero militar", url: "https://elbuho.pe/?p=426764" }
    ]
  },
  {
    id: "victimas-protestas", cat: "justicia", regiones: ["Sur andino", "Nacional"], tema: "Protestas 2022-2023",
    frase: "49 muertos esperan justicia",
    dato: "Familiares de las 49 personas fallecidas en las protestas de 2022 y 2023 hicieron un plantón en junio de 2026 frente al Palacio de Justicia para exigir justicia.",
    contexto: "Además de justicia, el plantón incluyó pedidos políticos, como rechazar al nuevo gobierno y liberar al expresidente Pedro Castillo.",
    fuentes: [
      { medio: "El Financiero (EFE)", fecha: "16 jun 2026", titulo: "Víctimas de protestas en Perú rechazan a Keiko Fujimori como presidenta", url: "https://www.elfinanciero.com.mx/mundo/2026/06/16/victimas-de-protestas-en-peru-rechazan-a-keiko-fujimori-como-presidenta-es-hija-de-un-dictador/" }
    ]
  },
  {
    id: "lizeth", cat: "justicia", regiones: ["Lima y Callao"], tema: "Caso Lizeth Marzano",
    frase: "Justicia para Lizeth",
    dato: "La deportista nacional Lizeth Marzano Noguera murió atropellada el 17 de febrero mientras corría en San Isidro. El conductor huyó sin auxiliarla. El 18 de noviembre, el Poder Judicial amplió la prisión preventiva del investigado hasta el 24 de agosto de 2027, y la Fiscalía pidió 7 años y 1 mes de cárcel. Los padres de Lizeth fueron admitidos como actor civil y piden una reparación de S/6,88 millones.",
    contexto: "El investigado, Adrián Villar, es procesado por homicidio culposo, omisión de socorro y fuga; el pedido fiscal aún no es una sentencia y el caso sigue en etapa intermedia. Su defensa atribuye el accidente a un problema de salud. La periodista Marisel Linares, dueña del vehículo, fue incluida como tercera civilmente responsable; su defensa sostiene que se le atribuyen conductas no probadas, y ambas defensas apelaron. La Fiscalía pidió sobreseer la investigación contra ella por presunto encubrimiento, por su vínculo familiar con Villar; el juez aún debe decidir.",
    fuentes: [
      { medio: "Infobae Perú", fecha: "24 nov 2026", titulo: "Padres de Lizeth Marzano exigen reparación de casi S/7 millones a Adrián Villar y Marisel Linares", url: "https://www.infobae.com/peru/2026/11/24/padres-de-lizeth-marzano-exigen-reparacion-de-casi-s7-millones-a-adrian-villar-y-marisel-linares/" },
      { medio: "Infobae Perú", fecha: "18 nov 2026", titulo: "Caso Lizeth Marzano: PJ amplía por nueve meses la prisión preventiva contra Adrián Villar", url: "https://www.infobae.com/peru/2026/11/18/caso-lizeth-marzano-pj-amplia-por-nueve-meses-la-prision-preventiva-contra-adrian-villar-por-muerte-de-deportista/" },
      { medio: "Caretas", fecha: "18 nov 2026", titulo: "Poder Judicial amplía por nueve meses la prisión preventiva de Adrián Villar", url: "https://caretas.pe/?p=845358" },
      { medio: "Caretas", fecha: "18 nov 2026", titulo: "Marisel Linares podría quedar fuera del proceso por encubrimiento: el argumento de la Fiscalía", url: "https://caretas.pe/?p=845391" },
      { medio: "La República", fecha: "27 oct 2026", titulo: "Caso Lizeth Marzano: Marisel Linares pide archivar investigación en su contra", url: "https://larepublica.pe/sociedad/2026/10/27/caso-lizeth-marzano-periodista-marisel-linares-pide-archivar-investigacion-en-su-contra-por-atropello-de-deportista-en-san-isidro-1676565" },
      { medio: "El Peruano", fecha: "31 mar 2026", titulo: "PJ ratifica 9 meses de prisión preventiva para Adrián Villar", url: "https://www.elperuano.pe/noticia/292472-pj-ratifica-9-meses-de-prision-preventiva-para-adrian-villar-por-muerte-de-lizeth-marzano" },
      { medio: "RPP", fecha: "26 feb 2026", titulo: "Caso Lizeth Marzano: atropello, fuga y presunto encubrimiento", url: "https://rpp.pe/peru/actualidad/caso-lizeth-marzano-atropello-fuga-y-presunto-encubrimiento-complican-a-adrian-villar-y-su-entorno-noticia-1677602" }
    ]
  },
  {
    id: "javier-prado", cat: "justicia", regiones: ["Lima y Callao"], tema: "Caso Javier Prado",
    frase: "Justicia para Christian y Joseph",
    dato: "En 2019, la camioneta que conducía Melisa González Gagliuffi atropelló a varios jóvenes en la avenida Javier Prado. Murieron Christian Buitrón y Joseph Huashuayo. Fue condenada a seis años de prisión en 2022, pero en 2023 la pena se cambió por un grillete electrónico.",
    contexto: "Es un caso de 2019 que sigue vigente como reclamo de las familias. En 2022 figuró como no habida y el Mininter ofreció S/30.000 por información; la jueza que aprobó el grillete sostuvo que no estuvo prófuga. El padre de Joseph cuestiona la medida.",
    fuentes: [
      { medio: "RPP", fecha: "7 jun 2022", titulo: "Melisa Gonzáles Gagliuffi es condenada a 6 años de cárcel por causar la muerte de dos personas", url: "https://rpp.pe/lima/judiciales/melisa-gonzales-gagliuffi-es-condenada-a-6-anos-de-carcel-por-causar-la-muerte-de-dos-personas-noticia-1410218" },
      { medio: "Exitosa", fecha: "19 may 2023", titulo: "Melisa González Gagliuffi siempre ha estado en la clandestinidad, señaló padre de Joseph Huashuayo", url: "https://www.exitosanoticias.pe/actualidad/melisa-gonzalez-gagliuffi-siempre-ha-estado-clandestinidad-asi-lo-senalo-padre-joseph-huashuayo-n99396/amp" }
    ]
  },
  {
    id: "fiscales", cat: "justicia", regiones: ["Nacional"], tema: "Instituciones",
    frase: "Independencia para fiscales y jueces",
    dato: "El Congreso inhabilitó por 10 años a la fiscal suprema Delia Espinoza en diciembre de 2025 y de nuevo en mayo de 2026. Un juzgado declaró inaplicable la primera sanción.",
    contexto: "El Congreso la acusó de no aplicar correctamente la Ley 32130. La segunda inhabilitación sigue vigente.",
    fuentes: [
      { medio: "RPP", fecha: "28 may 2026", titulo: "PJ declara inaplicable una primera inhabilitación que el Congreso le impuso a Delia Espinoza", url: "https://rpp.pe/politica/judiciales/pj-declara-inaplicable-una-primera-inhabilitacion-que-el-congreso-le-impuso-a-delia-espinoza-noticia-1690565" }
    ]
  },
  {
    id: "feminicidios", cat: "mujeres", regiones: ["Nacional"], tema: "Feminicidio",
    frase: "Ni una menos",
    dato: "Según la Defensoría del Pueblo, entre enero y octubre de 2026 hubo 124 feminicidios y 99 tentativas en el Perú: más de 12 mujeres asesinadas por mes.",
    contexto: "El programa Warmi Ñan del Ministerio de la Mujer reporta 117 casos con características de feminicidio en el mismo periodo; las cifras varían según la institución. En todo 2025 se registraron 134 feminicidios.",
    fuentes: [
      { medio: "La República", fecha: "2 dic 2026", titulo: "Más de 7.000 alertas por mujeres desaparecidas en 2026: el 64% fueron niñas y adolescentes", url: "https://larepublica.pe/sociedad/2026/12/02/mas-de-7000-alertas-por-mujeres-desaparecidas-en-2026-ninas-y-adolescentes-son-las-mas-afectadas-73000" },
      { medio: "Infobae Perú", fecha: "24 nov 2026", titulo: "Feminicidios en Perú: cerca de 11 mujeres fueron asesinadas cada mes en 2026", url: "https://www.infobae.com/peru/2026/11/24/feminicidios-en-peru-cerca-de-11-mujeres-fueron-asesinadas-cada-mes-en-2026/" },
      { medio: "Infobae Perú", fecha: "14 set 2026", titulo: "Feminicidios en Perú: 67 víctimas en seis meses", url: "https://www.infobae.com/peru/2026/09/14/feminicidios-en-peru-67-victimas-en-seis-meses-y-casos-que-siguen-sin-justicia-por-fugas-demoras-y-decisiones-judiciales-pendientes/" },
      { medio: "ATV", fecha: "2026", titulo: "Feminicidios en Perú: 134 casos en 2025", url: "https://www.atv.pe/noticia/feminicidios-peru-2025-2026/" }
    ]
  },
  {
    id: "borrar-feminicidio", cat: "mujeres", regiones: ["Nacional"], tema: "Proyecto de ley",
    frase: "El feminicidio existe: no lo borren",
    dato: "Un proyecto de la congresista Milagros Jáuregui (Renovación Popular) propone sacar el delito de feminicidio del Código Penal y reemplazarlo por el de asesinato de la pareja.",
    contexto: "El proyecto aún no se debate en comisión. Se apoya en un argumento de igualdad; organizaciones de mujeres advierten que debilitaría las estadísticas y la prevención.",
    fuentes: [
      { medio: "La República", fecha: "3 may 2026", titulo: "Feminicidios en 2026 y un proyecto del Congreso que busca borrarlos del Código Penal", url: "https://larepublica.pe/sociedad/2026/05/03/hasta-38-feminicidios-en-2026-y-un-proyecto-del-congreso-que-busca-borrarlos-del-codigo-penal-ntpe-299133" }
    ]
  },
  {
    id: "educacion", cat: "educacion", regiones: ["Nacional"], tema: "Presupuesto",
    frase: "6% del PBI para educación",
    dato: "El Sutep afirma que el presupuesto educativo propuesto para 2027 equivale a 4,9% del PBI, por debajo del 6% que reclama. Por eso convocó un paro nacional el 29 de octubre.",
    contexto: "<b>Dato de parte:</b> el 4,9% es cálculo del sindicato. El Minedu reportó que más del 95% de docentes asistió el día del paro y anunció descuentos a quienes faltaron.",
    fuentes: [
      { medio: "Infobae Perú", fecha: "26 oct 2026", titulo: "SUTEP anuncia paro nacional contra el Gobierno para el 29 de octubre", url: "https://www.infobae.com/peru/2026/10/26/sutep-anuncia-paro-nacional-contra-el-gobierno-durante-el-viaje-de-keiko-fujimori-a-el-salvador/" },
      { medio: "El Peruano", fecha: "29 oct 2026", titulo: "Minedu reporta asistencia normal de docentes ante el paro convocado por el Sutep", url: "https://elperuano.pe/noticia/307925-minedu-reporta-asistencia-normal-de-docentes-ante-el-paro-convocado-por-el-sutep" }
    ]
  },
  {
    id: "essalud", cat: "salud", regiones: ["Lima y Callao", "Nacional"], tema: "EsSalud",
    frase: "Citas y medicinas para los asegurados",
    dato: "Pacientes de EsSalud denuncian esperas de meses y falta de medicinas; reportes citan un desabastecimiento de más de 55% en algunas regiones. EsSalud ha tenido 13 presidentes ejecutivos desde 2019.",
    contexto: "El presidente ejecutivo de EsSalud aseguró que existe presupuesto para mejorar el abastecimiento, y la institución anunció que llevaría el desabastecimiento a cero.",
    fuentes: [
      { medio: "Panamericana", fecha: "23 jun 2026", titulo: "EsSalud en crisis: pacientes denuncian falta de citas y medicamentos", url: "https://panamericana.pe/24horas/locales/470262-essalud-crisis-pacientes-denuncian-falta-citas-medicamentos-colapso-hospitales" },
      { medio: "El Peruano", fecha: "2026", titulo: "EsSalud anuncia que al 31 de julio se habrá reducido a cero desabastecimiento de medicinas", url: "https://elperuano.pe/noticia/300348-essalud-anuncia-que-al-31-de-julio-se-habra-reducido-a-cero-desabastecimiento-de-medicinas" }
    ]
  },
  {
    id: "anemia", cat: "salud", regiones: ["Nacional"], tema: "Niñez",
    frase: "Ningún niño con anemia",
    dato: "Según la ENDES 2025, el 34,9% de niñas y niños de 6 a 35 meses tiene anemia: más de uno de cada tres.",
    contexto: "La cifra bajó desde 43,1% en 2023.",
    fuentes: [
      { medio: "El Peruano", fecha: "19 jun 2026", titulo: "Resultados de la ENDES 2025 destacan reducción de la anemia", url: "https://elperuano.pe/noticia/298332-resultados-de-la-endes-2025-destaca-avances-en-vacunacion-infantil-y-reduccion-de-la-anemia" }
    ]
  },
  {
    id: "pobreza", cat: "economia", regiones: ["Nacional"], tema: "Pobreza",
    frase: "Uno de cada cuatro peruanos es pobre",
    dato: "El INEI informó que la pobreza monetaria alcanzó al 25,7% de la población en 2025. La pobreza extrema afecta a 1,6 millones de personas.",
    contexto: "La pobreza bajó 1,9 puntos frente a 2024, pero todavía no regresa a los niveles de hace seis años.",
    fuentes: [
      { medio: "El Peruano", fecha: "5 may 2026", titulo: "INEI: pobreza se redujo en 1.9% en el 2025 y afecta al 25.7% de peruanos", url: "https://elperuano.pe/noticia/295035-inei-pobreza-se-redujo-en-19-en-el-2025-y-afecta-al-257-de-peruanos" },
      { medio: "La República", fecha: "5 may 2026", titulo: "Pobreza baja a 25,7% pero no logra romper el rezago de hace seis años", url: "https://larepublica.pe/economia/2026/05/05/pobreza-golpea-a-88-millones-de-peruanos-baja-a-257-pero-no-logra-romper-el-rezago-de-hace-seis-anos-hnews-260760" }
    ]
  },
  {
    id: "informalidad", cat: "economia", regiones: ["Nacional"], tema: "Empleo",
    frase: "Trabajo formal, con derechos",
    dato: "Según el INEI, el 69,8% de los trabajadores ocupados fue informal entre abril de 2025 y marzo de 2026.",
    contexto: "Solo el 30,2% tuvo un empleo formal en ese periodo.",
    fuentes: [
      { medio: "Infomercado", fecha: "21 may 2026", titulo: "Informalidad laboral en Perú llega al 70% según el INEI", url: "https://infomercado.pe/informalidad-laboral-en-peru-llega-al-70-segun-el-inei/" }
    ]
  },
  {
    id: "combustible", cat: "economia", regiones: ["Lima y Callao"], tema: "Combustible",
    frase: "Combustible a precio justo",
    dato: "En agosto de 2026, el galón de diésel llegó a S/26,49 en grifos de La Victoria, en Lima.",
    contexto: "Especialistas atribuyen el alza al conflicto en Medio Oriente y a que el Perú depende de importar crudo y derivados.",
    fuentes: [
      { medio: "Panamericana", fecha: "13 ago 2026", titulo: "Alza de combustible: precio de la gasolina en Lima llega a S/24", url: "https://panamericana.pe/buenosdiasperu/locales/472683-alza-combustible-precio-gasolina-lima-llega-s-24-petroleo-s-25" }
    ]
  },
  {
    id: "elnino", cat: "clima", regiones: ["Norte", "Nacional"], tema: "El Niño",
    frase: "Prevenir cuesta menos que reconstruir",
    dato: "El 3 de noviembre, el Gobierno declaró en emergencia 1.380 distritos, más del 70% del país, por las lluvias de El Niño. Según el Cenepred, más de 9,3 millones de personas viven en zonas de alto riesgo de inundaciones y deslizamientos.",
    contexto: "Esa emergencia rige 60 días; Tumbes y Piura son las regiones más golpeadas. El 6 de diciembre, el Gobierno oficializó con el Decreto de Urgencia 021-2026 un bono único de S/200 para unos 2,7 millones de personas pobres en 344 distritos de riesgo, con una inversión de más de S/538 millones. También anunció una estrategia de prevención de unos US$1.231 millones. Credicorp Capital estima que El Niño costará unos S/16 mil millones entre 2026 y 2027. El 10 de diciembre Piura tuvo su segunda lluvia más intensa en 50 años, y según el ministro Marco Vinelli, jefe del Comando del Fenómeno El Niño, Tumbes ya acumula el 90% de las lluvias de todo El Niño 2017.",
    fuentes: [
      { medio: "Infobae Perú", fecha: "11 dic 2026", titulo: "Piura soportó su segunda lluvia más intensa en 50 años: ministro Vinelli advierte por el avance de las lluvias", url: "https://www.infobae.com/peru/2026/12/12/piura-soporto-su-segunda-lluvia-mas-intensa-en-50-anos-ministro-vinelli-advierte-por-el-avance-de-las-lluvias/" },
      { medio: "El Comercio", fecha: "6 dic 2026", titulo: "Fenómeno El Niño: Gobierno oficializa bono extraordinario de S/ 200 por única vez", url: "https://elcomercio.pe/economia/peru/fenomeno-el-nino-gobierno-aprueba-un-bono-extraordinario-de-200-soles-para-cerca-de-27-millones-de-personas-en-situacion-de-riesgo-ultimas-noticia/" },
      { medio: "Primicias (EFE)", fecha: "3 nov 2026", titulo: "Perú declara emergencia en más del 70% de sus municipios por lluvias de El Niño", url: "https://www.primicias.ec/internacional/peru-emergencia-fenomeno-nino-municipios-lluvias-inundaciones-136308/" },
      { medio: "Primicias (EFE)", fecha: "jun 2026", titulo: "Casi 800 municipios en Perú son declarados en emergencia por El Niño", url: "https://www.primicias.ec/internacional/peru-declara-emergencia-municipios-fenomeno-nino-lluvias-126994/" },
      { medio: "El Comercio", fecha: "2026", titulo: "Fenómeno El Niño: el costo de llegar tarde", url: "https://elcomercio.pe/opinion/editorial/fenomeno-el-nino-el-costo-de-llegar-tarde-noticia/" },
      { medio: "Expreso (Ecuador)", fecha: "2026", titulo: "Gobierno interino de Perú anuncia medidas ante El Niño", url: "https://www.expreso.ec/internacional/gobierno-peru-anuncia-medidas-afrontar-fenomeno-nino-288506.html" }
    ]
  },
  {
    id: "incendios", cat: "clima", regiones: ["Sur andino"], tema: "Incendios",
    frase: "El fuego en los Andes también es emergencia",
    dato: "En octubre, incendios en el sur andino arrasaron cientos de hectáreas y dejaron víctimas entre comuneros y bomberos. Colectivos piden una comisión investigadora.",
    contexto: "A escala nacional, datos satelitales de Copernicus ubican el área quemada en 2026 por debajo del promedio de 20 años. El daño se concentra en zonas puntuales.",
    fuentes: [
      { medio: "Infobae Perú", fecha: "25 oct 2026", titulo: "Marcha contra la inseguridad y por efectos del Fenómeno El Niño", url: "https://www.infobae.com/peru/2026/10/25/marcha-contra-la-inseguridad-y-por-efectos-del-fenomeno-el-nino-se-realiza-este-sabado-24-de-octubre-en-lima-cusco-arequipa/" },
      { medio: "Current Wildfires (Copernicus GWIS)", fecha: "oct 2026", titulo: "Incendio cerca de Cahuanuyo y panorama nacional", url: "https://currentwildfires.com/es/incendio/wildfire-near-cahuanuyo-pe-2026/" }
    ]
  },
  {
    id: "mineria", cat: "ambiente", regiones: ["Amazonía", "Norte"], tema: "Minería ilegal",
    frase: "Fuera la minería ilegal de nuestros ríos",
    dato: "La PCM estima que la minería ilegal mueve más de US$12 mil millones, ha depredado más de 140 mil hectáreas de bosque y contaminado con mercurio al menos 225 cuerpos de agua.",
    contexto: "Son cifras oficiales presentadas en un evento del sector. El Gobierno reporta más de 130 operativos al mes en 2026.",
    fuentes: [
      { medio: "Reporte Minero", fecha: "5 may 2026", titulo: "Minería ilegal en Perú: interdicciones y estrategia de la PCM", url: "https://www.reporteminero.cl/noticia/noticias/2026/05/mineria-ilegal-peru-interdicciones-pcm-proexplo-2026" }
    ]
  },
  {
    id: "derrame", cat: "ambiente", regiones: ["Amazonía"], tema: "Derrame",
    frase: "El Amazonas no es un basurero",
    dato: "En abril de 2026 una embarcación que llevaba crudo a Brasil derramó más de 285 barriles en el río Amazonas, en Maynas (Loreto), según el OEFA. Cientos de familias se quedaron sin agua.",
    contexto: "El OEFA ordenó la limpieza total de las zonas afectadas.",
    fuentes: [
      { medio: "Infobae Perú", fecha: "14 abr 2026", titulo: "Río Amazonas: más de 285 barriles de petróleo crudo vertidos", url: "https://www.infobae.com/peru/2026/04/14/rio-amazonas-sufre-grave-contaminacion-mas-de-285-barriles-de-petroleo-crudo-fueron-vertidos-y-dejan-a-familias-sin-agua/" },
      { medio: "Gestión", fecha: "2026", titulo: "OEFA ordena limpieza total de áreas afectadas por derrame en el río Amazonas", url: "https://gestion.pe/peru/oefa-ordena-limpieza-total-de-areas-afectadas-por-derrame-de-petroleo-en-el-rio-amazonas-noticia/" }
    ]
  },
  {
    id: "agua", cat: "ambiente", regiones: ["Nacional"], tema: "Agua",
    frase: "Agua segura en cada casa",
    dato: "Más de 21 millones de peruanos, el 61,5% de la población, no tienen agua gestionada de manera segura, según el Ministerio de Vivienda.",
    contexto: "Segura quiere decir disponible dentro de la casa, todo el día y libre de contaminación. Mucha gente tiene acceso al agua, pero no con esas tres condiciones.",
    fuentes: [
      { medio: "Caretas", fecha: "1 oct 2026", titulo: "Más de 21 millones de peruanos no acceden a agua potable gestionada de manera segura", url: "https://caretas.pe/?p=837271" }
    ]
  },
  {
    id: "homicidios", cat: "seguridad", regiones: ["Nacional"], tema: "Homicidios",
    frase: "Siete asesinatos al día no son normales",
    dato: "Según el Sinadef, noviembre de 2026 cerró con unos 203 homicidios, casi 7 por día: el promedio diario más alto del año. Con datos de la PNP, la cifra sube a 251 homicidios en noviembre, más de 8 por día, y a 2.312 entre enero y noviembre.",
    contexto: "Las cifras del Sinadef son preliminares y suben a medida que se registran las actas (1.984 de enero a noviembre). Los datos de la PNP fueron sistematizados por el analista Juan Carbajal. El ministro del Interior, César Astudillo, sostiene que los homicidios tienen una tendencia decreciente y anunció S/116 millones para escuelas de la PNP y 1.600 patrulleros.",
    fuentes: [
      { medio: "La República", fecha: "13 dic 2026", titulo: "Más de 8 asesinatos al día: la violencia que las cifras oficiales no terminan de contar", url: "https://larepublica.pe/sociedad/2026/12/13/mas-de-8-asesinatos-al-dia-la-violencia-que-las-cifras-oficiales-no-terminan-de-contar-633282" },
      { medio: "La República", fecha: "7 dic 2026", titulo: "Perú registra casi 7 homicidios al día: noviembre alcanza el promedio diario más alto del 2026, según el Sinadef", url: "https://larepublica.pe/sociedad/2026/12/07/peru-registra-casi-7-homicidios-al-dia-noviembre-alcanza-el-promedio-diario-mas-alto-del-2026-segun-el-sinadef-656019" },
      { medio: "Noticias Trujillo", fecha: "2 dic 2026", titulo: "¡Siniestro balance! Perú registra 1 asesinato cada 4 horas, según Sinadef", url: "https://noticiastrujillo.pe/noticia/siniestro-balance-peru-registra-1-asesinato-cada-4-horas-segun-sinadef" },
      { medio: "La República", fecha: "25 nov 2026", titulo: "Ministro César Astudillo anuncia que PNP registró un promedio de 6.9 homicidios diarios", url: "https://larepublica.pe/politica/2026/11/24/ministro-cesar-astudillo-anuncia-que-pnp-registro-un-promedio-diario-de-homicidios-de-69-hnews-1989288" },
      { medio: "La República", fecha: "22 nov 2026", titulo: "Comando Unificado cumple 44 días con 270 homicidios: asesinatos aumentaron en un 15,9%", url: "https://larepublica.pe/sociedad/2026/11/22/comando-unificado-cumple-44-dias-con-270-homicidios-asesinatos-aumentaron-en-un-159-en-el-pais-783090" },
      { medio: "Correo", fecha: "1 nov 2026", titulo: "Tasa de homicidios subió a 6,4 por día en octubre", url: "https://diariocorreo.pe/politica/tasa-de-homicidios-subio-a-64-por-dia-en-octubre-noticia/" },
      { medio: "El Peruano", fecha: "2026", titulo: "Homicidios en el Perú muestran una tendencia decreciente, asegura el ministro Astudillo", url: "https://elperuano.pe/noticia/307345-homicidios-en-el-peru-muestran-una-tendencia-decreciente-asegura-el-ministro-astudillo" },
      { medio: "El Búho", fecha: "2 set 2026", titulo: "Homicidios siguen imparables en el Perú durante la gestión de Keiko Fujimori", url: "https://elbuho.pe/2026/09/homicidios-siguen-imparables-en-el-peru-durante-la-gestion-de-keiko-fujimori/" }
    ]
  },
  {
    id: "transito", cat: "transporte", regiones: ["Nacional"], tema: "Seguridad vial",
    frase: "Llegar vivo no debería ser suerte",
    dato: "Hasta el 23 de noviembre de 2026, el Sinadef registró 3.051 muertes por accidentes de tránsito: ya más que en todo 2025 (3.027) y la cifra más alta de los últimos seis años.",
    contexto: "Aún faltan los últimos días de noviembre y todo diciembre. La PNP registró 56.210 siniestros viales hasta setiembre.",
    fuentes: [
      { medio: "La República", fecha: "28 nov 2026", titulo: "Perú supera los 3.000 fallecidos por accidentes de tránsito y alcanza su cifra más alta de los últimos seis años", url: "https://larepublica.pe/sociedad/2026/11/28/peru-supera-los-3000-fallecidos-por-accidentes-de-transito-y-alcanza-su-cifra-mas-alta-de-los-ultimos-seis-anos-294057" },
      { medio: "El Peruano", fecha: "27 jul 2026", titulo: "Registran 1,881 fallecidos por accidentes de tránsito", url: "https://elperuano.pe/noticia/301124-registran-1881-fallecidos-por-accidentes-de-transito" }
    ]
  },
  {
    id: "ninas-madres", cat: "mujeres", regiones: ["Nacional"], tema: "Niñez",
    frase: "Niñas, no madres",
    dato: "Según el Minsa, 993 niñas menores de 14 años fueron madres en el Perú en 2025.",
    contexto: "Plan International advirtió que más de 70 niñas de hasta 14 años dieron a luz solo en los dos primeros meses de 2026.",
    fuentes: [
      { medio: "El Búho", fecha: "22 feb 2026", titulo: "En el 2025, 993 niñas menores de 14 años fueron madres en el Perú", url: "https://elbuho.pe/?p=413944" },
      { medio: "RPP", fecha: "26 feb 2026", titulo: "En lo que va del 2026, más de 70 niñas de hasta 14 años fueron madres", url: "https://rpp.pe/lima/actualidad/cifra-alarmante-solo-en-lo-que-va-del-2026-mas-de-70-ninas-de-hasta-14-anos-fueron-madres-noticia-1677691" }
    ]
  },
  {
    id: "colegios", cat: "educacion", regiones: ["Nacional"], tema: "Infraestructura",
    frase: "Colegios que no se caigan",
    dato: "Más de 26 mil colegios públicos tienen daños estructurales: casi la mitad de los cerca de 55 mil locales escolares que administra el Minedu.",
    contexto: "El Gobierno formalizó medidas para atenderlos mediante un decreto supremo.",
    fuentes: [
      { medio: "El Búho", fecha: "27 ago 2026", titulo: "Más de 26 mil colegios públicos en todo el Perú presentan daños estructurales", url: "https://elbuho.pe/?p=433735" }
    ]
  },
  {
    id: "hospitales", cat: "salud", regiones: ["Nacional", "Sur andino", "Norte"], tema: "Obras",
    frase: "Hospitales terminados, no abandonados",
    dato: "La Contraloría reporta 55 obras de salud paralizadas, con una inversión de S/4.574 millones. Piura, Puno y Cusco tienen siete cada una.",
    contexto: "Según la Contraloría, las causas principales son contratos incumplidos, falta de recursos y expedientes técnicos deficientes.",
    fuentes: [
      { medio: "La República", fecha: "1 ago 2026", titulo: "S/4.574 millones atrapados: 55 hospitales y centros de salud siguen paralizados", url: "https://larepublica.pe/sociedad/2026/08/01/s4574-millones-atrapados-55-hospitales-y-centros-de-salud-siguen-paralizados-en-el-peru-1029180" }
    ]
  },
  {
    id: "dengue", cat: "salud", regiones: ["Norte"], tema: "Dengue",
    frase: "El dengue también mata",
    dato: "Según el CDC del Minsa, hasta el 7 de diciembre de 2026 hubo 222 muertes asociadas al dengue (186 confirmadas y 36 en investigación). 52 de los fallecidos eran menores de edad. La Libertad, Lambayeque y Piura concentran más casos.",
    contexto: "Los casos superan los 136 mil, cuatro veces más que en 2025. La última semana de noviembre tuvo el mayor número de muertes del año. El 13 de diciembre el Gobierno declaró la emergencia sanitaria nacional por 90 días. El ministro de Salud, Luis Dyer, amplió la vacunación a personas de 6 a 20 años; los adultos mayores, el grupo con mayor letalidad, no están incluidos en la campaña gratuita.",
    fuentes: [
      { medio: "El Comercio", fecha: "8 dic 2026", titulo: "Dengue en el Perú: muertes aumentan a 222 y última semana de noviembre registra el mayor número de fallecidos del año", url: "https://elcomercio.pe/peru/dengue-en-el-peru-muertes-aumentan-a-222-y-ultima-semana-de-noviembre-registra-el-mayor-numero-de-fallecidos-del-ano-noticia/" },
      { medio: "Infobae Perú", fecha: "10 dic 2026", titulo: "Dengue en Perú: 52 menores han fallecido con la enfermedad y 40 de ellos tenían menos de 12 años, según Minsa", url: "https://www.infobae.com/peru/2026/12/10/dengue-en-peru-52-menores-han-fallecido-con-la-enfermedad-y-40-de-ellos-tenian-menos-de-12-anos-segun-minsa/" },
      { medio: "La República", fecha: "6 dic 2026", titulo: "Dengue supera los 140 mil casos y 176 muertes en Perú: lluvias por El Niño agravan el riesgo de contagio", url: "https://larepublica.pe/sociedad/2026/12/06/dengue-supera-los-140-mil-casos-y-176-muertes-en-peru-lluvias-por-el-nino-agravan-el-riesgo-de-contagio-566700" },
      { medio: "RPP", fecha: "2 dic 2026", titulo: "Dengue en Perú: casos superan los 135 mil y reportan 143 fallecidos, según el Minsa", url: "https://rpp.pe/peru/actualidad/dengue-en-peru-cual-es-la-situacion-actual-y-que-regiones-registran-mas-casos-noticia-1720984" },
      { medio: "Exitosa", fecha: "28 ago 2026", titulo: "Perú supera en ocho meses de 2026 el récord de fallecidos por dengue de todo 2025", url: "https://www.exitosanoticias.pe/actualidad/peru-supera-ocho-meses-2026-record-fallecidos-dengue-todo-2025-n182564" }
    ]
  },
  {
    id: "gasto-congreso", cat: "congreso", regiones: ["Nacional"], tema: "Presupuesto",
    frase: "Menos gasto en el Congreso",
    dato: "El presupuesto de apertura del Congreso para 2026 es de S/1.768 millones, frente a unos S/589 millones en 2021.",
    contexto: "El cálculo es de un analista que usó datos de Transparencia. Parte del aumento responde a la vuelta a la bicameralidad, con 130 diputados y 60 senadores. Para 2027, el Congreso aprobó un presupuesto propio de S/1.405 millones, casi S/450 millones menos de lo que proponía el MEF.",
    fuentes: [
      { medio: "La República", fecha: "15 ene 2026", titulo: "Congreso duplicó su gasto anual en solo cuatro años", url: "https://larepublica.pe/politica/2026/01/13/congreso-duplico-su-gasto-anual-de-600-millones-de-soles-paso-a-1200-millones-en-solo-4-anos-hnews-414284" },
      { medio: "Congreso de la República", fecha: "17 nov 2026", titulo: "Pleno ratifica presupuesto del Congreso para 2027", url: "https://comunicaciones.congreso.gob.pe/?p=479806" }
    ]
  },
  {
    id: "petroperu", cat: "economia", regiones: ["Nacional"], tema: "Petroperú",
    frase: "Nuestros impuestos, no más salvatajes",
    dato: "En mayo de 2026 el Gobierno aprobó un nuevo rescate de hasta US$2.500 millones para Petroperú, que ya recibió unos S/18.400 millones en ayudas en los últimos cuatro años.",
    contexto: "El presidente de Petroperú sostiene que es financiamiento privado y no un aporte del Estado. La SNMPE advierte que el Estado asume el riesgo sin una reestructuración real.",
    fuentes: [
      { medio: "Energiminas", fecha: "11 may 2026", titulo: "Aprueban nuevo rescate financiero por US$2,500 millones para Petroperú", url: "https://energiminas.com/2026/05/11/aprueban-nuevo-rescate-financiero-por-us2500-millones-para-petroperu/" }
    ]
  },
  {
    id: "lluvias", cat: "clima", regiones: ["Nacional"], tema: "Lluvias",
    frase: "Que la lluvia no nos deje sin casa",
    dato: "En los primeros tres meses de 2026, las lluvias dejaron 74 muertos y 27.555 damnificados. El 62% de los distritos del país fue declarado en emergencia.",
    contexto: "Las cifras son del Centro de Operaciones de Emergencia Nacional (COEN) y fueron presentadas por el jefe de Indeci.",
    fuentes: [
      { medio: "Exitosa", fecha: "20 mar 2026", titulo: "Lluvias y huaycos en Perú: 74 fallecidos y más de 27 mil damnificados", url: "https://www.exitosanoticias.pe/actualidad/lluvias-huaycos-peru-74-fallecidos-mas-27-mil-damnificados-coen-n171668" }
    ]
  },
  {
    id: "deforestacion", cat: "ambiente", regiones: ["Amazonía"], tema: "Bosques",
    frase: "El oro no vale más que el bosque",
    dato: "En 2025 el Perú fue el país amazónico con más deforestación por minería de oro: 18.200 hectáreas, según el monitoreo MAAP.",
    contexto: "Es más del doble que Brasil, el segundo de la lista, con 7.900 hectáreas.",
    fuentes: [
      { medio: "Actualidad Ambiental (SPDA)", fecha: "24 jun 2026", titulo: "Perú registra la mayor cifra de deforestación amazónica por minería aurífera en el 2025", url: "https://www.actualidadambiental.pe/peru-registra-mayor-cifra-de-deforestacion-amazonica-por-mineria-en-el-2025/" }
    ]
  },
  {
    id: "reinfo", cat: "ambiente", regiones: ["Nacional", "Amazonía", "Norte", "Sur andino"], tema: "Minería informal",
    frase: "Formalización minera sin más prórrogas",
    dato: "El 4 de diciembre de 2026, la Cámara de Diputados aprobó por 77 votos a favor, 17 en contra y 6 abstenciones la ley de pequeña minería y minería artesanal, que cierra el Reinfo el 31 de diciembre de 2026, sin nuevas prórrogas. El 12 de diciembre, el Senado también la aprobó por 40 votos a favor, 13 en contra y 2 abstenciones.",
    contexto: "El Senado amplió el plazo de adecuación a todo 2027, de forma improrrogable y de acceso cerrado, y agregó sanciones penales para concesionarios que faciliten la minería ilegal. Tras la votación, mineros informales levantaron bloqueos en la avenida Abancay y en carreteras del sur. El premier Luis Galarreta dijo que habrá diálogo y que no se perjudicará a quienes se formalicen. Sus defensores (Fuerza Popular, Renovación Popular y Buen Gobierno) dicen que el registro sirvió para blindar a la minería ilegal; el Gobierno también se opuso a prorrogarlo. Juntos por el Perú y Ahora Nación votaron en contra: alegan falta de opiniones técnicas y que miles de familias dependen de la actividad minera.",
    fuentes: [
      { medio: "Congreso de la República", fecha: "12 dic 2026", titulo: "Senado aprueba ley de la pequeña minería y minería artesanal que pone punto final al Reinfo", url: "https://comunicaciones.congreso.gob.pe/noticias/senado-aprueba-ley-de-la-pequena-mineria-y-mineria-artesanal-que-pone-punto-final-al-reinfo/" },
      { medio: "Gestión", fecha: "12 dic 2026", titulo: "Senado aprobó la Ley MAPE y fijó el cierre definitivo del Reinfo", url: "https://gestion.pe/peru/politica/senado-aprobo-la-ley-mape-y-fijo-el-cierre-definitivo-del-reinfo-noticia/" },
      { medio: "Infobae Perú", fecha: "12 dic 2026", titulo: "Mineros liberan avenida Abancay y carreteras ante aprobación de Ley MAPE en el Congreso", url: "https://www.infobae.com/peru/2026/12/13/mineros-liberan-avenida-abancay-y-carreteras-ante-aprobacion-de-ley-mape-en-el-congreso/" },
      { medio: "El Comercio", fecha: "13 dic 2026", titulo: "Fin del Reinfo: Senado aprueba Ley MAPE e incorpora nuevos puntos, ¿cuáles son?", url: "https://elcomercio.pe/politica/fin-del-reinfo-senado-aprueba-ley-mape-e-incorpora-nuevos-puntos-cuales-son-noticia/" },
      { medio: "Congreso de la República", fecha: "4 dic 2026", titulo: "Aprueban Ley de la Pequeña Minería y Minería Artesanal y establecen el cierre definitivo del REINFO al 31 de diciembre de 2026", url: "https://comunicaciones.congreso.gob.pe/noticias/aprueban-ley-de-la-pequena-mineria-y-mineria-artesanal-y-establecen-el-cierre-definitivo-del-reinfo-al-31-de-diciembre-de-2026/" },
      { medio: "RPP", fecha: "4 dic 2026", titulo: "Fin a Reinfo: Pleno de Diputados aprueba dictamen en minoría de ley Mapea", url: "https://rpp.pe/economia/economia/reves-en-el-congreso-pleno-aprueba-dictamen-en-minoria-de-ley-mapea-que-cierra-el-reinfo-el-31-de-diciembre-de-2026-noticia-1721312" },
      { medio: "Gestión", fecha: "4 dic 2026", titulo: "Ley MAPE: Cámara de Diputados aprueba que Reinfo llegue a su fin el 31 de diciembre 2026", url: "https://gestion.pe/economia/ley-mape-camara-de-diputados-aprueba-que-reinfo-llegue-a-su-fin-a-finales-de-este-ano-noticia/" },
      { medio: "El Comercio", fecha: "5 dic 2026", titulo: "Cámara de Diputados aprueba cierre definitivo del Reinfo este 31 de diciembre: ¿cómo votaron las bancadas?", url: "https://elcomercio.pe/politica/la-camara-de-diputados-aprueba-el-cierre-del-reinfo-el-31-de-diciembre-del-2026-como-votaron-las-bancadas-noticia/" }
    ]
  },
  {
    id: "desaparecidas", cat: "mujeres", regiones: ["Nacional", "Lima y Callao"], tema: "Desaparecidas",
    frase: "Búsqueda inmediata para cada desaparecida",
    dato: "Según la Defensoría del Pueblo, entre enero y octubre de 2026 se emitieron 7.017 notas de alerta por mujeres desaparecidas. Solo en octubre fueron 791, y el 64% eran niñas y adolescentes.",
    contexto: "Tres de las 12 víctimas de feminicidio de octubre habían sido reportadas como desaparecidas. La Defensoría recomienda al Ministerio del Interior y a la PNP un nuevo protocolo de búsqueda. La PNP registró 9.445 denuncias por mujeres desaparecidas de enero a setiembre; sus cifras no son equivalentes a las de la Defensoría.",
    fuentes: [
      { medio: "La República", fecha: "2 dic 2026", titulo: "Más de 7.000 alertas por mujeres desaparecidas en 2026: el 64% fueron niñas y adolescentes", url: "https://larepublica.pe/sociedad/2026/12/02/mas-de-7000-alertas-por-mujeres-desaparecidas-en-2026-ninas-y-adolescentes-son-las-mas-afectadas-73000" }
    ]
  },
  {
    id: "inflacion", cat: "economia", regiones: ["Lima y Callao", "Nacional"], tema: "Precios",
    frase: "Comer no debería ser un lujo",
    dato: "El INEI informó que la inflación anual en Lima Metropolitana llegó a 6,27% en noviembre de 2026, la más alta en más de tres años. Solo en noviembre los precios subieron 1,08%. En un año, los alimentos subieron 10,09% y los combustibles 41,27%.",
    contexto: "La meta del BCRP es entre 1% y 3%. Su presidente, Julio Velarde, atribuye el alza sobre todo a factores de oferta, como El Niño y el precio del petróleo; el BCRP subió su tasa de referencia a 4,50% y espera que la inflación baje desde marzo de 2027.",
    fuentes: [
      { medio: "Exitosa", fecha: "1 dic 2026", titulo: "Inflación en Lima supera el 6% por primera vez en más de tres años y llega a 6.27% en noviembre", url: "https://www.exitosanoticias.pe/actualidad/inflacion-lima-supera-6-primera-vez-mas-tres-anos-llega-627-noviembre-n189384" },
      { medio: "Caretas", fecha: "1 dic 2026", titulo: "Inflación en Lima Metropolitana sube a 6,3% y alcanza su nivel más alto en tres años", url: "https://caretas.pe/?p=847889" }
    ]
  },
  {
    id: "cifras-inei", cat: "seguridad", regiones: ["Nacional"], tema: "Transparencia",
    frase: "Queremos cifras reales, no maquilladas",
    dato: "El exjefe del INEI, Gaspar Morán, denunció que desde la PNP lo presionaron para bajar la tasa de homicidios de 10,7 a 7 por cada 100 mil habitantes, y que el 30 de noviembre la PCM le pidió la renuncia. El 6 de diciembre, una resolución suprema dio por concluida su designación.",
    contexto: "La PCM respondió en un comunicado que respeta «la autonomía técnica del INEI y su independencia para producir y difundir estadísticas oficiales», sin referirse a la denuncia sobre la tasa. Morán dice que ganó su cargo por concurso por cuatro años y que llevará el caso a la justicia. Hasta la publicación de estas notas, la PNP no había respondido.",
    fuentes: [
      { medio: "Infobae Perú", fecha: "9 dic 2026", titulo: "PCM defiende independencia del INEI tras la salida de su exjefe, quien denunció presiones por cifras de homicidios", url: "https://www.infobae.com/peru/2026/12/09/pcm-defiende-independencia-del-inei-tras-la-salida-de-su-exjefe-quien-denuncio-presiones-por-cifras-de-homicidios/" },
      { medio: "La República", fecha: "9 dic 2026", titulo: "Exjefe del INEI denuncia que Gobierno de Fujimori lo presionó para modificar cifras de homicidio", url: "https://larepublica.pe/amp/politica/2026/12/08/exjefe-del-inei-denuncia-que-gobierno-de-fujimori-lo-presiono-para-modificar-cifras-de-homicidio-me-siento-vulnerado-por-la-pcm-hnews-324952" },
      { medio: "El Búho", fecha: "8 dic 2026", titulo: "Gobierno de Fujimori presionó al INEI para rebajar cifras de homicidios", url: "https://elbuho.pe/2026/12/gobierno-de-fujimori-presiono-al-inei-para-rebajar-cifras-de-homicidios/" }
    ]
  },
  {
    id: "emergencia-sanitaria", cat: "salud", regiones: ["Nacional", "Norte"], tema: "Emergencia sanitaria",
    frase: "Camas UCI para todos, no colas",
    dato: "El 13 de diciembre de 2026, el Gobierno declaró la emergencia sanitaria nacional por 90 días (Decreto Supremo 021-2026-SA) por El Niño y el aumento del dengue, la leptospirosis y el sarampión. Según el decreto, la ocupación nacional de camas UCI llega a 89% y está al 100% en Tumbes, Ica, Callao, Tacna y Moquegua.",
    contexto: "El decreto reconoce que las intervenciones regulares de 2026 «resultaron insuficientes» y que los recursos ordinarios se usaron casi por completo. La emergencia cuenta con más de S/300 millones, control larvario en 3,1 millones de viviendas y vacunación contra el dengue de 300 mil personas de 6 a 20 años. Hay 3.193 casos confirmados de sarampión en 23 departamentos y el Callao.",
    fuentes: [
      { medio: "El Comercio", fecha: "13 dic 2026", titulo: "Fenómeno El Niño: Minsa declara emergencia sanitaria nacional por riesgo de brotes y epidemias de enfermedades por 90 días", url: "https://elcomercio.pe/lima/sucesos/fenomeno-el-nino-minsa-declara-emergencia-sanitaria-nacional-por-riesgo-de-brotes-y-epidemias-de-enfermedades-por-90-dias-ultimas-noticia/" },
      { medio: "Infobae Perú", fecha: "13 dic 2026", titulo: "Perú declara emergencia sanitaria nacional por 90 días ante aumento del dengue, leptospirosis y sarampión", url: "https://www.infobae.com/peru/2026/12/13/peru-declara-emergencia-sanitaria-nacional-por-90-dias-ante-aumento-del-dengue-leptospirosis-y-sarampion-en-medio-del-fenomeno-el-nino/" }
    ]
  },
  {
    id: "gasto-prevencion", cat: "clima", regiones: ["Norte", "Nacional"], tema: "Prevención",
    frase: "La plata de prevención, gastada a tiempo",
    dato: "Según datos del MEF citados por La República, ocho gobiernos regionales ejecutaron menos del 70% de sus recursos para desastres: unos S/155,5 millones siguen sin gastarse de más de S/330 millones. Al 10 de diciembre, la Defensoría registraba 115 zonas en alerta por inundaciones en nueve departamentos, con 139 colegios y 25 establecimientos de salud expuestos.",
    contexto: "El gobernador regional de Áncash, Koki Noriega, sostiene que el Gobierno no ha transferido presupuesto por decreto supremo a las regiones; según el MEF, Áncash ejecutó el 62,1% de lo que recibió. El Cenepred calcula más de cinco millones de personas en zonas de alta susceptibilidad a inundaciones entre diciembre y febrero.",
    fuentes: [
      { medio: "La República", fecha: "10 dic 2026", titulo: "Lluvias por El Niño continúan golpeando varias regiones: puentes destruidos, inundaciones y millones de personas en riesgo", url: "https://larepublica.pe/sociedad/2026/12/10/lluvias-por-el-nino-continuan-golpeando-varias-regiones-puentes-destruidos-inundaciones-y-millones-de-personas-en-riesgo-669940" }
    ]
  },
  {
    id: "diputado-ebrio", cat: "congreso", regiones: ["Lima y Callao", "Nacional"], tema: "Ética parlamentaria",
    frase: "Nadie por encima de la ley",
    dato: "Según un acta policial citada por El Comercio, el diputado por Cusco Heber López Letona (Obras) fue detenido la madrugada del domingo 13 de diciembre de 2026 en Miraflores. Habría huido tras un choque, chocado un patrullero durante la persecución y su dosaje etílico dio 1,46 gramos de alcohol por litro de sangre. El límite legal es 0,5.",
    contexto: "López es investigado por conducción en estado de ebriedad; no ha sido condenado. La nota no recoge su versión. Su abogado, Elio Riera, asumiría la defensa, y el vocero de Obras, Raúl Camargo, dijo que los abogados están viendo el caso. La Comisión de Ética de la Cámara de Diputados sesionaría de forma extraordinaria el martes 15 de diciembre para evaluarlo.",
    fuentes: [
      { medio: "El Comercio", fecha: "14 dic 2026", titulo: "¿Quién es Heber López, el diputado detenido por conducir en presunto estado de ebriedad y darse a la fuga?", url: "https://elcomercio.pe/politica/actualidad/quien-es-heber-lopez-el-diputado-detenido-por-conducir-en-presunto-estado-de-ebriedad-y-darse-a-la-fuga-noticia/" }
    ]
  }
];
