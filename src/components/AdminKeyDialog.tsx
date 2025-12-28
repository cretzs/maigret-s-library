import { useState } from 'react';
import { Lock, Unlock, X } from 'lucide-react';
import { useRating } from '@/contexts/RatingContext';
import { useLocale } from '@/contexts/LocaleContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const AdminKeyDialog = () => {
  const { isAdmin, unlockAdmin, lockAdmin } = useRating();
  const { t } = useLocale();
  const [key, setKey] = useState('');
  const [error, setError] = useState(false);
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = unlockAdmin(key);
    if (success) {
      setOpen(false);
      setKey('');
      setError(false);
    } else {
      setError(true);
    }
  };

  if (isAdmin) {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={lockAdmin}
        className="text-primary hover:text-primary/80 gap-2"
      >
        <Unlock className="w-4 h-4" />
        <span className="hidden sm:inline">{t('rating.admin')}</span>
      </Button>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground gap-2">
          <Lock className="w-4 h-4" />
          <span className="hidden sm:inline">{t('rating.admin')}</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t('rating.admin')}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-sm text-muted-foreground">{t('rating.enterKey')}</p>
          <Input
            type="password"
            value={key}
            onChange={(e) => {
              setKey(e.target.value);
              setError(false);
            }}
            placeholder="••••••••"
            className={error ? 'border-destructive' : ''}
          />
          {error && (
            <p className="text-sm text-destructive">{t('rating.invalidKey')}</p>
          )}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button type="submit">
              <Unlock className="w-4 h-4 mr-2" />
              {t('rating.unlock')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AdminKeyDialog;
