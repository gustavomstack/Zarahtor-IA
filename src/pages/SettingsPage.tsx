import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Zap, LayoutDashboard, CreditCard, Bell, Settings, LogOut, Save } from 'lucide-react';

export default function SettingsPage() {
  const { user, signOut } = useAuthStore();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.user_metadata?.full_name || '');
    }
  }, [user]);

  const handleSave = async () => {
    setSaving(true);
    const { error } = await supabase.auth.updateUser({
      data: { full_name: name },
    });
    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Perfil atualizado!');
    }
    setSaving(false);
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
          <Link to="/dashboard/billing" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-muted/50 text-sm transition-colors">
            <CreditCard className="w-4 h-4" /> Assinatura
          </Link>
          <Link to="/dashboard/notifications" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-muted/50 text-sm transition-colors">
            <Bell className="w-4 h-4" /> Notificações
          </Link>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-accent/10 text-accent text-sm font-medium">
            <Settings className="w-4 h-4" /> Configurações
          </button>
        </nav>
        <div className="p-4 border-t border-border">
          <button onClick={() => { signOut(); navigate('/'); }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive text-sm transition-colors">
            <LogOut className="w-4 h-4" /> Sair
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-8 overflow-auto">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground">Configurações</h1>
            <p className="text-muted-foreground text-sm mt-1">Gerencie seu perfil</p>
          </div>

          <div className="bg-card rounded-xl border border-border p-6" style={{ boxShadow: 'var(--card-shadow)' }}>
            <h2 className="font-semibold text-foreground mb-4">Perfil</h2>
            <div className="space-y-4">
              <div>
                <Label>Nome</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5" />
              </div>
              <div>
                <Label>Email</Label>
                <Input value={user?.email || ''} disabled className="mt-1.5 opacity-60" />
              </div>
              <Button variant="hero" onClick={handleSave} disabled={saving}>
                <Save className="w-4 h-4" />
                {saving ? 'Salvando...' : 'Salvar'}
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
