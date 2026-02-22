export default function ShopeeExportPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Integração Shopee Open API v2 • Ferramenta interna
        </div>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
          Exportador de Pedidos Shopee
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-white/75">
          Conecta sua loja via autorização da Shopee e exporta pedidos concluídos para CSV,
          incluindo itens, logística (rastreamento) e dados financeiros (escrow) para análise.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            className="rounded-xl bg-orange-500 px-5 py-3 font-medium text-white shadow-lg shadow-orange-500/20 hover:bg-orange-400"
            href="https://pitertech.com.br"
            target="_blank"
            rel="noreferrer"
          >
            Conectar loja (OAuth)
          </a>

          <a
            className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-medium text-white/90 hover:bg-white/10"
            href="https://pitertech.com.br/shopee-export"
            target="_blank"
            rel="noreferrer"
          >
            Exportar CSV
          </a>

          <a
            className="rounded-xl border border-white/15 bg-transparent px-5 py-3 font-medium text-white/70 hover:bg-white/5"
            href="mailto:contato@pitertech.com.br"
          >
            Contato técnico
          </a>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Pedidos e Itens",
              desc: "order_list + order_detail (SKU, variação, quantidade, preços).",
            },
            {
              title: "Logística",
              desc: "Opção/método de envio, tracking number e prazos.",
            },
            {
              title: "Financeiro",
              desc: "Escrow: descontos, cupons, taxas e repasse líquido.",
            },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="text-lg font-semibold">{c.title}</div>
              <div className="mt-2 text-white/70">{c.desc}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-black/30 p-6 text-white/70">
          <div className="font-medium text-white">Status</div>
          <p className="mt-2">
            Em revisão para acesso ao ambiente Live. Após aprovação, a ferramenta habilita
            autenticação e exportação real para a loja autorizada.
          </p>
        </div>

        <footer className="mt-10 text-sm text-white/45">
          © {new Date().getFullYear()} PiterTech — Integração privada para uso interno.
        </footer>
      </div>
    </main>
  );
}
