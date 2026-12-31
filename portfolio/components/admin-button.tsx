'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const KEY = 'admin-signed-in';

// Says "guest", or the admin's name once signed in. It leads to /private, where Rauthy asks for the
// sign-in. Only a browser that has opened /private before asks who is signed in, so ordinary
// visitors never cause that request.
export default function AdminButton() {
  const [name, setName] = useState('guest');
  const pathname = usePathname();

  useEffect(() => {
    try {
      if (pathname !== '/private' && !localStorage.getItem(KEY)) return;
    } catch {
      return;
    }
    fetch('/private/me', { cache: 'no-store' })
      .then(async (r) => {
        if (r.ok) {
          setName((await r.json()).name);
          localStorage.setItem(KEY, '1');
        } else {
          localStorage.removeItem(KEY);
        }
      })
      .catch(() => {});
  }, [pathname]);

  return (
    <a href="/private" rel="nofollow" className="absolute right-4 bottom-3 sm:bottom-4 text-sm text-gray-600 hover:text-black hover:underline">
      {name}
    </a>
  );
}
