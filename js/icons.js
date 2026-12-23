/* Inline, dependency-free icons used by the public hub. */
(function(global){
  const svg=(body)=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const ICONS={
    instagram:svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r=".8" fill="currentColor"/>'),
    youtube:svg('<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>'),
    telegram:svg('<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>'),
    whatsapp:svg('<path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z"/><path d="M9 8.5c1 3 2.5 4.5 5.5 5.5l1-1.5 2 1c-.2 1.7-1.3 2.5-2.8 2.3-4-.7-7.3-4-8-8-.2-1.5.6-2.6 2.3-2.8l1 2z"/>'),
    facebook:svg('<path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v5h4v-5h3l1-4h-4V9a1 1 0 0 1 1-1Z"/>'),
    tiktok:svg('<path d="M14 4v10.5a4.5 4.5 0 1 1-4-4.47"/><path d="M14 4c.5 3 2.5 5 5 5"/>'),
    email:svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>'),
    website:svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>'),
    x:svg('<path d="M4 4l16 16M20 4 4 20"/>'),
    linkedin:svg('<path d="M4 9v11M4 4v.1M9 20v-6a4 4 0 0 1 8 0v6M9 10v10"/><rect x="2" y="8" width="4" height="12" rx="1"/><path d="M9 10V8"/>'),
    github:svg('<path d="M9 19c-4 1.2-4-2-6-2m12 4v-3.1a2.7 2.7 0 0 0-.8-2.1c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.5 7a4.3 4.3 0 0 0-.1-3S17.4 3.7 15 5a12 12 0 0 0-6 0C6.6 3.7 5.6 4 5.6 4A4.3 4.3 0 0 0 5.5 7a4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.8 5.7 5.5 6A2.7 2.7 0 0 0 9 18.5V21"/>'),
    generic:svg('<path d="M7 17 17 7M7 7h10v10"/>'),
    pin:svg('<path d="m16 3 5 5-4 1-4 4-1 5-2-2-5 5-2-2 5-5-2-2 5-1 4-4z"/>')
  };
  const platforms=[['instagram','Instagram'],['facebook','Facebook'],['tiktok','TikTok'],['youtube','YouTube'],['telegram','Telegram'],['whatsapp','WhatsApp'],['email','Email'],['website','Website'],['x','X'],['linkedin','LinkedIn'],['github','GitHub']].map(([id,en])=>({id,ar:en==='Email'?'بريد إلكتروني':en==='Website'?'موقع إلكتروني':en==='GitHub'?'جيت هب':en,en}));
  global.AppIcons={get(name){return ICONS[String(name||'').toLowerCase()]||ICONS.generic},platforms};
})(window);
