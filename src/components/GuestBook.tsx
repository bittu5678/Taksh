import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

/**
 * GuestBook Component
 * Allows visitors to leave birthday wishes with realtime updates
 */

interface GuestMessage {
  id: string;
  name: string;
  message: string;
  created_at: string;
}

const GuestBook = () => {
  const [messages, setMessages] = useState<GuestMessage[]>([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Fetch existing messages
  useEffect(() => {
    const fetchMessages = async () => {
      const { data, error } = await supabase
        .from('guestbook_messages')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);

      if (!error && data) {
        setMessages(data);
      }
    };

    fetchMessages();

    // Subscribe to realtime updates
    const channel = supabase
      .channel('guestbook-changes')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'guestbook_messages',
        },
        (payload) => {
          setMessages((prev) => [payload.new as GuestMessage, ...prev].slice(0, 20));
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setIsSubmitting(true);

    const { error } = await supabase.from('guestbook_messages').insert([
      {
        name: name.trim(),
        message: message.trim(),
      },
    ]);

    setIsSubmitting(false);

    if (!error) {
      setName('');
      setMessage('');
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  // Format date nicely
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      <h3 className="text-2xl sm:text-3xl font-cursive text-primary text-center mb-6">
        📝 Leave a Birthday Wish
      </h3>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 border border-primary/20 shadow-lg mb-8"
      >
        {/* Name input */}
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
            Your Name 💕
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name..."
            maxLength={50}
            className="w-full px-4 py-3 rounded-xl border border-primary/30 bg-background/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            required
          />
        </div>

        {/* Message input */}
        <div className="mb-4">
          <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
            Your Wish 🎁
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your birthday wish here..."
            rows={3}
            maxLength={500}
            className="w-full px-4 py-3 rounded-xl border border-primary/30 bg-background/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
            required
          />
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={isSubmitting || !name.trim() || !message.trim()}
          className="w-full py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-semibold hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? '✨ Sending...' : '💌 Send Wish'}
        </button>

        {/* Success message */}
        {showSuccess && (
          <div className="mt-4 text-center text-primary animate-fade-in-up">
            🎉 Your wish has been sent! Thank you! 🎉
          </div>
        )}
      </form>

      {/* Messages list */}
      <div className="space-y-4">
        <h4 className="text-lg font-display text-foreground text-center">
          Recent Wishes ({messages.length})
        </h4>

        {messages.length === 0 ? (
          <p className="text-center text-muted-foreground font-display italic">
            Be the first to leave a birthday wish! ✨
          </p>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
            {messages.map((msg, index) => (
              <div
                key={msg.id}
                className="bg-card/60 backdrop-blur-sm rounded-xl p-4 border border-primary/10 hover:border-primary/30 transition-all"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="font-semibold text-primary font-cursive text-lg">
                    {msg.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {formatDate(msg.created_at)}
                  </span>
                </div>
                <p className="text-foreground font-display text-sm leading-relaxed">
                  {msg.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GuestBook;
