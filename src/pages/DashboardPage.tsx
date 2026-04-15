import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import {
  Zap, Plus, Search, LayoutDashboard, Settings, LogOut, CreditCard,
  Bell, MoreHorizontal, Trash2, Eye, Archive, Loader2, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useNotificationStore } from '@/stores/notificationStore';

interface App {
  id: string;
  name: string;
  prompt: string;
  generated_code: string | null;
  status: 'processing' | 'completed' | 'error' | 'draft' | 'published' | 'archived';
  created_at: string;
}

export default function DashboardPage() {
  const { user, signOut } = useAuthStore();
  const navigate = useNavigate();
  const [apps, setApps] = useState<App[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [creating, setCreating] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'draft' | 'published' | 'archived'>('all');
  const { unreadCount } = useNotificationStore();

  useEffect(() => {
    fetchApps();
  }, [user]);

  const fetchApps = async () => {
    if (!user) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('apps')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });
    if (error) {
      toast.error('Erro ao carregar apps');
    } else {
      setApps((data as any[]) || []);
    }
    setLoading(false);
  };

  const handleCreateApp = async () => {
    if (!prompt.trim()) {
      toast.error('Descreva o app que deseja criar');
      return;
    }
    setCreating(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-app', {
        body: { prompt: prompt.trim(), userId: user?.id },
      });
      if (error) throw error;
      toast.success('App criado com sucesso!');
      setShowCreate(false);
      setPrompt('');
      fetchApps();
    } catch (err: any) {
      toast.error(err?.message || 'Erro ao criar app');
    }
    setCreating(false);
  };

  const deleteApp = async (id: string) => {
    const { error } = await supabase.from('apps').delete().eq('id', id);
    if (error) {
      toast.error('Erro ao deletar');
    } else {
      setApps((prev) => prev.filter((a) => a.id !== id));
      toast.success('App deletado');
    }
  };

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from('apps').update({ status: status as 'draft' | 'processing' | 'completed' | 'published' | 'archived' | 'error' }).eq('id', id);
    if (error) {
      toast.error('Erro ao atualizar');
    } else {
      setApps((prev) => prev.map((a) => (a.id === id ? { ...a, status: status as App['status'] } : a)));
      toast.success('Status atualizado');
    }
  };

  const filteredApps = apps
    .filter((a) => activeTab === 'all' || a.status === activeTab)
    .filter((a) => a.name.toLowerCase().includes(search.toLowerCase()));

  const statusColors: Record<string, string> = {
    draft: 'bg-muted text-muted-foreground',
    processing: 'bg-accent/20 text-accent',
    completed: 'bg-green-100 text-green-700',
    published: 'bg-blue-100 text-blue-700',
    archived: 'bg-muted text-muted-foreground',
    error: 'bg-destructive/10 text-destructive',
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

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
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-accent/10 text-accent text-sm font-medium">
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </button>
          <Link to="/dashboard/billing" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-muted/50 text-sm transition-colors">
            <CreditCard className="w-4 h-4" />
            Assinatura
          </Link>
          <Link to="/dashboard/notifications" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-muted/50 text-sm transition-colors">
            <Bell className="w-4 h-4" />
            Notificações
            {unreadCount > 0 && (
              <span className="ml-auto bg-accent text-accent-foreground text-xs px-2 py-0.5 rounded-full">
                {unreadCount}
              </span>
            )}
          </Link>
          <Link to="/dashboard/settings" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-muted/50 text-sm transition-colors">
            <Settings className="w-4 h-4" />
            Configurações
          </Link>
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
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Meus Apps</h1>
              <p className="text-muted-foreground text-sm mt-1">Gerencie seus aplicativos criados com IA</p>
            </div>
            <Button variant="hero" onClick={() => setShowCreate(true)}>
              <Plus className="w-4 h-4" />
              Criar App
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total', value: apps.length },
              { label: 'Publicados', value: apps.filter((a) => a.status === 'published').length },
              { label: 'Em progresso', value: apps.filter((a) => a.status === 'processing').length },
              { label: 'Arquivados', value: apps.filter((a) => a.status === 'archived').length },
            ].map((stat) => (
              <div key={stat.label} className="bg-card rounded-xl border border-border p-4" style={{ boxShadow: 'var(--card-shadow)' }}>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar apps..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-1 bg-muted rounded-lg p-1">
              {(['all', 'draft', 'published', 'archived'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                    activeTab === tab
                      ? 'bg-card text-foreground font-medium shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab === 'all' ? 'Todos' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* App List */}
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="skeleton h-40 rounded-xl" />
              ))}
            </div>
          ) : filteredApps.length === 0 ? (
            <div className="text-center py-20">
              <Sparkles className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">Nenhum app encontrado</h3>
              <p className="text-muted-foreground text-sm mb-6">Crie seu primeiro app com IA</p>
              <Button variant="hero" onClick={() => setShowCreate(true)}>
                <Plus className="w-4 h-4" />
                Criar App
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <AnimatePresence mode="popLayout">
                {filteredApps.map((app) => (
                  <motion.div
                    key={app.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-card rounded-xl border border-border p-5 hover:border-accent/30 transition-all group"
                    style={{ boxShadow: 'var(--card-shadow)' }}
                    whileHover={{ boxShadow: 'var(--card-shadow-hover)' }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold text-foreground truncate flex-1">{app.name}</h3>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => updateStatus(app.id, 'published')}>
                            <Eye className="w-4 h-4 mr-2" /> Publicar
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => updateStatus(app.id, 'archived')}>
                            <Archive className="w-4 h-4 mr-2" /> Arquivar
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => deleteApp(app.id)} className="text-destructive">
                            <Trash2 className="w-4 h-4 mr-2" /> Deletar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{app.prompt}</p>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[app.status] || statusColors.draft}`}>
                        {app.status}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(app.created_at).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </main>

      {/* Create Dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Criar novo app com IA</DialogTitle>
            <DialogDescription>Descreva o app que deseja criar e a IA fará o resto.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <Textarea
              placeholder="Ex: Um app de gerenciamento de tarefas com autenticação, dark mode e notificações push..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={5}
              className="resize-none"
            />
            <Button variant="hero" className="w-full" onClick={handleCreateApp} disabled={creating}>
              {creating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Gerando...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Gerar App
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
