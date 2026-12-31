import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import WhatsAppLink from '@/components/WhatsAppLink';
import { menuItems } from '@/data/menu';
import { getCloudinaryUrl } from '@/lib/cloudinary';
import { COMPANY } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contoh Menu Seminggu',
  description:
    'Contoh menu makan siang karyawan dari RETABA untuk satu minggu, Senin sampai Sabtu. Menu berganti setiap minggu dan bisa disesuaikan dengan anggaran perusahaan.',
  alternates: { canonical: '/contoh-menu' },
};

/** Same week as the sample menu PDF in the Belanja app: change both together. */
const week = [
  { day: 'Senin', dishes: ['Ayam Goreng', 'Tempe Orek Basah', 'Sayur Asem'] },
  { day: 'Selasa', dishes: ['Ikan Lele Goreng', 'Tahu Goreng', 'Tumis Kangkung'] },
  { day: 'Rabu', dishes: ['Ayam Rendang', 'Perkedel', 'Tumis Daun Singkong'] },
  { day: 'Kamis', dishes: ['Telur Balado', 'Tempe Orek Kering', 'Tumis Buncis'] },
  { day: 'Jumat', dishes: ['Ikan Nila Goreng', 'Tempe Goreng', 'Urap'] },
  { day: 'Sabtu', dishes: ['Ayam Kari', 'Terong Balado', 'Tumis Capcay'] },
];

const steps = [
  { title: 'Chat kami', text: 'Sebutkan jumlah karyawan, lokasi, dan anggaran per porsi.' },
  { title: 'Terima menu dan harga', text: 'Kami susunkan menu satu minggu yang pas dengan anggaran itu.' },
  { title: 'Kami antar setiap hari', text: 'Menunya berganti setiap minggu, jadi karyawan tidak bosan.' },
];

/** Fails the build when a dish is renamed in the menu data, instead of showing a broken photo. */
function photo(name: string) {
  const item = menuItems.find((m) => m.name === name);
  if (!item) throw new Error(`Contoh menu: "${name}" is not in src/data/menu.ts`);
  return getCloudinaryUrl(item.image, { width: 800, height: 600 });
}

const button =
  'inline-flex items-center justify-center gap-3 bg-green hover:bg-green/90 text-white px-7 py-4 rounded-2xl font-bold text-base transition-colors';

export default function ContohMenuPage() {
  return (
    <main id="main">
      <section className="pt-28 pb-10 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-black text-ink mb-4 max-w-3xl leading-tight">
            Contoh menu makan siang karyawan, <span className="text-green">satu minggu</span>
          </h1>
          <p className="text-ink/70 text-lg max-w-2xl mb-7">
            Setiap paket sudah lengkap: nasi putih, lauk utama, lauk pendamping, sayur, sambal, buah,
            dan kerupuk. Menunya bisa disesuaikan dengan anggaran perusahaan.
          </p>
          <WhatsAppLink cta="contoh_menu_hero" className={button}>
            <WhatsAppIcon className="w-5 h-5" />
            Tanya harga lewat WhatsApp
          </WhatsAppLink>
        </div>
      </section>

      <section className="pb-16 bg-white" aria-label="Menu Senin sampai Sabtu">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {week.map(({ day, dishes }, i) => (
              <li key={day} className="border border-border rounded-2xl overflow-hidden bg-white">
                <div className="grid grid-cols-3 grid-rows-2 gap-1 h-56">
                  {dishes.map((dish, n) => (
                    <div key={dish} className={`relative ${n === 0 ? 'col-span-2 row-span-2' : ''}`}>
                      <Image
                        src={photo(dish)}
                        alt={dish}
                        fill
                        priority={i === 0}
                        className="object-cover"
                        sizes={n === 0 ? '(max-width: 640px) 67vw, 260px' : '(max-width: 640px) 33vw, 130px'}
                      />
                    </div>
                  ))}
                </div>
                <div className="p-5">
                  <h2 className="text-green font-bold text-sm mb-1">{day}</h2>
                  <p className="text-ink font-black text-xl leading-snug">{dishes[0]}</p>
                  <p className="text-ink/70 mt-1">
                    {dishes[1]}, {dishes[2]}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="text-ink/60 text-sm mt-5">
            Foto sebagai ilustrasi, penyajiannya bisa berbeda.
          </p>
        </div>
      </section>

      <section className="py-14 bg-teal/10 border-y border-teal/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-ink mb-8">Cara mulainya</h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <li key={step.title}>
                <h3 className="font-bold text-ink text-lg">
                  {i + 1}. {step.title}
                </h3>
                <p className="text-ink/70 mt-1">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="text-ink mt-10">
            Dipercaya lebih dari 20 perusahaan. Bersertifikat Halal, No. {COMPANY.halalCertNo}.
          </p>
        </div>
      </section>

      <section className="py-14 bg-yellow">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-ink mb-3">Mau menu yang pas dengan anggaran Anda?</h2>
          <p className="text-ink/80 mb-7 max-w-xl">
            Chat kami, nanti kami kirimkan menu satu minggu lengkap dengan harganya.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <WhatsAppLink cta="contoh_menu_cta" className={button}>
              <WhatsAppIcon className="w-5 h-5" />
              Minta menu dan harga
            </WhatsAppLink>
            <Link href="/menu" className="text-ink font-semibold underline underline-offset-4">
              Lihat semua pilihan masakan
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
