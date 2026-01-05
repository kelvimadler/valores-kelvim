export default function Home() {
  return (
    <>
      <header>
        <div className="tech-logo-container">
          <h1 className="tech-logo" data-text="Kelvim Adler">Kelvim Adler</h1>
        </div>
        <br />
        <p className="subtitle">&gt; Desenvolvimento Web Full Stack • Tabela 2026_</p>
      </header>

      <div className="container">
        <table className="price-table">
          <thead>
            <tr>
              <th style={{ width: '35%' }}>Serviço & Stack</th>
              <th style={{ width: '20%' }}>Investimento</th>
              <th style={{ width: '20%' }}>Manutenção</th>
              <th style={{ width: '25%' }}>Sua Comissão (20%)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-label="Serviço">
                <div className="service-name">Landing Page (Página Única)</div>
                <div className="tech-tags">
                  <span className="tag">HTML5/JS</span>
                  <span className="tag">Performance</span>
                  <span className="tag">Alta Conversão</span>
                </div>
              </td>
              <td data-label="Investimento">
                <div className="price-value">R$ 1.200,00</div>
              </td>
              <td data-label="Manutenção">
                <span className="maintenance-badge">3 Meses Grátis</span>
                <div className="maintenance-value">R$ 100,00/mês</div>
              </td>
              <td data-label="Comissão">
                <div className="commission-box">
                  <span className="commission-label">Você recebe:</span>
                  R$ 240,00
                </div>
              </td>
            </tr>

            <tr>
              <td data-label="Serviço">
                <div className="service-name">Site Institucional (5 páginas)</div>
                <div className="tech-tags">
                  <span className="tag">WordPress</span>
                  <span className="tag">PHP</span>
                  <span className="tag">Painel Admin</span>
                </div>
              </td>
              <td data-label="Investimento">
                <div className="price-value">R$ 1.900,00</div>
              </td>
              <td data-label="Manutenção">
                <span className="maintenance-badge">3 Meses Grátis</span>
                <div className="maintenance-value">R$ 150,00/mês</div>
              </td>
              <td data-label="Comissão">
                <div className="commission-box">
                  <span className="commission-label">Você recebe:</span>
                  R$ 380,00
                </div>
              </td>
            </tr>

            <tr>
              <td data-label="Serviço">
                <div className="service-name">Site Institucional (Até 10 páginas)</div>
                <div className="tech-tags">
                  <span className="tag">Next.js (React)</span>
                  <span className="tag">Node.js</span>
                  <span className="tag">SEO Avançado</span>
                </div>
              </td>
              <td data-label="Investimento">
                <div className="price-value">R$ 2.300,00</div>
              </td>
              <td data-label="Manutenção">
                <span className="maintenance-badge">3 Meses Grátis</span>
                <div className="maintenance-value">R$ 150,00/mês</div>
              </td>
              <td data-label="Comissão">
                <div className="commission-box">
                  <span className="commission-label">Você recebe:</span>
                  R$ 460,00
                </div>
              </td>
            </tr>

            <tr>
              <td data-label="Serviço">
                <div className="service-name">Loja Virtual (Até 20 produtos)</div>
                <div className="tech-tags">
                  <span className="tag">WooCommerce</span>
                  <span className="tag">Segurança SSL</span>
                  <span className="tag">Gateways Pagto.</span>
                </div>
              </td>
              <td data-label="Investimento">
                <div className="price-value">R$ 5.000,00</div>
              </td>
              <td data-label="Manutenção">
                <span className="maintenance-badge">3 Meses Grátis</span>
                <div className="maintenance-value">R$ 450,00/mês</div>
              </td>
              <td data-label="Comissão">
                <div className="commission-box">
                  <span className="commission-label">Você recebe:</span>
                  R$ 1.000,00
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="disclaimer-box">
        <div className="disclaimer-icon">⚠️</div>
        <div className="disclaimer-text">
          <strong>Importante:</strong> Os valores acima referem-se exclusivamente ao <strong>desenvolvimento e código</strong>.
          A contratação do <strong>Domínio</strong> (nome do site) e <strong>Hospedagem</strong> (servidor) são custos externos de responsabilidade do cliente, mas ofereço consultoria completa na contratação.
        </div>
      </div>

      <div className="infra-section">
        <h2 className="section-title">Infraestrutura Recomendada</h2>

        <div className="rec-grid">
          <div className="rec-card">
            <span className="rec-badge badge-hostinger">Hospedagem Recomendada</span>
            <h3 className="brand-hostinger">Hostinger 🚀</h3>
            <p>Melhor custo-benefício do mercado atual. Servidores rápidos (LiteSpeed), suporte 24/7 e SSL Grátis.</p>
            <a href="https://www.hostinger.com/br/hospedagem-de-sites" className="rec-btn btn-hostinger">Ver Planos Hostinger</a>
          </div>

          <div className="rec-card">
            <span className="rec-badge badge-registro">Domínio Oficial</span>
            <h3 className="brand-registro">Registro.br 🇧🇷</h3>
            <p>Órgão oficial brasileiro. Sem intermediários, você paga o preço mais justo pelo seu domínio .com.br.</p>
            <a href="https://registro.br" target="_blank" className="rec-btn btn-registro" rel="noreferrer">Acessar Registro.br</a>
          </div>
        </div>
      </div>

      <footer>
        <p>© 2026 Kelvim Adler | Full Stack Developer</p>
        <p style={{ marginTop: '8px', opacity: 0.5, fontSize: '0.8rem', fontFamily: "'Courier New', monospace" }}>*Valores base. Projetos complexos requerem orçamento personalizado.</p>
      </footer>
    </>
  );
}
