import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Zap, Check, CreditCard, LogOut, LayoutDashboard, Settings, Bell, ArrowLeft } from 'lucide-react';

const plans = [
  { id: 'free', name: 'Free', price: 0, period: '/mês', features: ['3 apps', '50 msg/dia', 'Suporte comunitário'] },
  { id: 'pro', name: 'Pro', price: 29, period: '/mês', features: ['10 apps', '500 msg/dia', 'Suporte prioritário', 'Analytics'], popular: true },
  { id: 'enterprise', name: 'Enterprise', price: 199, period: '/ano', features: ['Apps ilimitados', 'Msg ilimitadas', 'Suporte dedicado', 'SLA 99.9%'] },
];

export default function BillingPage() {
  const { signOut } = useAuthStore();
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState('free');
  const [showPayment, setShowPayment] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [processing, setProcessing] = useState(false);

  const handleSubscribe = (planId: string) => {
    if (planId === 'free') {
      toast.success('Plano Free ativado!');
      return;
    }
    setSelectedPlan(planId);
    setShowPayment(true);
  };

  const handlePayment = async () => {
    if (!cardNumber || !cardExpiry || !cardCvc) {
      toast.error('Preencha todos os dados do cartão');
      return;
    }
    setProcessing(true);
    // Simulate payment
    await new Promise((r) => setTimeout(r, 2000));
    const success = Math.random() > 0.2;
    setProcessing(false);
    if (success) {
      toast.success('Pagamento aprovado! Plano ativado.');
      setShowPayment(false);
    } else {
      toast.error('Pagamento recusado. Tente novamente.');
    }
  };

  return (
    <div className="min-h-screen bg-surface flex">
      <aside className="w-64 bg-card border-r border-border hidden md:flex flex-col">
        <div className="p-6 border-b border-border">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Zap className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">Tile.dev</span>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <Link to="/dashboard" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-muted/50 text-sm transition-colors">
            <LayoutDashboard className="w-4 h-4" /> Dashboard
          </Link>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-accent/10 text-accent text-sm font-medium">
            <CreditCard className="w-4 h-4" /> Assinatura
          </button>
          <Link to="/dashboard/notifications" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-muted/50 text-sm transition-colors">
            <Bell className="w-4 h-4" /> Notificações
          </Link>
          <Link to="/dashboard/settings" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-muted/50 text-sm transition-colors">
            <Settings className="w-4 h-4" /> Configurações
          </Link>
        </nav>
        <div className="p-4 border-t border-border">
          <button onClick={() => { signOut(); navigate('/'); }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive text-sm transition-colors">
            <LogOut className="w-4 h-4" /> Sair
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-8 overflow-auto">
        <div className="max-w-4xl mx-auto">
          {!showPayment ? (
            <>
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-foreground">Assinatura</h1>
                <p className="text-muted-foreground text-sm mt-1">Escolha o plano ideal</p>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`bg-card rounded-xl border p-6 relative ${plan.popular ? 'border-accent shadow-lg' : 'border-border'}`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-accent text-accent-foreground text-xs font-semibold rounded-full">Popular</div>
                    )}
                    <h3 className="font-semibold text-foreground mb-1">{plan.name}</h3>
                    <div className="mb-4">
                      <span className="text-3xl font-bold text-foreground">${plan.price}</span>
                      <span className="text-muted-foreground text-sm">{plan.period}</span>
                    </div>
                    <ul className="space-y-2 mb-6">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Check className="w-4 h-4 text-accent flex-shrink-0" /> {f}
                        </li>
                      ))}
                    </ul>
                    <Button variant={plan.popular ? 'hero' : 'outline'} className="w-full" onClick={() => handleSubscribe(plan.id)}>
                      {plan.price === 0 ? 'Plano Atual' : 'Assinar'}
                    </Button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <button onClick={() => setShowPayment(false)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4" /> Voltar
              </button>
              <div className="bg-card rounded-xl border border-border p-8 max-w-md mx-auto" style={{ boxShadow: 'var(--card-shadow-lg)' }}>
                <h2 className="text-xl font-bold text-foreground mb-1">Pagamento</h2>
                <p className="text-muted-foreground text-sm mb-6">
                  Plano {plans.find((p) => p.id === selectedPlan)?.name} — ${plans.find((p) => p.id === selectedPlan)?.price}{plans.find((p) => p.id === selectedPlan)?.period}
                </p>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">Número do Cartão</label>
                    <input
                      className="w-full mt-1.5 px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="4242 4242 4242 4242"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      maxLength={19}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground">Validade</label>
                      <input
                        className="w-full mt-1.5 px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="MM/AA"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        maxLength={5}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground">CVC</label>
                      <input
                        className="w-full mt-1.5 px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="123"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        maxLength={4}
                      />
                    </div>
                  </div>
                  <Button variant="hero" className="w-full" onClick={handlePayment} disabled={processing}>
                    {processing ? 'Processando...' : 'Pagar Agora'}
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    Pagamento simulado para demonstração
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
