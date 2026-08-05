// FULLY COMPLIANT REALISTIC UNIVERSITY RAT DATA (100% REUNA & LEY 21.719 IES CHILE)
let ratData = [
  {
    id: "RAT-MAT-01",
    nombre: "Gestión de Matrícula Pregrado, Postgrado & Evaluación de Becas",
    area: "Matrícula",
    steward: "Dirección de Admisión y Registro Financiero",
    status: "Aprobado DPD",
    version: "v2.1",
    minors: "Sí (Consentimiento Tutor)",
    lastAudit: "2026-08-01",
    responsable: "Universidad Central de Chile",
    contactoDpd: "dpd@ucentral.cl",
    finalidad: "Formalización de contrato de servicios educacionales, aranceles, exención de pago y asignación de beneficios estatales (GRATUIDAD / MINEDUC).",
    cicloOperativo: "Captura de datos mediante formulario web SSO, validación con base DEMRE/SIES, almacenamiento en BD Oracle Nube AWS y emisión de comprobantes de pago Webpay.",
    titulares: "Postulantes, Estudiantes matriculados, Garantes financieros, Tutores legales de menores de edad.",
    datos: "RUT, Nombres, Domicilio, Ficha Socioeconómica (RSH), Certificado de Discapacidad (COMPIN), Ingresos familiares.",
    origen: "Directo del titular (Formulario de Matrícula) y verificación interoperable con DEMRE / MINEDUC.",
    sensible: true,
    encargado: "Plataforma Webpay (Transbank) / Software SaaS Admisión SaaS Chile",
    baseLegal: "Ejecución de Contrato",
    transferencias: "Servidores AWS EE.UU. (Cláusulas Tipo Firmadas Art. 15 bis)",
    plazo: "5 años posteriores a la pérdida de calidad de alumno regular",
    seguridad: "Cifrado AES-256 en reposito, TLS 1.3 en tránsito, Autenticación MFA para Stewards.",
    perfilamiento: "No aplica",
    history: [
      { date: "2026-08-01", user: "DPD Institucional", action: "Aprobación oficial y dictamen de licitud para versión v2.1" },
      { date: "2026-07-15", user: "Data Steward Admisión", action: "Incorporación de cláusula de consentimiento de tutores para alumnos menores de 18 años" },
      { date: "2026-05-10", user: "Oficial de Seguridad TI", action: "Auditoría de cifrado en base de datos de becas superada" }
    ]
  },
  {
    id: "RAT-ACAD-01",
    nombre: "Registro Curricular, Historial Académico y Titulación SIES",
    area: "Docencia",
    steward: "Secretaría General / Dirección de Docencia",
    status: "Aprobado DPD",
    version: "v1.3",
    minors: "No",
    lastAudit: "2026-07-28",
    responsable: "Universidad Central de Chile",
    contactoDpd: "dpd@ucentral.cl",
    finalidad: "Gestión de trayectoria académica, evaluación de competencias, emisión de certificados de notas, resoluciones disciplinares y expedición de títulos y grados exigidos por Ley de Educación Superior.",
    cicloOperativo: "Carga de calificaciones por docentes en LMS Canvas, consolidación en ERP Académico, transmisión anual de nóminas oficiales al Servicio de Información de Educación Superior (SIES).",
    titulares: "Estudiantes regulares, Alumnos en trámite de titulación y Egresados institucionales.",
    datos: "RUT, Historial de Notas, Asistencia, Avance Malla Curricular, Sanciones Disciplinarias, Expediente de Título.",
    origen: "Registro interno de evaluaciones académicas y actas firmadas por cuerpo docente.",
    sensible: false,
    encargado: "Instructure Canvas LMS (EE.UU.) / Plataforma ERP Académico",
    baseLegal: "Obligación Legal",
    transferencias: "AWS EE.UU. (Servidores Canvas con Anexo Art. 15 bis suscrito)",
    plazo: "Permanente por exigencia del Ministerio de Educación y Ley N° 20.370",
    seguridad: "Control de acceso RBAC, Logs de auditoría inalterables en Blockchain interna, Respaldos diarios en frío.",
    perfilamiento: "No aplica",
    history: [
      { date: "2026-07-28", user: "DPD Institucional", action: "Validación de base legal Obligación Legal conforme al estándar REUNA SIES" },
      { date: "2026-03-12", user: "Secretaría General", action: "Actualización de formato de expedientes digitales de titulación con Firma Electrónica Avanzada" }
    ]
  },
  {
    id: "RAT-ACAD-02",
    nombre: "Sistema Predictivo Algorítmico de Deserción Escolar",
    area: "Docencia",
    steward: "Dirección de Acompañamiento Académico y CISO",
    status: "Aprobado DPD",
    version: "v1.2",
    minors: "No",
    lastAudit: "2026-08-02",
    finalidad: "Detección temprana de riesgo de abandono universitario mediante modelos de IA para derivación a tutorías pedagógicas.",
    cicloOperativo: "Procesamiento nocturno de marcas de tiempo en LMS, asistencia a clases, entrega de trabajos e interacciones en biblioteca virtual. Generación de score de riesgo para Data Stewards de Escuela.",
    titulares: "Estudiantes de primer y segundo año de Pregrado.",
    datos: "Frecuencia de ingreso a LMS, promedios parciales, alertas de inasistencia, uso de recursos digitales.",
    origen: "Sistemas informáticos internos de docencia y registros de acceso a campus.",
    sensible: false,
    encargado: "Desarrollo Interno Dirección de Tecnologías de la Información",
    baseLegal: "Interés Legítimo",
    transferencias: "No aplica (Servidores On-Premise en Data Center Institucional)",
    plazo: "Durante el periodo académico regular más 1 año de calibración del modelo",
    seguridad: "Pseudonimización de identificadores en capa de entrenamiento de algoritmos, revisión humana obligatoria.",
    perfilamiento: "Aplica - Modelo Predictivo",
    history: [
      { date: "2026-08-02", user: "CISO / TI", action: "Ficha de Perfilamiento Algorítmico Art. 8° bis revisada y autorizada por DPD" },
      { date: "2026-06-20", user: "Comité de Ética TI", action: "Dictamen favorable sobre no discriminación algorítmica en sesgos socioeconómicos" }
    ]
  },
  {
    id: "RAT-RRHH-01",
    nombre: "Nómina, Remuneraciones y Gestión de Salud del Personal",
    area: "RRHH",
    steward: "Dirección de Recursos Humanos y Contabilidad",
    status: "Aprobado DPD",
    version: "v2.0",
    minors: "No",
    lastAudit: "2026-07-30",
    finalidad: "Pago de remuneraciones, retención de impuestos, cotizaciones previsionales, tramitación de licencias médicas y gestión de beneficios sindicales.",
    cicloOperativo: "Carga de contratos en ERP Softland, recepción electrónica de licencias Fonasa/Isapre a través de I-Med, liquidación mensual y transferencia bancaria bancaria masiva.",
    titulares: "Cuerpo Académico, Docentes por hora, Funcionarios Administrativos y Personal Directivo.",
    datos: "RUT, Cuenta Bancaria, Certificados de Salud, Licencia Médica (Diagnósticos), Afiliación Previsional/Sindical.",
    origen: "Contrato de trabajo, licencias remitidas por Medipass/I-Med y declaraciones del trabajador.",
    sensible: true,
    encargado: "Softland ERP Remuneraciones / Sistema I-Med Licencias",
    baseLegal: "Obligación Legal",
    transferencias: "No aplica (Servidores alojados en Chile)",
    plazo: "5 años tributarios y 10 años para respaldos de previsión social",
    seguridad: "Bases de datos encriptadas, accesos segregados por rol de RRHH, auditoría de consultas a datos de salud.",
    perfilamiento: "No aplica",
    history: [
      { date: "2026-07-30", user: "DPD Institucional", action: "Firma de anexo contractual Art. 15 bis con Softland Chile" },
      { date: "2026-04-15", user: "Auditor Interno", action: "Verificación de protocolos de confidencialidad para datos de licencias médicas" }
    ]
  },
  {
    id: "RAT-INV-01",
    nombre: "Estudio Clínico de Salud Comunitaria FONDECYT",
    area: "Investigación",
    steward: "Comité de Ética Científica (CEC) y Vicerrectoría de Investigación",
    status: "Aprobado DPD",
    version: "v1.0",
    minors: "No",
    lastAudit: "2026-08-03",
    finalidad: "Investigación científica de biomarcadores genéticos y epidemiológicos en población universitaria.",
    cicloOperativo: "Firma de Consentimiento Informado físico/digital, toma de muestras biológicas, registro anonimizado en REDCap, análisis estadístico y publicación científica seudonimizada.",
    titulares: "Sujetos voluntarios participantes del proyecto de investigación.",
    datos: "Diagnóstico Clínico, Perfil Genómico, Hábitos de vida, Datos Biométricos, Muestras Seudonimizadas.",
    origen: "Entrevista clínica presencial y exámenes de laboratorio autorizados.",
    sensible: true,
    encargado: "Plataforma REDCap alojada en Nube AWS Institucional",
    baseLegal: "Consentimiento Explícito",
    transferencias: "AWS EE.UU. (Datos previamente doblemente anonimizados en origen)",
    plazo: "10 años tras la conclusión de la publicación del proyecto FONDECYT",
    seguridad: "Doble clave de seudonimización custodia por el Investigador Principal, almacenamiento en servidor aislado.",
    perfilamiento: "No aplica",
    history: [
      { date: "2026-08-03", user: "DPD Institucional", action: "Aprobación RAT respaldada por Dictamen de Aprobación CEC N° 402/2026" }
    ]
  },
  {
    id: "RAT-EXT-01",
    nombre: "Portal de Egresados Alumni y Campañas de Extensión Cultural",
    area: "Extensión",
    steward: "Dirección de Vinculación con el Medio y Egresados",
    status: "Aprobado DPD",
    version: "v1.1",
    minors: "No",
    lastAudit: "2026-07-22",
    finalidad: "Difusión de boletines culturales, encuestas de empleabilidad, eventos académicos y fidelización de graduados.",
    cicloOperativo: "Suscripción voluntaria en formulario web, segmentación de destinatarios por carrera en Mailchimp y envío de newsletters periódicas con enlace de desuscripción voluntaria (Opt-Out).",
    titulares: "Egresados, Titulados y Asistentes externos a diplomados y seminarios.",
    datos: "Nombres, Correo personal, Teléfono, Carrera de egreso, Año de titulación, Empresa actual.",
    origen: "Formulario de egreso voluntario y registro a seminarios abiertos.",
    sensible: false,
    encargado: "Mailchimp (Intuit Inc. EE.UU.)",
    baseLegal: "Consentimiento Explícito",
    transferencias: "Mailchimp EE.UU. (Cláusulas Contractuales Tipo UE/Chile firmadas)",
    plazo: "Hasta que el titular ejerza su derecho de Revocación o Cancelación (ARCO+K)",
    seguridad: "Mecanismo de Desuscripción en 1 clic en todo correo, política estricta anti-spam.",
    perfilamiento: "No aplica",
    history: [
      { date: "2026-07-22", user: "DPD Institucional", action: "Verificación del botón Opt-Out en Mailchimp y actualización de política de privacidad web" }
    ]
  },
  {
    id: "RAT-TI-01",
    nombre: "Videovigilancia y Control Biométrico de Accesos en Campus",
    area: "Extensión",
    steward: "Dirección de Operaciones y CISO Institucional",
    status: "Aprobado DPD",
    version: "v2.0",
    minors: "Sí (Consentimiento Tutor)",
    lastAudit: "2026-08-04",
    finalidad: "Garantizar la seguridad física de los miembros de la comunidad universitaria, protección del patrimonio institucional e investigación de incidentes de seguridad.",
    cicloOperativo: "Grabación continua mediante cámaras CCTV distribuidas en recintos universitarios, lectura facial/huella en torniquetes de acceso y almacenamiento en NVR local en sala de monitoreo.",
    titulares: "Estudiantes, Académicos, Funcionarios, Visitas y Proveedores externos.",
    datos: "Imágenes de video (CCTV), Registro de fecha/hora de paso, Minucia biométrica de huella dactilar.",
    origen: "Captura directa mediante sensores y cámaras instaladas en infraestructura del campus.",
    sensible: true,
    encargado: "Empresa de Seguridad Privada Contratada (Anexo Art. 15 bis)",
    baseLegal: "Interés Legítimo",
    transferencias: "No aplica (Almacenamiento exclusivo en Data Center de Campus)",
    plazo: "30 días para grabaciones CCTV (borrado automático) salvo requerimiento judicial expreso",
    seguridad: "Acceso restringido con clave biométrica a la sala de control, logs de exportación de video, marcas de agua.",
    perfilamiento: "No aplica",
    history: [
      { date: "2026-08-04", user: "CISO / TI", action: "Renovación de DPIA de Videovigilancia y colocación de letreros informativos de zona videovigilada según instructivo APDP" }
    ]
  },
  {
    id: "RAT-BIEN-01",
    nombre: "Atención Médica, Dental y Apoyo Psicológico Estudiantil",
    area: "Matrícula",
    steward: "Dirección de Salud y Bienestar Estudiantil",
    status: "Aprobado DPD",
    version: "v1.0",
    minors: "No",
    lastAudit: "2026-07-18",
    finalidad: "Ficha clínica de atención de salud primaria, prestaciones psicológicas y dispensación de medicamentos a alumnos regulares.",
    cicloOperativo: "Reserva de hora médica presencial/online, apertura de Ficha Clínica electrónica conforme a Ley N° 20.584 de Derechos del Paciente, custodia de fichas de salud en sistema local.",
    titulares: "Estudiantes matriculados atendidos en los centros de salud universitaria.",
    datos: "RUT, Ficha Médica, Diagnósticos Psicológicos, Recetas Médicas, Exámenes de Laboratorio.",
    origen: "Consulta clínica directa con profesional médico/psicólogo acreditado.",
    sensible: true,
    encargado: "Software Ficha Clínica Electrónica Salud",
    baseLegal: "Obligación Legal",
    transferencias: "No aplica (Servidores locales encriptados)",
    plazo: "15 años conforme a Reglamento de Fichas Clínicas (Decreto 41 del Minsal)",
    seguridad: "Secreto profesional garantizado por Ley, Cifrado de base de datos a nivel de campo, Auditoría de cada apertura de ficha médica.",
    perfilamiento: "No aplica",
    history: [
      { date: "2026-07-18", user: "DPD Institucional", action: "Dictamen de custodia reforzada de Fichas Psicológicas según estándares de confidencialidad médica" }
    ]
  }
];

// ARCO+K DATA WITH STRICT 30 CALENDAR DAYS LIMIT
let arcoData = [
  {
    id: "SOL-2026-089",
    tipo: "OPOSICIÓN",
    titular: "Juan Pablo Morales (Ex-alumno)",
    rut: "17.892.341-K",
    ingreso: "2026-08-01",
    diasRestantes: 18,
    estado: "En Tramitación",
    prorrogado: false,
    tratamiento: "RAT-EXT-01 (Mailing y Eventos)",
    detalle: "Solicita la eliminación de sus datos de contacto personales de las campañas de marketing institucional."
  },
  {
    id: "SOL-2026-074",
    tipo: "PORTABILIDAD",
    titular: "Camila Silva (Estudiante)",
    rut: "20.123.456-7",
    ingreso: "2026-07-10",
    diasRestantes: 0,
    estado: "Resuelto y Notificado",
    prorrogado: false,
    tratamiento: "RAT-ACAD-01 (Registro Curricular)",
    detalle: "Entrega de avance académico estructurado en formato JSON conforme al Art. 9°."
  }
];

// ENCARGADOS (ART 15 BIS) & DPIA EVALUATION DATA
const providersData = [
  { 
    name: "AWS Cloud Infrastructure", 
    service: "Alojamiento BD y Servidores", 
    status: "Conforme", 
    contract: "Firmado Art. 15 bis", 
    region: "EE.UU. / EE.UU.", 
    dpiaStatus: "DPIA Aprobada", 
    risk: "Bajo" 
  },
  { 
    name: "Canvas Instructure LMS", 
    service: "Aulas Virtuales y Calificaciones", 
    status: "Conforme", 
    contract: "Firmado Art. 15 bis", 
    region: "EE.UU.", 
    dpiaStatus: "DPIA Aprobada", 
    risk: "Medio" 
  },
  { 
    name: "Softland ERP Remuneraciones", 
    service: "Liquidaciones y Ficha Personal", 
    status: "Conforme", 
    contract: "Firmado Art. 15 bis", 
    region: "Chile", 
    dpiaStatus: "DPIA Aprobada", 
    risk: "Medio" 
  },
  { 
    name: "Mailchimp / Intuit", 
    service: "Difusión Extensión y Eventos", 
    status: "Conforme", 
    contract: "Cláusulas Tipo Firmadas", 
    region: "EE.UU.", 
    dpiaStatus: "DPIA Aprobada", 
    risk: "Bajo" 
  }
];

// POLICIES DATA (12 INSTRUMENTS MPI)
const generalPolicies = [
  { code: "PG-01", name: "Política General de Protección de Datos", status: "Aprobada", date: "Ene 2026" },
  { code: "PG-02", name: "Estatuto y Funciones del DPD", status: "Aprobada", date: "Ene 2026" },
  { code: "PG-03", name: "Gestión de Encargados (Art. 15 bis)", status: "Aprobada", date: "Feb 2026" },
  { code: "PG-04", name: "Seguridad de la Información (ISO 27001)", status: "Aprobada", date: "Mar 2026" },
  { code: "PG-05", name: "Atención de Derechos ARCO+K (30 días)", status: "Aprobada", date: "Abr 2026" },
  { code: "PG-06", name: "Notificación de Brechas de Seguridad", status: "Aprobada", date: "May 2026" },
];

const specificPolicies = [
  { code: "PE-01", name: "Protección de Datos en Admisión y Matrícula", status: "Aprobada", date: "Jun 2026" },
  { code: "PE-02", name: "Gestión de Registros Académicos", status: "Aprobada", date: "Jun 2026" },
  { code: "PE-03", name: "Protección de Datos del Personal (RRHH)", status: "Aprobada", date: "Jul 2026" },
  { code: "PE-04", name: "Datos Personales en Investigación Científica", status: "Aprobada", date: "Jul 2026" },
  { code: "PE-05", name: "Tratamiento en Extensión y Marketing", status: "Aprobada", date: "Ago 2026" },
  { code: "PE-06", name: "Seguridad Técnica y Sistemas TI", status: "Aprobada", date: "Ago 2026" },
];
