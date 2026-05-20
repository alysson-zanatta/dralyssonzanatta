/* global React, Section, StatRow, Button, PhotoSlot, Icon */
function HomeScreen({ onNav }) {
  const D = window.AZ_DATA;
  return (
    <main className="screen screen--home" data-screen-label="Home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Ginecologia · Endometriose · Brasília</span>
            <h1 className="display-xl">
              Cuidado<br/>
              que começa por <span className="italic-accent">ouvir</span>.
            </h1>
            <p className="lead">
              Há mais de vinte anos, o Dr. Alysson dedica sua prática à investigação e cirurgia
              de doenças que ainda são pouco compreendidas — sem pressa, sem promessa, sem julgamento.
            </p>
            <div className="hero-actions">
              <Button variant="primary" size="lg" icon="arrow" onClick={() => onNav("contato")}>Agendar avaliação</Button>
              <Button variant="ghost" onClick={() => onNav("sobre")}>Conhecer o doutor</Button>
            </div>
          </div>
          <div className="hero-media">
            <div className="hero-photo">
              <PhotoSlot caption="Retrato do Dr. Alysson — luz natural, fundo da clínica" aspect="4/5" />
            </div>
            <span className="hero-lotus" aria-hidden="true">
              <img src="../assets/logo-alysson-zanatta.png" alt="" />
            </span>
          </div>
        </div>
        <div className="hero-stats">
          <StatRow />
        </div>
      </section>

      {/* SOBRE TEASER */}
      <Section id="sobre-teaser" cream>
        <div className="two-col">
          <div>
            <PhotoSlot caption="Dr. Alysson conversando com paciente — sala da consulta" aspect="4/5" />
          </div>
          <div className="two-col-text">
            <span className="eyebrow">Sobre o doutor</span>
            <h2 className="display-lg">Vinte anos dedicados<br/>à <span className="italic-accent">saúde da mulher</span>.</h2>
            <p className="lead">
              Formado em Medicina pela Universidade de Brasília, com residência em Ginecologia e
              Obstetrícia e especialização em Cirurgia Endoscópica Ginecológica. Atua há mais de
              duas décadas com foco em endometriose e infertilidade.
            </p>
            <p className="body">
              Cada consulta começa por escutar. A história da paciente vem antes do exame, o exame
              antes do diagnóstico, e a cirurgia — quando indicada — depois de tudo isso.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              <Button variant="primary" icon="arrow" onClick={() => onNav("sobre")}>Ver trajetória</Button>
            </div>
          </div>
        </div>
      </Section>

      {/* ESPECIALIDADES */}
      <Section
        id="especialidades"
        eyebrow="O que tratamos"
        title={<>Cinco principais <span className="italic-accent">linhas de cuidado</span>.</>}
        lead="Todo tratamento parte de um diagnóstico cuidadoso. A cirurgia é uma das ferramentas — nunca o primeiro passo."
      >
        <div className="specialty-grid">
          {D.specialties.map(sp => (
            <article key={sp.id} className="specialty-card" onClick={() => onNav("especialidade")}>
              <div className="specialty-ic"><Icon name={sp.icon} size={26} color="var(--az-primary-700)" /></div>
              <h3 className="display-sm">{sp.title}</h3>
              <p>{sp.summary}</p>
              <span className="more">Conhecer o tratamento <Icon name="arrow" size={14} /></span>
            </article>
          ))}
          <article className="specialty-card specialty-card--cta">
            <h3 className="display-sm">Outra especialidade ginecológica?</h3>
            <p>Consultas de rotina e acompanhamento clínico também são realizados no consultório.</p>
            <Button variant="soft" icon="arrow" size="sm" onClick={() => onNav("contato")}>Falar com a secretaria</Button>
          </article>
        </div>
      </Section>

      {/* PROCESSO */}
      <Section
        id="processo"
        cream
        eyebrow="Como funciona"
        title={<>Da primeira consulta<br/>ao <span className="italic-accent">retorno cuidadoso</span>.</>}
      >
        <ol className="process">
          {[
            { n: "01", h: "Consulta de escuta", p: "Uma consulta longa, em que entendemos sua história clínica, emocional e familiar — antes de qualquer exame." },
            { n: "02", h: "Investigação", p: "Pedimos exames direcionados, lemos juntos os resultados e construímos um diagnóstico em linguagem acessível." },
            { n: "03", h: "Plano de tratamento", p: "Clínico, hormonal, cirúrgico — ou uma combinação. O plano é explicado, escrito e revisado com você." },
            { n: "04", h: "Pós-tratamento", p: "Acompanhamento próximo. O cuidado depois da cirurgia tem o mesmo peso do cuidado antes dela." },
          ].map(s => (
            <li key={s.n}>
              <span className="process-n">{s.n}</span>
              <h4>{s.h}</h4>
              <p>{s.p}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* DEPOIMENTOS */}
      <Section
        id="depoimentos"
        eyebrow="Quem passou pelo consultório"
        title={<>Histórias de quem foi <span className="italic-accent">ouvida</span>.</>}
        lead="Depoimentos publicados com consentimento por escrito das pacientes e em conformidade com a Resolução CFM nº 1.974/2011 — sem promessa de resultado."
      >
        <div className="testi-grid">
          {D.testimonials.map((t, i) => (
            <figure key={i} className="testi">
              <span className="testi-mark">“</span>
              <blockquote>{t.quote}</blockquote>
              <figcaption>{t.who}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* CTA FINAL */}
      <Section id="cta-final" cream>
        <div className="cta-final">
          <div>
            <span className="eyebrow">Agendamento</span>
            <h2 className="display-lg">Quando estiver pronta,<br/><span className="italic-accent">nós estamos aqui</span>.</h2>
            <p className="lead">A secretaria do consultório responde no WhatsApp em horário comercial. As consultas são presenciais, em Brasília.</p>
          </div>
          <div className="cta-final-actions">
            <Button variant="primary" size="lg" icon="whatsapp" onClick={() => onNav("contato")}>Falar no WhatsApp</Button>
            <Button variant="ghost" icon="phone" onClick={() => onNav("contato")}>(61) 3222-1550</Button>
          </div>
        </div>
      </Section>
    </main>
  );
}

window.HomeScreen = HomeScreen;
