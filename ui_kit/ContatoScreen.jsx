/* global React, Section, Button, Icon */
function ContatoScreen({ onNav }) {
  const D = window.AZ_DATA;
  const [sent, setSent] = React.useState(false);
  return (
    <main className="screen screen--contato" data-screen-label="Contato">
      <Section id="contato-hero">
        <div className="two-col">
          <div className="two-col-text">
            <span className="eyebrow">Contato</span>
            <h1 className="display-xl">Fale com<br/>a <span className="italic-accent">secretaria</span>.</h1>
            <p className="lead">
              Atendimento por WhatsApp em horário comercial. Para retorno fora do horário,
              deixe sua mensagem — respondemos no próximo dia útil.
            </p>

            <ul className="contact-list">
              <li><span className="contact-ic"><Icon name="pin" size={20} color="var(--az-primary-700)" /></span>
                <div><h4>Consultório</h4><p>{D.clinic.address}</p><p>{D.clinic.city}</p></div></li>
              <li><span className="contact-ic"><Icon name="whatsapp" size={20} color="var(--az-primary-700)" /></span>
                <div><h4>WhatsApp</h4><p>{D.clinic.whatsapp}</p></div></li>
              <li><span className="contact-ic"><Icon name="phone" size={20} color="var(--az-primary-700)" /></span>
                <div><h4>Telefone</h4><p>{D.clinic.phone}</p></div></li>
              <li><span className="contact-ic"><Icon name="clock" size={20} color="var(--az-primary-700)" /></span>
                <div><h4>Horário</h4><p>{D.clinic.hours}</p></div></li>
            </ul>

            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              <Button variant="primary" icon="whatsapp">Abrir WhatsApp</Button>
              <Button variant="soft" icon="instagram">{D.clinic.instagram}</Button>
            </div>
          </div>

          <form className="contact-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <h3 className="display-sm">Solicitar avaliação</h3>
            <p className="form-lead">Preencha e a secretaria entra em contato para confirmar data e horário.</p>

            <div className="field"><label>Nome completo</label><input defaultValue="" placeholder="Como você quer ser chamada" /></div>
            <div className="field-row">
              <div className="field"><label>WhatsApp</label><input placeholder="(61) 9 0000-0000" /></div>
              <div className="field"><label>E-mail</label><input type="email" placeholder="seu@email.com" /></div>
            </div>
            <div className="field"><label>Motivo da consulta</label>
              <select defaultValue="endometriose">
                <option value="endometriose">Endometriose</option>
                <option value="infertilidade">Infertilidade feminina</option>
                <option value="dor">Cólicas e dor pélvica</option>
                <option value="sangramento">Sangramento aumentado</option>
                <option value="outro">Consulta de rotina</option>
              </select>
            </div>
            <div className="field"><label>Mensagem (opcional)</label>
              <textarea rows="3" placeholder="Conte brevemente o que está sentindo. Sem detalhes médicos sensíveis." />
            </div>
            <label className="check checked">
              <span className="check-box"><Icon name="check" size={14} color="#fff" /></span>
              <span>Concordo com o uso das minhas informações apenas para resposta à solicitação. As informações ficam restritas ao consultório.</span>
            </label>
            <Button variant="primary" icon="arrow">
              {sent ? "Solicitação recebida" : "Enviar solicitação"}
            </Button>
            {sent && <p className="form-success">A secretaria entrará em contato pelo WhatsApp informado. Obrigado.</p>}
          </form>
        </div>
      </Section>

      <Section id="mapa" cream eyebrow="Localização" title="Centro Médico Júlio Adnet">
        <div className="map">
          <div className="map-art" aria-hidden="true">
            <svg viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E8DDD0" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="800" height="320" fill="#FBF7F1" />
              <rect width="800" height="320" fill="url(#grid)" />
              <path d="M0 180 L300 180 L300 80 L520 80 L520 220 L800 220" fill="none" stroke="#DDB793" strokeWidth="14" strokeLinecap="round" />
              <path d="M0 180 L300 180 L300 80 L520 80 L520 220 L800 220" fill="none" stroke="#FBF7F1" strokeWidth="2" strokeDasharray="6 8" />
              <circle cx="400" cy="80" r="14" fill="#C69863" />
              <circle cx="400" cy="80" r="6" fill="#fff" />
            </svg>
          </div>
          <aside className="map-card">
            <h4 className="display-sm">Como chegar</h4>
            <p>SEPS 707/909 · Bloco B · Salas 320 e 321 · Centro Médico Júlio Adnet · Asa Sul · Brasília-DF.</p>
            <p style={{ color: "var(--az-ink-4)", marginTop: 8 }}>Estacionamento conveniado no subsolo.</p>
            <Button variant="ghost" icon="arrow">Abrir no Google Maps</Button>
          </aside>
        </div>
      </Section>
    </main>
  );
}
window.ContatoScreen = ContatoScreen;
