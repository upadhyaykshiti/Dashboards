// 'use client';
// import Link from 'next/link';
// import { usePathname, useRouter } from 'next/navigation';
// import gsap from 'gsap';

// export default function Navbar(){ 
//   const router = useRouter();
//   const path = usePathname();
//   const links = ['admin','ecommerce','finance','fitness','project'];

//   // simple page transition
//   const handleNav = (href) => {
//     gsap.to('main', { opacity: 0, y: 20, duration: 0.25, onComplete: () => router.push(href) });
//   };

//   return (
//     <header className="sticky top-0 z-30 border-b bg-white/80 backdrop-blur-md">
//       <div className="flex items-center justify-between px-4 py-3 mx-auto max-w-7xl">
//         <div className="text-lg font-bold">Dashboard</div>
//         <nav className="flex items-center gap-3">
//           {links.map(l => (
//             <button key={l} onClick={() => handleNav('/' + l)} className={"px-3 py-2 rounded-md transition " + (path?.includes(l) ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50')}>
//               {l}
//             </button>
//           ))}
//         </nav>
//       </div>
//     </header>
//   );
// }

'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import gsap from 'gsap';

export default function Navbar() {
  const router = useRouter();
  const path = usePathname();
  const links = ['admin', 'ecommerce', 'finance', 'fitness', 'project'];

  // Animate out + navigate
  const handleNav = (href) => {
    if (path === href) return; // prevent double animation on same route
    gsap.to('main', {
      opacity: 0,
      y: 20,
      duration: 0.25,
      onComplete: () => router.push(href),
    });
  };

  // Animate in whenever route changes
  useEffect(() => {
    gsap.fromTo(
      'main',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', delay: 0.1 }
    );
  }, [path]);

  return (
    <header className="sticky top-0 z-30 border-b bg-white/80 backdrop-blur-md">
      <div className="flex items-center justify-between px-4 py-3 mx-auto max-w-7xl"   style={{ justifyContent: "center" }}
>
        {/* <div className="text-lg font-bold">Dashboard</div> */}

        <nav className="flex items-center gap-3">
          {links.map((l) => {
            const href = '/' + l;
            const active = path === href;
            return (
              <button
                key={l}
                onClick={() => handleNav(href)}
                className={`capitalize px-3 py-2 rounded-md text-sm transition ${
                  active
                    ? 'bg-indigo-600 text-white'
                    : 'hover:bg-indigo-50 text-gray-700'
                }`}
              >
                {l}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
