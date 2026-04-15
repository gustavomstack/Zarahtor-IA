import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Zap, Code2, Layers, Shield, ArrowRight, Check, Menu, X } from 'lucide-react';
import { useState } from 'react';

const features = [
  {
    icon: Zap,
    title: 'IA Avançada',
    description: 'Gere aplicações completas com prompts simples usando modelos de IA de última geração.',
  },
  {
    icon: Code2,
    title: 'Código Limpo',
    description: 'Código gerado com boas práticas, tipagem e estrutura profissional.',
  },
  {
    icon: Layers,
    title: 'Escalável',
    description: 'Arquitetura preparada para crescer com seu projeto, do MVP à produção.',
  },
  {
    icon: Shield,
    title: 'Seguro',
    description: 'Autenticação robusta, criptografia e proteção contra ataques comuns.',
  },
];

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/mês',
    description: 'Para começar a explorar',
    features: ['3 apps', '50 mensagens/dia', 'Suporte comunitário', 'Templates básicos'],
    cta: 'Começar Grátis',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/mês',
    description: 'Para desenvolvedores sérios',
    features: ['10 apps', '500 mensagens/dia', 'Suporte prioritário', 'Templates premium', 'API avançada', 'Analytics'],
    cta: 'Assinar Pro',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '$199',
    period: '/ano',
    description: 'Para equipes e empresas',
    features: ['Apps ilimitados', 'Mensagens ilimitadas', 'Suporte dedicado', 'Todos os templates', 'API completa', 'Admin dashboard', 'SLA 99.9%'],
    cta: 'Falar com Vendas',
    popular: false,
  },
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Zap className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">Tile.dev</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Preços</a>
            <Link to="/login">
              <Button variant="ghost" size="sm">Login</Button>
            </Link>
            <Link to="/signup">
              <Button variant="hero" size="sm">Começar Agora</Button>
            </Link>
          </div>

          <button className="md:hidden text-foreground" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-border bg-background p-4 space-y-3">
            <a href="#features" className="block text-sm text-muted-foreground" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#pricing" className="block text-sm text-muted-foreground" onClick={() => setMenuOpen(false)}>Preços</a>
            <Link to="/login" className="block"><Button variant="ghost" className="w-full">Login</Button></Link>
            <Link to="/signup" className="block"><Button variant="hero" className="w-full">Começar Agora</Button></Link>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-8">
              <Zap className="w-3.5 h-3.5" />
              Powered by AI
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
              Crie apps com <br />
              <span className="text-gradient">Inteligência Artificial</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Descreva sua ideia e nossa IA gera o código completo. Do prompt ao deploy em minutos, não semanas.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup">
                <Button variant="hero" size="xl">
                  Começar Agora
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="hero-outline" size="xl">
                  Ver Demo
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="mt-20 rounded-2xl border border-border bg-card overflow-hidden"
            style={{ boxShadow: 'var(--card-shadow-lg)' }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="h-8 bg-surface flex items-center gap-2 px-4 border-b border-border">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <div className="w-3 h-3 rounded-full bg-accent/60" />
              <div className="w-3 h-3 rounded-full bg-green-400/60" />
            </div>
            <div className="p-8 md:p-12 text-left">
              <div className="space-y-3 font-mono text-sm">
                <p className="text-muted-foreground">
                  <span className="text-accent">{'>'}</span> Crie um app de gerenciamento de tarefas com autenticação...
                </p>
                <p className="text-green-500">✓ Gerando estrutura do projeto...</p>
                <p className="text-green-500">✓ Criando componentes React...</p>
                <p className="text-green-500">✓ Configurando banco de dados...</p>
                <p className="text-green-500">✓ Implementando autenticação...</p>
                <p className="text-accent font-semibold">🚀 App pronto para deploy!</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4 bg-surface">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Tudo que você precisa
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Ferramentas poderosas para transformar suas ideias em aplicações reais.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="bg-card rounded-xl p-6 border border-border hover:border-accent/30 transition-all duration-300 group"
                style={{ boxShadow: 'var(--card-shadow)' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4, boxShadow: 'var(--card-shadow-hover)' }}
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <feature.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Planos simples e transparentes
            </h2>
            <p className="text-muted-foreground text-lg">
              Escolha o plano ideal para seu projeto.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                className={`relative bg-card rounded-2xl p-8 border transition-all duration-300 ${
                  plan.popular ? 'border-accent shadow-lg scale-105' : 'border-border'
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
                    Mais Popular
                  </div>
                )}
                <h3 className="text-lg font-semibold text-foreground mb-1">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <Link to="/signup">
                  <Button variant={plan.popular ? 'hero' : 'outline'} className="w-full mb-6">
                    {plan.cta}
                  </Button>
                </Link>
                <ul className="space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-accent flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 bg-primary">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Pronto para criar seu próximo app?
          </h2>
          <p className="text-primary-foreground/70 text-lg mb-8">
            Junte-se a milhares de desenvolvedores que já estão criando com IA.
          </p>
          <Link to="/signup">
            <Button variant="hero" size="xl">
              Começar Agora — É Grátis
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Zap className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="font-bold text-foreground">Tile.dev</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Crie aplicações com Inteligência Artificial.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3 text-sm">Produto</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-foreground transition-colors">Preços</a></li>
                <li><Link to="/login" className="hover:text-foreground transition-colors">Login</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3 text-sm">Empresa</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Sobre</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contato</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3 text-sm">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Termos</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Privacidade</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Tile.dev. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
