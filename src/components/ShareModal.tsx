import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Copy, Check } from 'lucide-react';
import type { Menu, Dish } from '@/data/types';
import { encodeShareData } from '@/lib/share';

export function ShareModal({
  menu,
  dishes,
  onClose,
}: {
  menu: Menu;
  dishes: Dish[];
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const token = encodeShareData(menu, dishes);
  const url = `${window.location.origin}/#/share/${token}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink-900/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-[480px] p-6 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-serif font-bold text-lg text-ink-900">
            提交给老公
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-cream-200 active:scale-90 transition"
            aria-label="关闭"
          >
            <X className="w-5 h-5 text-ink-500" />
          </button>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-white p-3 rounded-2xl shadow-soft mb-4">
            <QRCodeSVG value={url} size={184} fgColor="#3D2E25" />
          </div>
          <p className="text-sm text-ink-500 text-center mb-4">
            让老公扫码即可查看菜单、食材清单与制作步骤
          </p>
          <div className="w-full flex items-center gap-2 bg-cream-100 rounded-xl p-2.5">
            <span className="text-xs text-ink-500 flex-1 truncate">{url}</span>
            <button
              onClick={handleCopy}
              className="shrink-0 bg-terracotta-400 text-white rounded-lg px-3 py-1.5 text-xs font-medium flex items-center gap-1 active:scale-95 transition"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              {copied ? '已复制' : '复制链接'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
