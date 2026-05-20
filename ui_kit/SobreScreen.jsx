/* global React, Section, Button, PhotoSlot, Icon */
function SobreScreen({ onNav }) {
  return (
    <main className="screen screen--sobre" data-screen-label="Sobre o doutor">
      <Section id="sobre-hero">
        <div className="two-col two-col--reverse">
          <div className="two-col-text">
            <span className="eyebrow">Sobre o doutor</span>
            <h1 className="display-xl">
              Dr. Alysson<br/><span className="italic-accent">Zanatta</span>.
            </h1>
            <p className="lead">
              Médico ginecologista e cirurgião, dedicado há mais de vinte anos ao cuidado integral
              da saúde da mulher — com foco em endometriose, dor pélvica crônica e infertilidade.
            </p>
            <div className="credentials">
              <span>CRM 19471/DF</span>
              <span className="dot">·</span>
              <span>CRM 113995/SP</span>
              <span className="dot">·</span>
              <span>RQE 11186/DF</span>
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              <Button variant="primary" icon="arrow" onClick={() => onNav("contato")}>Agendar avaliação</Button>
              <Button variant="ghost" onClick={() => onNav("especialidades")}>Ver especialidades</Button>
            </div>
          </div>
          <div>
            <PhotoSlot caption="Retrato editorial — Dr. Alysson em pé, jaleco, luz natural" aspect="4/5" />
          </div>
        </div>
      </Section>

      <Section id="trajetoria" cream eyebrow="Trajetória" title="Formação e atuação">
        <ul className="timeline">
          {[
            { year: "1998", h: "Graduação em Medicina", p: "Universidade de Brasília · UnB." },
            { year: "2001", h: "Residência em Ginecologia e Obstetrícia", p: "Hospital de Base do Distrito Federal." },
            { year: "2004", h: "Especialização em Cirurgia Endoscópica Ginecológica", p: "Treinamento em centro de referência em laparoscopia avançada." },
            { year: "2010", h: "Coordenação de Centro de Endometriose", p: "Atendimento multidisciplinar para casos complexos." },
            { year: "Hoje", h: "Consultório próprio em Brasília", p: "SEPS 707/909 · Centro Médico Júlio Adnet." },
          ].map(item => (
            <li key={item.year}>
              <span className="timeline-year">{item.year}</span>
              <div>
                <h4>{item.h}</h4>
                <p>{item.p}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="filosofia"
        eyebrow="Filosofia"
        title={<>Diagnóstico antes<br/>de <span className="italic-accent">cirurgia</span>.</>}
        lead="Operar é uma decisão importante — e nem sempre a melhor. A nossa prática começa pela escuta, passa pela investigação e só termina em sala quando essa é, de fato, a melhor saída para você."
      >
        <div className="philosophy-grid">
          {[
            { h: "Tempo na consulta", p: "A consulta inicial dura entre 50 e 90 minutos. A história clínica é registrada por escrito e revisada com você." },
            { h: "Decisão compartilhada", p: "Você recebe um plano de tratamento por escrito, com riscos, alternativas e o que esperar de cada caminho." },
            { h: "Equipe multidisciplinar", p: "Quando necessário, casos complexos contam com fisioterapia pélvica, nutrição, psicologia e anestesia dedicada." },
          ].map(b => (
            <article key={b.h} className="philosophy-card">
              <h3 className="display-sm">{b.h}</h3>
              <p>{b.p}</p>
            </article>
          ))}
        </div>
      </Section>
    </main>
  );
}
window.SobreScreen = SobreScreen;
