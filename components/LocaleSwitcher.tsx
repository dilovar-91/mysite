// app/components/LocaleSwitcher.tsx
'use client';

import { useTranslations } from 'next-intl';
import { routing } from '@/i18n/routing';
import { usePathname, useRouter } from 'next/navigation';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Globe, Flag } from 'lucide-react';

import { ReactComponent } from 'react';

// Optional: Map locale to flag emoji or icon props
const LocaleFlag: Record<string, { icon: ReactComponent; label: string }> = {
  en: { icon: Flag, label: 'English' },
  ru: { icon: Flag, label: 'Русский' },
  tg: { icon: Flag, label: 'Tajik' },
};

// Or better: use emojis for visual clarity
const LocaleEmoji: Record<string, string> = {
  en: '🇬🇧',
  ru: 'RU',
  tg: 'TG',
};

console.log(routing.locales)

export default function LocaleSwitcher() {
  const t = useTranslations('LocaleSwitcher');
  const router = useRouter();
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || routing.defaultLocale;

  const handleChange = (newLocale: string) => {
    const segments = pathname.split('/').filter((seg) => seg !== '' && !routing.locales.includes(seg as any));
    const newPath = `/${newLocale}${segments.length > 0 ? '/' : ''}${segments.join('/')}`;
    router.push(newPath);
    router.refresh();
  };

  return (
    <Select onValueChange={handleChange} defaultValue={locale}>
      <SelectTrigger className="w-[180px]" aria-label={t('label')}>
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 opacity-70" />
          <SelectValue placeholder={t('label')}>
            {/* Display current locale with emoji */}
            <span className="flex items-center gap-2">
              <span>{LocaleEmoji[locale] || '🌐'}</span>
              {t('locale', { locale })}
            </span>
          </SelectValue>
        </div>
      </SelectTrigger>
      <SelectContent>
        {routing.locales.map((cur) => {
          const DisplayIcon = () => (
            <span className="mr-2">{LocaleEmoji[cur] || '🌐'}</span>
          );
          return (
            <SelectItem key={cur} value={cur} className="flex items-center">
              <DisplayIcon />
              {t('locale', { locale: cur })}
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}