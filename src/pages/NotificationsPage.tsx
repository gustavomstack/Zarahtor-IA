import { useNotificationStore } from '@/stores/notificationStore';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/button';
import { Zap, Bell, Check, Trash2, LayoutDashboard, CreditCard, Settings, LogOut } from 'lucide-react';

export default function NotificationsPage() {
  const { notifications, markAsRead, markAllAsRead, clearAll, unreadCount } = useNotificationStore();
  const { signOut } = useAuthStore();
  const navigate = useNavigate();

  const typeColors: Record<string, string> = {
    info: 'bg-blue-100 text-blue-700',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-accent/20 text-accent',
    error: 'bg-destructive/10 text-destructive',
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
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-accent/10 text-accent text-sm font-medium">
            <Bell className="w-4 h-4" /> Notificações
            {unreadCount > 0 && <span className="ml-auto bg-accent text-accent-foreground text-xs px-2 py-0.5 rounded-full">{unreadCount}</span>}
          </button>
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
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Notificações</h1>
              <p className="text-muted-foreground text-sm mt-1">{unreadCount} não lidas</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={markAllAsRead}>
                <Check className="w-3.5 h-3.5" /> Marcar todas
              </Button>
              <Button variant="ghost" size="sm" onClick={clearAll}>
                <Trash2 className="w-3.5 h-3.5" /> Limpar
              </Button>
            </div>
          </div>

          {notifications.length === 0 ? (
            <div className="text-center py-20">
              <Bell className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">Nenhuma notificação</p>
            </div>
          ) : (
            <div className="space-y-2">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => markAsRead(n.id)}
                  className={`bg-card rounded-xl border border-border p-4 cursor-pointer transition-all hover:border-accent/30 ${
                    !n.read ? 'border-l-4 border-l-accent' : 'opacity-70'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[n.type]}`}>
                        {n.type}
                      </span>
                      <p className="text-sm text-foreground mt-2">{n.content}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(n.createdAt).toLocaleString('pt-BR')}
                      </p>
                    </div>
                    {!n.read && <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0 mt-2" />}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
