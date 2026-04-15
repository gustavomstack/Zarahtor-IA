import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import {
  Zap, Users, CreditCard, BarChart3, Search, Shield,
  LogOut, LayoutDashboard, Activity, ChevronDown
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface UserRow {
  id: string;
  email: string;
  full_name: string | null;
  role: string;
  created_at: string;
  plan_name?: string;
}

export default function AdminPage() {
  const { user, signOut } = useAuthStore();
  const navigate = useNavigate();
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [stats, setStats] = useState({ totalUsers: 0, totalApps: 0, totalRevenue: 0, activeSubscriptions: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    // Fetch profiles
    const { data: profiles } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
    if (profiles) {
      setUsers(profiles.map((p: any) => ({
        id: p.id,
        email: p.email || '',
        full_name: p.full_name,
        role: p.role || 'user',
        created_at: p.created_at,
      })));
      setStats((s) => ({ ...s, totalUsers: profiles.length }));
    }

    // Fetch apps count
    const { count: appsCount } = await supabase.from('apps').select('*', { count: 'exact', head: true });
    setStats((s) => ({ ...s, totalApps: appsCount || 0 }));

    // Fetch payments
    const { data: payments } = await supabase.from('payments').select('amount').eq('status', 'approved');
    const totalRevenue = (payments || []).reduce((sum: number, p: any) => sum + (p.amount || 0), 0);
    setStats((s) => ({ ...s, totalRevenue }));

    // Fetch active subs
    const { count: activeSubs } = await supabase.from('subscriptions').select('*', { count: 'exact', head: true }).eq('status', 'active');
    setStats((s) => ({ ...s, activeSubscriptions: activeSubs || 0 }));

    setLoading(false);
  };

  const updateUserRole = async (userId: string, role: string) => {
    const { error } = await supabase.from('user_roles').upsert({ user_id: userId, role: role as 'admin' | 'moderator' | 'user' });
    if (error) {
      toast.error('Erro ao atualizar role');
    } else {
      toast.success('Role atualizado');
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      (u.full_name || '').toLowerCase().includes(search.toLowerCase())
  );

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const statCards = [
    { label: 'Usuários', value: stats.totalUsers, icon: Users, color: 'text-blue-500' },
    { label: 'Apps Criados', value: stats.totalApps, icon: BarChart3, color: 'text-accent' },
    { label: 'Receita Total', value: `$${stats.totalRevenue.toFixed(2)}`, icon: CreditCard, color: 'text-green-500' },
    { label: 'Assinaturas Ativas', value: stats.activeSubscriptions, icon: Activity, color: 'text-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-surface flex">
      {/* Sidebar */}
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
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </Link>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-accent/10 text-accent text-sm font-medium">
            <Shield className="w-4 h-4" />
            Admin
          </button>
        </nav>
        <div className="p-4 border-t border-border">
          <button onClick={handleSignOut} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive text-sm transition-colors">
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 md:p-8 overflow-auto">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground">Painel Administrativo</h1>
            <p className="text-muted-foreground text-sm mt-1">Visão geral da plataforma</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {statCards.map((s) => (
              <div key={s.label} className="bg-card rounded-xl border border-border p-5" style={{ boxShadow: 'var(--card-shadow)' }}>
                <div className="flex items-center justify-between mb-3">
                  <s.icon className={`w-5 h-5 ${s.color}`} />
                </div>
                <p className="text-2xl font-bold text-foreground">{s.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Users Table */}
          <div className="bg-card rounded-xl border border-border overflow-hidden" style={{ boxShadow: 'var(--card-shadow)' }}>
            <div className="p-5 border-b border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <h2 className="font-semibold text-foreground">Usuários</h2>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Buscar..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-surface">
                    <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Nome</th>
                    <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Email</th>
                    <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Role</th>
                    <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Cadastro</th>
                    <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-5 py-3">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {loading ? (
                    [...Array(5)].map((_, i) => (
                      <tr key={i}>
                        <td colSpan={5} className="px-5 py-4"><div className="skeleton h-5 w-full" /></td>
                      </tr>
                    ))
                  ) : filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center text-muted-foreground py-12 text-sm">Nenhum usuário encontrado</td>
                    </tr>
                  ) : (
                    filteredUsers.map((u, i) => (
                      <tr key={u.id} className={`hover:bg-muted/30 transition-colors ${i % 2 === 0 ? '' : 'bg-surface/50'}`}>
                        <td className="px-5 py-3.5 text-sm font-medium text-foreground">{u.full_name || '—'}</td>
                        <td className="px-5 py-3.5 text-sm text-muted-foreground">{u.email}</td>
                        <td className="px-5 py-3.5">
                          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                            u.role === 'admin' ? 'bg-accent/20 text-accent' : 'bg-muted text-muted-foreground'
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-sm text-muted-foreground">
                          {new Date(u.created_at).toLocaleDateString('pt-BR')}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                Ações <ChevronDown className="w-3 h-3 ml-1" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => updateUserRole(u.id, 'admin')}>Tornar Admin</DropdownMenuItem>
                              <DropdownMenuItem onClick={() => updateUserRole(u.id, 'user')}>Tornar User</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
