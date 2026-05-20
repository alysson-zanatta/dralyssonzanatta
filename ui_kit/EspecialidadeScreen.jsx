/* global React, Section, Button, PhotoSlot, Icon */
function EspecialidadeScreen({ onNav }) {
  const sp = window.AZ_DATA.specialties[0]; // Endometriose
  return (
    <main className="screen screen--esp" data-screen-label="Especialidade · Endometriose">
      <Section id="esp-hero">
        <div className="two-col">
          <div className="two-col-text">
            <span className="eyebrow">Especialidade</span>
            <h1 className="display-xl"><span className="italic-accent">Endometriose</span>.</h1>
            <p className="lead">
              Uma das doenças mais subdiagnosticadas da saúde da mulher. Não é normal sentir
              dor que limita a sua vida — e há tratamento.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
              <Button variant="primary" icon="whatsapp" onClick={() => onNav("contato")}>Marcar avaliação</Button>
              <Button variant="ghost" onClick={() => onNav("especialidades")}>Ver outras especialidades</Button>
            </div>
          </div>
          <div>
            <PhotoSlot caption="Imagem editorial — paciente em consulta, perfil suave" aspect="4/5" />
          </div>
        </div>
      </Section>

      <Section id="sintomas" cream
        eyebrow="Sinais para observar"
        title={<>Quando vale<br/>procurar <span className="italic-accent">avaliação</span>.</>}
      >
        <div className="sintomas-grid">
          {sp.sintomas.map(s => (
            <article key={s} className="sintoma">
              <span className="sintoma-ic"><Icon name="check" size={16} color="var(--az-primary-700)" /></span>
              <p>{s}</p>
            </article>
          ))}
        </div>
        <p className="muted-note">Os sinais isolados não fecham diagnóstico — esta lista serve apenas como ponto de partida para a conversa.</p>
      </Section>

      <Section id="tratamento"
        eyebrow="Tratamento"
        title={<>Clínico, hormonal,<br/>cirúrgico — ou tudo isso, na <span class="italic-accent">ordem certa</span>.</>}
        lead="A escolha entre os caminhos não é genérica. Depende da localização da doença, da intensidade da dor, do desejo de gestação e da resposta a tratamentos anteriores."
      >
        <div className="tratamento-grid">
          {[
            { tag: "01", h: "Clínico", p: "Mudança de estilo de vida, anti-inflamatórios direcionados e acompanhamento próximo da dor." },
            { tag: "02", h: "Hormonal", p: "Inibição cíclica controlada, com escolha conjunta entre as opções disponíveis e seus efeitos." },
            { tag: "03", h: "Cirúrgico", p: "Laparoscopia minimamente invasiva, com remoção precisa dos focos e preservação dos órgãos sempre que possível." },
          ].map(b => (
            <article key={b.tag} className="tratamento-card">
              <span className="tratamento-tag">{b.tag}</span>
              <h3 className="display-sm">{b.h}</h3>
              <p>{b.p}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="faq" cream eyebrow="Perguntas comuns" title="FAQ">
        <div className="faq">
          {[
            { q: "Toda dor de cólica é endometriose?", a: "Não. Cólica menstrual leve faz parte do ciclo. Quando a dor limita o dia, exige analgésico forte ou falta ao trabalho, vale investigar." },
            { q: "Endometriose tem cura?", a: "Não falamos em cura definitiva, mas em controle da doença e da dor. Com tratamento individualizado, a maioria das mulheres recupera qualidade de vida." },
            { q: "Toda paciente com endometriose precisa operar?", a: "Não. Muitas se beneficiam apenas do tratamento clínico-hormonal. A cirurgia é indicada quando o diagnóstico, o sintoma ou o desejo de gestação justificam." },
            { q: "Como é o pós-operatório?", a: "Em geral curto: alta entre o mesmo dia e 48h, retorno a atividades leves em uma semana. Você recebe orientação escrita e canal direto com a equipe." },
          ].map((f, i) => (
            <details key={i} className="faq-item" open={i === 0}>
              <summary><h4>{f.q}</h4><span className="faq-toggle">+</span></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </Section>
    </main>
  );
}
window.EspecialidadeScreen = EspecialidadeScreen;
