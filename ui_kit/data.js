// Shared data used by the click-thru prototype.
window.AZ_DATA = {
  doctor: {
    name: "Alysson Zanatta",
    title: "Dr. Alysson Zanatta",
    role: "Ginecologia · Endometriose · Cirurgia Laparoscópica",
    credentials: "CRM 19471/DF · CRM 113992/SP · RQE 11386/DF",
    bio: "Há mais de vinte anos, o Dr. Alysson dedica sua prática à investigação cuidadosa e ao tratamento clínico-cirúrgico de doenças que ainda são pouco compreendidas. O consultório acolhe mulheres com endometriose, dor pélvica crônica e infertilidade, sem pressa, sem promessa, sem julgamento.",
  },
  clinic: {
    address: "SEPS 707/909 · Centro Médico Júlio Adnet · Bloco B · Salas 320 e 321",
    city: "Brasília / DF",
    phone: "(61) 3222-1550",
    whatsapp: "(61) 99922-5258",
    hours: "Seg a Sex · 8h – 18h",
    instagram: "@dr.alyssonzanatta",
    youtube: "youtube.com/@alyssonzanatta",
  },
  stats: [
    { num: "+20", label: "anos de prática em ginecologia" },
    { num: "+5.000", label: "cirurgias laparoscópicas" },
    { num: "98%", label: "pacientes satisfeitas" },
  ],
  specialties: [
    {
      id: "endometriose",
      title: "Endometriose",
      summary: "Investigação cuidadosa e tratamento clínico-cirúrgico de uma das doenças mais subdiagnosticadas da saúde da mulher.",
      icon: "leaf",
      sintomas: ["Cólica menstrual intensa", "Dor durante a relação", "Dificuldade para engravidar", "Dor crônica fora do período"],
    },
    {
      id: "infertilidade",
      title: "Cirurgia por infertilidade feminina",
      summary: "Avaliação de causas anatômicas e cirurgia conservadora quando ela é, de fato, o caminho.",
      icon: "spark",
      sintomas: ["Tentativas há mais de 12 meses", "Mioma uterino", "Aderências pélvicas", "Endometriose associada"],
    },
    {
      id: "dor",
      title: "Cólicas menstruais e dor pélvica",
      summary: "Tempo de consulta para entender a sua história, exames pedidos só depois.",
      icon: "wave",
      sintomas: ["Dor que limita o dia a dia", "Falta ao trabalho ou estudo", "Anti-inflamatórios sem efeito", "Dor entre os ciclos"],
    },
    {
      id: "sangramento",
      title: "Sangramento menstrual aumentado",
      summary: "Diagnóstico diferencial entre causa hormonal, estrutural e funcional.",
      icon: "drop",
      sintomas: ["Coágulos volumosos", "Ciclos superiores a 7 dias", "Anemia recorrente", "Cansaço sem causa aparente"],
    },
  ],
  testimonials: [
    {
      quote: "Pela primeira vez senti que alguém me ouvia sem pressa. O diagnóstico mudou a minha vida.",
      who: "Paciente · 34 anos · Brasília",
    },
    {
      quote: "Fui muito bem orientada antes da cirurgia. O pré e o pós tiveram o mesmo cuidado.",
      who: "Paciente · 41 anos · Goiânia",
    },
    {
      quote: "Um atendimento sério, técnico e humano. Não vendem milagre, eles trabalham.",
      who: "Paciente · 29 anos · Brasília",
    },
  ],
  pages: [
    { id: "home", label: "Início" },
    { id: "sobre", label: "Sobre o doutor" },
    { id: "especialidades", label: "Especialidades" },
    { id: "contato", label: "Contato" },
  ],
};
