import React from 'react';
import { Bell, X, Sparkles, Flame, Check } from 'lucide-react';

interface NotificationsDrawerProps {
  onClose: () => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({ onClose }) => {
  const notifications = [
    {
      id: 'n1',
      title: 'Aura 3D Kits V4.0 Dropped!',
      time: '10 mins ago',
      desc: '20% off all Unreal 5 & Blender assets with code SAVE5.',
      icon: <Sparkles className="w-4 h-4 text-amber-400" />
    },
    {
      id: 'n2',
      title: 'New Commission Slots Open',
      time: '2 hours ago',
      desc: 'Q3/Q4 custom VTuber rigging & stream overlay slots now active.',
      icon: <Flame className="w-4 h-4 text-pink-400" />
    },
    {
      id: 'n3',
      title: 'Loyalty Reward Unlocked',
      time: '1 day ago',
      desc: '300 PTS Silver tier member benefits applied to your session.',
      icon: <Check className="w-4 h-4 text-green-400" />
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex justify-end">
      <div className="aura-glass max-w-sm w-full h-full p-6 border-l border-purple-500/40 flex flex-col justify-between animate-in slide-in-from-right duration-200">
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-purple-400" />
              <h3 className="font-bold text-white text-base">Notifications</h3>
            </div>
            <button onClick={onClose} className="p-1 rounded-full hover:bg-white/10 text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-3">
            {notifications.map((n) => (
              <div key={n.id} className="p-3 rounded-xl bg-[#0A0612] border border-white/10 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-purple-500/20 shrink-0">{n.icon}</div>
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white text-xs">{n.title}</h4>
                    <span className="font-mono-code text-[9px] text-gray-500">{n.time}</span>
                  </div>
                  <p className="text-[11px] text-gray-400 mt-0.5">{n.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button onClick={onClose} className="w-full aura-glass py-2.5 rounded-xl text-xs font-mono-code text-gray-300 hover:text-white text-center">
          Mark All As Read
        </button>
      </div>
    </div>
  );
};
