import { Link, useNavigate } from "react-router-dom";

import { useMarkNotificationRead, useNotifications } from "@/features/vendors/hooks";
import { EmptyState, ErrorState, LoadingState } from "@/components";

export default function NotificationsPage() {
  const navigate = useNavigate();
  const { data: notifications, isLoading, isError } = useNotifications();
  const markRead = useMarkNotificationRead();
  const unreadCount = notifications?.filter((notification) => !notification.is_read).length ?? 0;

  // Helper mapping to stylize dynamic notification type chips elegantly
  const getTypeStyles = (type: string) => {
    const normalize = type?.toLowerCase() || 'info';
    if (normalize.includes('order')) return 'bg-primary-container/10 text-primary border-primary-container/20';
    if (normalize.includes('stock') || normalize.includes('alert') || normalize.includes('err')) {
      return 'bg-error-container/20 text-error border-error-container/30';
    }
    return 'bg-surface-container text-on-surface-variant border-outline-variant';
  };

  const pageBody = (() => {
    if (isLoading) return <LoadingState message="Loading notifications..." />;
    if (isError) return <ErrorState message="Unable to load notifications." />;
    if (!notifications?.length) {
      return (
        <div className="pt-8">
          <EmptyState title="No notifications yet" description="You'll see real-time order and store activity indicators here." />
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 gap-3">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`relative overflow-hidden rounded-2xl border bg-surface-container-lowest p-4 transition-all duration-200 shadow-sm flex flex-col sm:flex-row sm:items-start justify-between gap-4 ${
              notification.is_read 
                ? "border-outline-variant/40 bg-surface/40 opacity-75" 
                : "border-outline-variant hover:border-primary/40 bg-white ring-1 ring-primary/5 shadow-md shadow-primary/5"
            }`}
          >
            {/* Unread dot indicator accent line */}
            {!notification.is_read && (
              <div className="absolute top-0 bottom-0 left-0 w-[4px] bg-primary rounded-l-full" />
            )}

            <div className="flex gap-3 items-start flex-1 min-w-0">
              {/* Contextual notification icon box background */}
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                notification.is_read ? 'bg-surface-container text-outline' : 'bg-primary-container/10 text-primary'
              }`}>
                <span className="material-symbols-outlined text-[22px]">
                  {notification.type?.toLowerCase().includes('order') ? 'shopping_bag' : 'notifications'}
                </span>
              </div>

              <div className="space-y-1 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className={`text-sm tracking-tight truncate ${notification.is_read ? 'font-medium text-on-surface-variant' : 'font-bold text-on-surface'}`}>
                    {notification.title}
                  </h3>
                  <span className={`px-2 py-[2px] rounded-full text-[10px] font-bold uppercase tracking-wider border ${getTypeStyles(notification.type)}`}>
                    {notification.type}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant/80 leading-relaxed break-words">
                  {notification.message}
                </p>
              </div>
            </div>

            {/* Micro Interaction Actions Column */}
            <div className="flex items-center sm:flex-col sm:items-end justify-between sm:justify-start gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-outline-variant/40 sm:self-stretch">
              {!notification.is_read ? (
                <button
                  type="button"
                  onClick={() => markRead.mutate(notification.id)}
                  disabled={markRead.isPending}
                  className="inline-flex items-center gap-1 text-xs text-primary font-bold hover:text-primary-container transition-colors py-1 px-2 rounded-lg hover:bg-primary-container/5"
                >
                  <span className="material-symbols-outlined text-[16px]">done</span>
                  <span>Mark read</span>
                </button>
              ) : (
                <span className="text-[11px] font-semibold text-outline px-2 py-1 flex items-center gap-1 select-none">
                  <span className="material-symbols-outlined text-[14px]">done_all</span>
                  Read
                </span>
              )}

              {notification.action_url && (
                <Link
                  to={notification.action_url}
                  className="inline-flex items-center gap-1 text-xs bg-surface-container hover:bg-surface-container-high text-on-surface border border-outline-variant font-semibold px-3 py-1.5 rounded-lg transition-all active:scale-95 shadow-sm"
                >
                  <span>Open</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  })();

  return (
    <div className="min-h-screen bg-background text-on-background pb-24">
      {/* Sticky App Navigation Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between px-4 w-full bg-surface/80 backdrop-blur-md border-b border-outline-variant py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-outline-variant bg-white text-on-surface-variant transition hover:text-on-surface hover:bg-surface-container active:scale-95"
            aria-label="Go back"
            type="button"
          >
            <span className="material-symbols-outlined text-xl">arrow_back</span>
          </button>
          <div>
            <h1 className="text-sm sm:text-base font-bold text-gray-900 gap-2 flex items-center">
              Notifications
              {unreadCount > 0 && (
                <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full text-xs font-bold bg-primary text-on-primary animate-pulse">
                  {unreadCount}
                </span>
              )}
            </h1>
          </div>
        </div>

        <Link 
          to="/dashboard/orders" 
          className="inline-flex items-center gap-1 border border-outline-variant bg-white hover:bg-surface-container text-on-surface-variant font-semibold text-xs px-3 py-2 rounded-lg transition-transform active:scale-95 shadow-sm"
        >
          <span>View Orders</span>
        </Link>
      </header>

      {/* Main Container Layer */}
      <main className="max-w-4xl mx-auto px-4 mt-4 space-y-4">
        {/* Subtle Interactive Instruction Header Tip */}
        {unreadCount > 0 && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-outline-variant/60 bg-white px-4 py-2.5 shadow-sm">
            <p className="text-xs text-on-surface-variant">
              Tap <strong className="text-primary font-bold">Mark read</strong> to update status indicators instantly.
            </p>
            <span className="flex-shrink-0 text-[11px] font-bold uppercase tracking-wider text-primary bg-primary-container/10 px-2 py-0.5 rounded-md">
              {unreadCount} New
            </span>
          </div>
        )}

        {pageBody}
      </main>
    </div>
  );
}