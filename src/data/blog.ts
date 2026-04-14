import type { LucideIcon } from "lucide-react"
import { Bot, Cpu, TrendingUp, Users, Briefcase } from "lucide-react"

export interface BlogPost {
    id: string
    slug: string
    title: string
    excerpt: string
    category: string
    author: string
    authorRole: string
    date: string
    readTime: string
    tags: string[]
    icon: LucideIcon
    color: string
    content: string  // HTML
}

export const categories = ["Todos", "Agentes IA", "Modelos y Mercado", "Futuro del Trabajo", "Ingeniería", "Tendencias"]

export const posts: BlogPost[] = [
    {
        id: "claude-managed-agents",
        slug: "claude-managed-agents",
        title: "Claude Managed Agents: el salto de Anthropic hacia la IA autónoma empresarial",
        excerpt: "Anthropic lleva los agentes de IA de la demo al runtime productivo. Qué son los Managed Agents y por qué importan para CTOs en LATAM.",
        category: "Agentes IA",
        author: "José Incera",
        authorRole: "Estratega en Data Science",
        date: "14 Abr, 2026",
        readTime: "6 min lectura",
        tags: ["Anthropic", "Claude", "Agentes IA", "MCP", "LATAM"],
        icon: Bot,
        color: "#FF9980",
        content: `
<p>Durante buena parte de 2024 y 2025, los agentes de IA vivieron atrapados en un limbo incómodo: demos espectaculares en Twitter, pilotos prometedores en Fortune 500, y una realidad operativa llena de loops rotos, contextos perdidos y facturas impredecibles. En abril de 2026, con la consolidación de <strong>Claude Managed Agents</strong> dentro del Claude Agent SDK, Anthropic propone cerrar esa brecha y mover los agentes del cuaderno del desarrollador al runtime de producción.</p>

<h2>Qué son exactamente los Managed Agents</h2>

<p>Un Managed Agent es, en esencia, un agente de Claude cuyo ciclo de vida (planificación, ejecución de herramientas, memoria y recuperación ante fallos) es orquestado por infraestructura administrada por Anthropic, no por el desarrollador. En lugar de escribir un bucle <em>while</em> que llame a la API, manejar reintentos, persistir el estado y limpiar contextos saturados, el desarrollador define el agente de forma declarativa: objetivo, herramientas disponibles, permisos y políticas. Anthropic se encarga del resto.</p>

<p>Técnicamente, esto se apoya en tres pilares: un <strong>runtime persistente</strong> que mantiene estado entre invocaciones, un <strong>sistema de memoria jerárquico</strong> que separa memoria de trabajo, memoria episódica y conocimiento de largo plazo, y una integración nativa con <strong>MCP (Model Context Protocol)</strong>, el estándar abierto que Anthropic lanzó a finales de 2024 y que hoy funciona como el USB-C de las conexiones entre modelos y herramientas externas.</p>

<h2>Por qué no es solo la API en un loop</h2>

<p>La diferencia clave frente a un agente casero está en el manejo del <em>long-horizon</em>. Los Managed Agents pueden pausar, dormir y reanudar tareas que duran horas o días sin perder contexto, gracias a compactación automática de memoria y checkpointing. El SDK también introduce ejecución sandboxed de código, llamadas a herramientas en paralelo y un modelo de permisos granular que permite, por ejemplo, que un agente lea de Jira pero solo escriba en un proyecto específico.</p>

<ul>
  <li><strong>Herramientas nativas:</strong> ejecución de código, navegación web, lectura de archivos y computer use están empaquetadas y gestionadas.</li>
  <li><strong>Memoria gestionada:</strong> resúmenes automáticos, vector stores integrados y recuperación contextual sin que el desarrollador toque un pgvector.</li>
  <li><strong>MCP como lingua franca:</strong> cualquier servidor MCP (Salesforce, GitHub, bases de datos internas) se enchufa sin código pegamento.</li>
  <li><strong>Observabilidad:</strong> trazas completas de cada paso, con replay y auditoría, algo que frameworks como AutoGPT o las primeras versiones de LangChain dejaban al usuario.</li>
</ul>

<h2>Precios y experiencia de desarrollador</h2>

<p>El modelo de cobro combina tokens de Claude Sonnet o Opus con una tarifa por hora de runtime del agente y por uso de memoria persistente. En la práctica, un agente de soporte que corre ocho horas diarias con herramientas moderadas cuesta significativamente menos que mantener la misma lógica sobre infraestructura propia con Lambda más Redis más una cola. El DX se asemeja más a desplegar una Cloud Function que a operar un cluster de LangGraph.</p>

<h2>Frente a OpenAI Assistants y frameworks abiertos</h2>

<p>La Assistants API de OpenAI fue pionera, pero se ha quedado corta en tareas largas y en integraciones no propietarias. AutoGPT y CrewAI, por su parte, ofrecen flexibilidad total a cambio de que el equipo asuma toda la complejidad operativa. Managed Agents se ubica en el medio: menos abierto que LangGraph, más portable que Assistants gracias a MCP, y con el sello de seguridad que Anthropic ha cultivado como diferenciador.</p>

<h2>Qué significa esto para LATAM y México</h2>

<p>Para CTOs en México, Colombia o Brasil, el cálculo cambia. Montar un equipo de plataforma de IA que gestione vector stores, orquestación y observabilidad cuesta entre 300 mil y 800 mil dólares anuales. Los Managed Agents reducen esa barrera: un equipo pequeño de backend puede lanzar un agente de cobranza, reconciliación bancaria o atención en WhatsApp en semanas. Early adopters regionales ya incluyen fintechs brasileñas automatizando KYC y retailers mexicanos orquestando agentes de post-venta sobre SAP vía MCP.</p>

<p>El riesgo a vigilar es el <em>vendor lock-in</em>: aunque MCP es abierto, el runtime no lo es. Para empresas en sectores regulados (banca, salud), conviene arquitectar con una capa de abstracción que permita migrar a Bedrock o a un stack self-hosted si la soberanía de datos lo exige.</p>

<h2>El takeaway</h2>

<p>Los Managed Agents no son magia: son plomería bien hecha. Y en un momento en que el hype agéntico empieza a chocar con la realidad de producir, esa plomería puede ser justo lo que diferencie a los equipos que llegan a producción de los que siguen iterando en Jupyter. Para LATAM, representa una oportunidad rara de adoptar infraestructura de frontera sin necesidad de construirla.</p>
`,
    },
    {
        id: "karpathy-2026",
        slug: "karpathy-2026",
        title: "Karpathy en 2026: del vibe coding al sistema operativo LLM",
        excerpt: "Entre Eureka Labs, nano-GPT y su visión del Software 3.0, Andrej Karpathy sigue marcando el mapa mental con el que los developers entienden la era de los agentes.",
        category: "Ingeniería",
        author: "Santiago Novoa",
        authorRole: "Visionario en IA",
        date: "12 Abr, 2026",
        readTime: "6 min lectura",
        tags: ["Andrej Karpathy", "LLMs", "Vibe Coding", "Agentes IA", "Software 3.0"],
        icon: Cpu,
        color: "#A3D4FF",
        content: `
<h2>El traductor oficioso de la era de los LLMs</h2>

<p>Pocas figuras en la comunidad de IA tienen la rara habilidad de Andrej Karpathy: tomar conceptos que hierven en los papers y destilarlos en frases que los developers repetimos en stand-ups semanas después. Ex director de IA en Tesla, cofundador de OpenAI, y hoy al frente de <strong>Eureka Labs</strong>, Karpathy no construye los modelos más grandes ni levanta las rondas más ruidosas, pero sí define buena parte del <em>vocabulario</em> con el que razonamos sobre ellos. Por eso, cada hilo suyo en X, cada video de <strong>nano-GPT</strong> y cada entrega del curso <strong>LLM101n</strong> terminan siendo lectura obligada para cualquier ingeniero que quiera entender hacia dónde va el oficio.</p>

<h2>Del Software 2.0 al Software 3.0</h2>

<p>Su tesis de <strong>Software 2.0</strong> — la idea de que las redes neuronales son un nuevo tipo de código, compilado por datos en lugar de por humanos — ya se enseña en universidades. Lo interesante es cómo viene extendiéndola hacia algo que él mismo ha llamado <strong>Software 3.0</strong>: programar en inglés (o cualquier lenguaje natural) a través de prompts, con el LLM haciendo de runtime. En esa línea, Karpathy ha sido de los primeros en popularizar el concepto de <em>vibe coding</em>:</p>

<blockquote>"A veces solo quiero ver cosas, sentir vibras y aceptar los diffs sin leerlos. El código ya no siempre es para leerlo."</blockquote>

<p>La frase, que empezó medio en broma, terminó describiendo una forma real de trabajar que hoy practican miles de devs: iterar con un agente, aceptar cambios que no se entienden del todo, y tratar el repositorio más como un jardín que como una catedral. Karpathy insiste, eso sí, en que <em>vibe coding</em> funciona para prototipos y side projects — no para sistemas críticos — y que sigue siendo responsabilidad del ingeniero entender lo que entra a producción.</p>

<h2>Agentes, LLM OS y el regreso de los modelos pequeños</h2>

<p>Otra idea que Karpathy ha empujado con fuerza es la del <strong>LLM como sistema operativo</strong>: el modelo sería la CPU, la ventana de contexto la RAM, las herramientas los periféricos, y los agentes los procesos corriendo encima. Esta metáfora importa porque redefine qué significa "construir software con IA": ya no se trata de llamar una API, sino de diseñar procesos, permisos y memoria para entidades semi-autónomas.</p>

<p>En paralelo, ha sido crítico con la narrativa de "más grande siempre es mejor". Sus comentarios sobre <strong>modelos pequeños y especializados</strong> resumen una intuición cada vez más compartida:</p>

<ul>
  <li>Los modelos de frontera funcionan como profesores: generan y curan datos sintéticos.</li>
  <li>Los modelos pequeños, destilados y afinados, son los que terminan corriendo en el edge, en el navegador y dentro de productos reales.</li>
  <li>El cuello de botella no es el tamaño del modelo, sino la <strong>calidad del dataset</strong> y la claridad de la tarea.</li>
</ul>

<h2>Educar a la próxima generación: Eureka Labs y nano-GPT</h2>

<p>Si algo deja claro su etapa reciente es que Karpathy apuesta por la educación como infraestructura. Con <strong>Eureka Labs</strong> propone "escuelas nativas de IA", donde un profesor humano diseña el curso y un agente lo imparte a escala. <strong>LLM101n</strong>, su curso abierto para construir un LLM desde cero, y los videos de <strong>nano-GPT</strong> — donde entrena modelos en C puro o en cuadernos minimalistas — son la prueba de concepto: un estudiante motivado puede, literalmente, leer cada línea de código que hace funcionar un modelo moderno.</p>

<blockquote>"El mejor filtro contra la magia es escribir el forward pass a mano una vez en tu vida."</blockquote>

<h2>Qué significa esto para quienes construimos</h2>

<p>Leer a Karpathy en 2026 es, en el fondo, recibir tres recordatorios incómodos. Primero, que <strong>las abstracciones importan</strong>: quien entiende tokens, atención y datasets tiene ventaja sobre quien solo sabe encadenar prompts. Segundo, que la frontera productiva no está en entrenar el próximo modelo gigante, sino en <strong>diseñar agentes, herramientas y flujos</strong> alrededor de modelos ya disponibles. Y tercero, que el <em>vibe coding</em> es real, pero exige más criterio, no menos: cuanto más rápido genera la máquina, más peso tiene el juicio humano sobre qué vale la pena mantener.</p>

<p>Si su trayectoria sigue el patrón de los últimos años, lo próximo que nombre — un concepto, una metáfora, un curso — probablemente termine, otra vez, en nuestras conversaciones de equipo. Conviene estar atentos.</p>
`,
    },
    {
        id: "openai-vs-anthropic-2026",
        slug: "openai-vs-anthropic-2026",
        title: "La guerra OpenAI vs Anthropic: por qué ganamos los devs en 2026",
        excerpt: "La competencia entre GPT-5 y Claude 4.6 derrumbó precios hasta 90% desde 2024 y abrió una ventana histórica para builders latinoamericanos.",
        category: "Modelos y Mercado",
        author: "Imanol García Urtiaga",
        authorRole: "Especialista en LLMs",
        date: "10 Abr, 2026",
        readTime: "6 min lectura",
        tags: ["OpenAI", "Anthropic", "LLMs", "LATAM", "Startups"],
        icon: TrendingUp,
        color: "#FFE873",
        content: `
<p><strong>Abril de 2026.</strong> Hace apenas dieciocho meses, entrenar un agente decente sobre GPT-4 Turbo costaba lo suficiente para frenar a cualquier fundador bootstrapped de Ciudad de México, Bogotá o Buenos Aires. Hoy, la pelea a muerte entre OpenAI y Anthropic — con Google, xAI y DeepSeek empujando desde los flancos — convirtió a los modelos frontier en un commodity accesible. Y lo mejor: la calidad no bajó, subió.</p>

<h2>El nuevo tablero: GPT-5 vs Claude 4.6</h2>

<p>OpenAI consolidó <strong>GPT-5</strong> como su línea insignia, con variantes <em>GPT-5</em>, <em>GPT-5 mini</em> y <em>GPT-5 nano</em>, además del modo razonador extendido. Anthropic responde con la familia <strong>Claude 4.6</strong>: <em>Opus 4.6</em> para tareas pesadas de razonamiento, <em>Sonnet 4.6</em> como workhorse de producción y <em>Haiku 4.5</em> para latencia mínima. Ambos ofrecen ventanas de contexto de <strong>1 millón de tokens</strong> en sus tiers superiores, caching de prompts, tool use nativo, salidas estructuradas y ejecución agéntica con control de computadora.</p>

<h2>La realidad de los precios: caída libre controlada</h2>

<p>Los números cuentan la historia mejor que cualquier keynote:</p>

<ul>
  <li><strong>GPT-4 Turbo (nov 2023):</strong> 10 USD input / 30 USD output por millón de tokens.</li>
  <li><strong>GPT-4o (mayo 2024):</strong> 5 / 15 USD — mitad de precio.</li>
  <li><strong>GPT-5 (2026):</strong> alrededor de 2 / 8 USD en tier estándar; <em>GPT-5 mini</em> bajo 0.30 / 1.20 USD.</li>
  <li><strong>Claude 3 Opus (2024):</strong> 15 / 75 USD.</li>
  <li><strong>Claude Opus 4.6 (2026):</strong> ~8 / 40 USD, con caching que recorta hasta 90% en lecturas repetidas.</li>
  <li><strong>Claude Haiku 4.5:</strong> ~0.80 / 4 USD — calidad GPT-4 original por menos del 5% de su costo.</li>
</ul>

<p>En promedio, <strong>el costo por tarea equivalente cayó entre 75% y 92%</strong> en 24 meses. El batch API y el prompt caching multiplican el ahorro: un pipeline RAG que en 2024 costaba 4,000 USD/mes hoy opera cómodamente bajo 400 USD.</p>

<h2>Calidad: no es solo más barato, es mejor</h2>

<p>Los benchmarks confirman que la competencia no sacrificó rigor:</p>

<ul>
  <li><strong>SWE-Bench Verified:</strong> GPT-4 rondaba 22% en 2024. Claude Sonnet 4.6 y GPT-5 superan <strong>80%</strong> en 2026.</li>
  <li><strong>GPQA Diamond:</strong> de ~40% (GPT-4) a <strong>&gt;85%</strong> con razonamiento extendido.</li>
  <li><strong>MMLU-Pro:</strong> ambos flagships sobrepasan <strong>88%</strong>.</li>
  <li><strong>HumanEval:</strong> saturado arriba del 95%; la discusión migró a benchmarks agénticos como TAU-bench y OSWorld.</li>
</ul>

<p>Traducción para un CTO: el modelo barato de 2026 resuelve problemas que el modelo premium de 2024 no podía tocar.</p>

<h2>Qué puedes construir hoy que era imposible en 2024</h2>

<p>La combinación de <strong>contexto largo + precio bajo + agentes confiables</strong> desbloqueó casos de uso enteros:</p>

<ul>
  <li>Agentes de soporte que procesan historiales completos de clientes sin fragmentar.</li>
  <li>Code review automatizado sobre repos de cientos de miles de líneas.</li>
  <li>Análisis legal y contable de expedientes íntegros en una sola pasada.</li>
  <li>Copilotos verticales en español con fine-tuning accesible (&lt;500 USD por iteración).</li>
  <li>Prototipado en horas, no semanas: el ciclo <em>idea → demo funcional</em> se comprimió a un fin de semana.</li>
</ul>

<h2>Por qué esto importa más en LATAM</h2>

<p>Un founder en San Francisco ve un descuento; un founder en Guadalajara ve una <strong>apertura estructural</strong>. Cuando el costo marginal de inteligencia cae 10x, el tipo de cambio deja de ser una sentencia de muerte para las startups latinoamericanas.</p>

<ul>
  <li><strong>Capital eficiente:</strong> un MVP con IA que antes exigía una ronda semilla de 500K USD hoy se valida con 20K USD y una tarjeta corporativa.</li>
  <li><strong>Talento local competitivo:</strong> un equipo de tres ingenieros en Monterrey o Medellín puede enviar producto al nivel de uno de diez en SF.</li>
  <li><strong>Mercado hispanohablante mimado:</strong> Claude 4.6 y GPT-5 manejan español neutro, regionalismos mexicanos y portugués brasileño con precisión casi nativa — adiós al impuesto lingüístico.</li>
  <li><strong>Fintech, healthtech y agtech</strong> específicas de la región se vuelven viables: márgenes que antes no cerraban ahora dan espacio para experimentar.</li>
</ul>

<h2>La conclusión para quien construye</h2>

<p>La rivalidad OpenAI–Anthropic no es ruido de Twitter: es el motor que está democratizando la capa más cara del stack moderno. Para el CTO latinoamericano de 2026, la pregunta ya no es <em>"¿puedo pagar IA de frontera?"</em>, sino <em>"¿qué tan rápido puedo iterar antes de que mi competencia lo haga?"</em>. La ventana está abierta. Construye.</p>
`,
    },
    {
        id: "trabajo-aumentado",
        slug: "trabajo-aumentado",
        title: "Trabajo aumentado: cómo la IA está redefiniendo el oficio del conocimiento",
        excerpt: "La era del profesional solo terminó. Así están reorganizándose equipos, roles y flujos de trabajo en la economía del conocimiento aumentada por IA.",
        category: "Futuro del Trabajo",
        author: "Jacobo Calderón",
        authorRole: "Arquitecto de Datos",
        date: "08 Abr, 2026",
        readTime: "6 min lectura",
        tags: ["Futuro del Trabajo", "Productividad", "Transformación Digital", "LATAM"],
        icon: Users,
        color: "#E1006F",
        content: `
<p>Durante décadas, la productividad del trabajo del conocimiento avanzó a paso lento: mejores herramientas, mejores pantallas, mejores reuniones. En 2026, algo distinto está ocurriendo. Por primera vez desde la llegada de la hoja de cálculo, la manera en que se produce software, análisis, diseño y contenido está siendo reescrita de raíz. Y quienes lideramos equipos en Latinoamérica tenemos una ventana corta y valiosa para aprovecharlo.</p>

<h2>Lo que ya es distinto</h2>

<p>El desarrollo de software es el caso más visible. Herramientas como <strong>Cursor</strong>, <strong>Claude Code</strong>, <strong>Cody</strong> y la evolución de <strong>GitHub Copilot</strong> hacia agentes autónomos han convertido al IDE en un entorno conversacional. Ya no se escribe código línea por línea: se describe intención, se revisa, se itera. Andrej Karpathy acuñó el término <em>vibe coding</em> para describir esta práctica donde el programador "se deja llevar" por el modelo, interviniendo sobre todo en arquitectura, criterio y validación. Lo que empezó como meme en 2025 es hoy, para muchos equipos, el modo por defecto.</p>

<p>Los números respaldan el cambio. Shopify reportó en su carta interna de 2025 que ningún equipo puede pedir headcount sin demostrar antes por qué la IA no puede hacerlo; Microsoft documentó mejoras de entre 26% y 55% en velocidad de cierre de tareas de desarrollo en sus estudios controlados con Copilot. McKinsey, en su State of AI 2025, ubicó entre 20% y 40% las ganancias de productividad en funciones de ingeniería, marketing y servicio al cliente en empresas que adoptaron IA generativa de forma sistémica. BCG encontró que los consultores con acceso a IA completaron 12% más tareas, 25% más rápido, con 40% mejor calidad.</p>

<h2>Los roles están mutando, no desapareciendo</h2>

<p>La narrativa del "reemplazo" envejeció mal. Lo que vemos es recomposición. El <strong>ingeniero</strong> pasa de escritor a editor, revisor y arquitecto: su valor está en juicio técnico, no en tecleo. El <strong>diseñador</strong> produce diez variantes donde antes hacía una, y su diferencial es curaduría y sistema, no pixel. El <strong>analista</strong> deja de limpiar datos para formular mejores preguntas. El <strong>marketer</strong> opera pipelines de contenido personalizado que antes requerían agencia completa.</p>

<p>Como resumió Ethan Mollick, la IA actúa como un "colaborador desigual": excelente en algunas tareas, torpe en otras, y la habilidad clave es saber cuándo confiar y cuándo dudar. Simon Willison y Benedict Evans coinciden en que el cuello de botella ya no es la producción, sino la <em>verificación</em>: quien sepa validar, contextualizar y decidir, manda.</p>

<h2>Qué habilidades suben de valor</h2>

<p>Ganan terreno el pensamiento sistémico, la capacidad de escribir instrucciones precisas, el criterio para evaluar output, el dominio de producto y negocio, y la comunicación escrita clara. Pierden peso relativo las tareas ejecutoras de bajo contexto: maquetado rutinario, boilerplate, primer borrador de informes, QA manual repetitivo.</p>

<h2>Las empresas AI-native operan distinto</h2>

<p>Una nueva camada de compañías — desde startups de YC hasta unicornios como Cursor o Perplexity — funciona con equipos pequeños, agentes permanentes en el loop de trabajo y ciclos de entrega semanales o diarios. La cultura comparte rasgos: documentación obsesiva (porque los modelos la leen), experimentación barata, menor jerarquía, y un sesgo hacia construir antes que deliberar.</p>

<p>Para organizaciones tradicionales, la adaptación exige más que licencias. Requiere <strong>rediseñar procesos</strong> (no digitalizar los viejos), <strong>invertir en formación</strong> práctica y no en certificados, <strong>medir resultados</strong> en lugar de horas, y <strong>dar permiso</strong> explícito para usar IA sin culpa ni secretismo. La Stack Overflow Developer Survey 2025 mostró que 76% de los desarrolladores ya usa o planea usar IA en su flujo, pero sólo un tercio reporta apoyo formal de su empresa. Ese vacío es el problema a resolver.</p>

<h2>La oportunidad latinoamericana</h2>

<p>México y la región tienen una ventaja estructural poco discutida: el costo de experimentar cayó a cero y el talento técnico es abundante y competitivo globalmente. Equipos en CDMX, Guadalajara, Monterrey, Bogotá o São Paulo pueden hoy entregar producto a escala internacional con plantillas de cinco personas. El nearshoring deja de ser sólo manufactura: se convierte en <em>nearshoring de conocimiento aumentado</em>. Las empresas locales que adopten IA como infraestructura — no como piloto — definirán la próxima década de servicios digitales de la región.</p>

<p>La pregunta ya no es si la IA cambia el trabajo. Es qué tan rápido reorganizamos el nuestro para aprovecharlo.</p>
`,
    },
    {
        id: "agentes-en-produccion",
        slug: "agentes-en-produccion",
        title: "Agentes en producción: lo que funciona más allá del chatbot",
        excerpt: "Tras dos años de demos espectaculares, los agentes autónomos entran a producción. Esto es lo que realmente funciona, lo que no, y por qué.",
        category: "Agentes IA",
        author: "José Incera",
        authorRole: "Estratega en Data Science",
        date: "05 Abr, 2026",
        readTime: "6 min lectura",
        tags: ["Agentes IA", "LLM Ops", "Arquitectura", "Enterprise"],
        icon: Briefcase,
        color: "#FF9980",
        content: `
<p><strong>Abril de 2026.</strong> Si usted lidera equipos técnicos, probablemente vio la misma película tres veces: una demo impecable de un agente que reserva vuelos, escribe código y pide la pizza. Seis meses después, el piloto corporativo colapsa porque el agente eliminó una tabla de producción intentando "optimizar" una consulta. Bienvenidos al verdadero estado de los agentes autónomos en 2026: menos magia, más ingeniería.</p>

<h2>Más allá del chatbot: qué está realmente en producción</h2>

<p>El chatbot RAG dejó de ser novedad. Lo que sí está generando valor medible son agentes con alcance acotado y herramientas específicas. Klarna y Sierra AI reportan agentes de soporte resolviendo 60-70% de tickets sin escalamiento humano. GitHub Copilot Workspace y Cursor evolucionaron de autocompletado a agentes que abren PRs completos con tests. En operaciones, empresas como Ramp y Brex usan agentes para conciliación contable y detección de anomalías. En investigación farmacéutica, agentes tipo "deep research" de OpenAI y Anthropic aceleran revisiones de literatura que antes tomaban semanas.</p>

<p>El patrón común: dominios con <em>feedback loops rápidos</em>, herramientas bien definidas y consecuencias reversibles. Los fracasos viven en el extremo opuesto — agentes generalistas con acceso irrestricto a sistemas críticos.</p>

<h2>Arquitecturas que funcionan</h2>

<p>ReAct puro quedó relegado a prototipos. En producción dominan tres patrones:</p>

<ul>
  <li><strong>Plan-and-execute con replanificación:</strong> el agente planifica, ejecuta, evalúa y replantea. Reduce loops infinitos.</li>
  <li><strong>Jerárquico (orchestrator + workers):</strong> un agente supervisor delega a sub-agentes especializados. Es el patrón que Anthropic documentó en su research system y que CrewAI popularizó.</li>
  <li><strong>Multi-agente con state compartido:</strong> LangGraph se volvió estándar de facto por su modelo de grafos con checkpoints, permitiendo pausar, auditar y reanudar.</li>
</ul>

<p>Claude Agent SDK, la API de Agentes de OpenAI (sucesora de Assistants) y LangGraph cubren el 80% de despliegues empresariales serios. CrewAI mantiene tracción en prototipado rápido, pero los equipos migran a LangGraph cuando necesitan observabilidad granular.</p>

<h2>El problema de la confiabilidad</h2>

<p>Aquí muere la mayoría de los pilotos. Un agente con 95% de éxito por paso y 10 pasos tiene 60% de éxito end-to-end. Las prácticas que funcionan:</p>

<ul>
  <li><strong>Evals continuos sobre trayectorias completas</strong>, no solo respuestas finales. Braintrust, LangSmith y Langfuse son los actores dominantes.</li>
  <li><strong>Guardrails tipo "structured tool use":</strong> validación de schema, whitelists de acciones, modo dry-run obligatorio para operaciones destructivas.</li>
  <li><strong>Circuit breakers</strong> que detienen al agente tras N errores o costo máximo.</li>
  <li><strong>Replay y observabilidad:</strong> cada ejecución debe ser reproducible. OpenTelemetry para LLMs ya es estándar.</li>
</ul>

<h2>Human-in-the-loop: lo que sí escala</h2>

<p>El HITL ingenuo — "apruebe cada acción" — fatiga al humano y mata el ROI. Lo que funciona es HITL <em>selectivo</em>: el agente actúa solo en operaciones de bajo riesgo y escala solo cuando la confianza cae bajo umbral o la acción cruza un threshold (monto, criticidad del recurso). Sierra AI llama a esto "confidence-gated autonomy".</p>

<h2>Realidades de costo</h2>

<p>Un agente jerárquico puede consumir 50-200x más tokens que una llamada directa. Equipos maduros implementan: caching agresivo de prompts (Anthropic lo redujo drásticamente), routing a modelos pequeños para sub-tareas (Haiku, GPT-4o-mini), y límites duros de tokens por sesión. Sin esto, un agente "exitoso" puede costar más que el empleado que reemplaza.</p>

<h2>Qué evitar</h2>

<ul>
  <li>Agentes sin dueño de producto claro.</li>
  <li>Dar acceso a producción sin sandbox equivalente.</li>
  <li>Confundir benchmarks públicos (SWE-bench, GAIA) con desempeño en su dominio.</li>
  <li>Multi-agente cuando un agente simple resuelve el problema.</li>
</ul>

<h2>Contexto LATAM</h2>

<p>En Latinoamérica la adopción va 12-18 meses detrás de EE.UU., pero con ventajas: costos de infraestructura más sensibles obligan a disciplina temprana en evaluación y routing. Bancos en México, Brasil y Colombia despliegan agentes de soporte y back-office con éxito notable, frecuentemente sobre Claude y modelos open-weight hospedados localmente por requisitos regulatorios. El cuello de botella no es el modelo — es el talento en LLM ops y evaluación rigurosa. Ahí está la oportunidad.</p>

<p><em>La era del agente-juguete terminó. La del agente-ingeniería recién empieza.</em></p>
`,
    },
]
