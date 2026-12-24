import Link from "next/link";

type DressStatus = "AVAILABLE" | "MAINTENANCE";

type PreviewDress = {
  id: string;
  name: string;
  size: string;
  color: string;
  silhouette: string;
  pricePerDay: number;
  status: DressStatus;
  swatchVar: string;
  slots: boolean[]; // 14-day preview bar: true = terisi, false = tersedia
  openRange: string;
};

type PackageTier = {
  id: string;
  name: string;
  summary: string;
  price: number;
  dpPercent: number;
  includes: string[];
};

// ponytail: data contoh statis sebelum apps/api /dresses dan /packages terhubung.
const PREVIEW_DRESSES: PreviewDress[] = [
  {
    id: "dress-clara",
    name: "Clara Silk A-Line",
    size: "S–M",
    color: "Ivory",
    silhouette: "A-line",
    pricePerDay: 850000,
    status: "AVAILABLE",
    swatchVar: "var(--swatch-ivory)",
    slots: [false, false, false, true, true, true, false, false, false, false, true, true, false, false],
    openRange: "14–17 Jan kosong",
  },
  {
    id: "dress-mira",
    name: "Mira Satin Column",
    size: "M",
    color: "Champagne",
    silhouette: "Column",
    pricePerDay: 950000,
    status: "AVAILABLE",
    swatchVar: "var(--swatch-champagne)",
    slots: [true, true, false, false, false, false, false, true, true, false, false, false, false, false],
    openRange: "10–14 Jan kosong",
  },
  {
    id: "dress-nadia",
    name: "Nadia Lace Ballgown",
    size: "L",
    color: "Stone hangat",
    silhouette: "Ballgown",
    pricePerDay: 1150000,
    status: "MAINTENANCE",
    swatchVar: "var(--swatch-stone)",
    slots: [true, true, true, true, false, false, false, false, false, false, true, true, true, false],
    openRange: "12–17 Jan kosong",
  },
];

const PACKAGES: PackageTier[] = [
  {
    id: "pkg-ceremony",
    name: "Paket akad & resepsi",
    summary: "Satu gaun pengantin pilihan lengkap dengan fitting, penyesuaian ringan, dan cuci kering setelah acara.",
    price: 3200000,
    dpPercent: 40,
    includes: [
      "Masa sewa 3 hari dengan tanggal terkunci otomatis",
      "Satu sesi fitting di atelier sebelum hari acara",
      "Penyesuaian ringan bagian panjang dan tali",
      "Tas gaun dan pembersihan standar",
    ],
  },
  {
    id: "pkg-complete",
    name: "Paket hari pernikahan",
    summary: "Dua gaun untuk akad dan resepsi yang dipesan bersamaan dalam satu jadwal sewa.",
    price: 5800000,
    dpPercent: 40,
    includes: [
      "Dua gaun terjadwal dalam satu rentang tanggal",
      "Dua sesi fitting sebelum pengambilan",
      "Sudah termasuk veil dan selendang senada",
      "Prioritas jadwal pengambilan dan pengembalian",
    ],
  },
];

const STEPS = [
  {
    index: "01",
    title: "Pilih gaun dan tanggal",
    body: "Saring berdasarkan ukuran, warna, dan tarif harian. Lihat tanggal yang masih kosong sebelum membuat pesanan.",
  },
  {
    index: "02",
    title: "Kunci jadwal dengan DP",
    body: "Total dan uang muka dihitung otomatis dari harga resmi atelier. Tanggal yang sama tidak bisa dipesan dua kali.",
  },
  {
    index: "03",
    title: "Ambil dan kembalikan",
    body: "Setelah pembayaran dikonfirmasi, pesanan aktif otomatis. Ambil gaun sesuai jadwal fitting dan kembalikan tepat waktu.",
  },
];

const DAYS = ["08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21"];

function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

function CalendarIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function GownMark({ silhouette }: { silhouette: string }) {
  return (
    <svg
      width="64"
      height="88"
      viewBox="0 0 64 88"
      fill="none"
      aria-hidden="true"
      className="text-ink/25"
    >
      {silhouette === "Column" ? (
        <>
          <path d="M24 14 L32 20 L40 14 L42 30 L45 80 L19 80 L22 30 Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M22 30 L42 30" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
        </>
      ) : silhouette === "Ballgown" ? (
        <>
          <path d="M24 14 L32 20 L40 14 L41 32 L58 80 L6 80 L23 32 Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M23 32 L41 32" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
        </>
      ) : (
        <>
          <path d="M24 14 L32 20 L40 14 L41 32 L52 80 L12 80 L23 32 Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M23 32 L41 32" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
        </>
      )}
    </svg>
  );
}

function AvailabilityStrip({
  slots,
  label,
}: {
  slots: boolean[];
  label: string;
}) {
  return (
    <div className="flex flex-col gap-2" aria-label={label}>
      <div className="grid grid-cols-14 gap-1">
        {slots.map((occupied, i) => (
          <span
            key={DAYS[i]}
            title={`${DAYS[i]} Jan: ${occupied ? "Terisi" : "Tersedia"}`}
            className={`h-2 rounded-[2px] transition-colors ${
              occupied ? "bg-accent" : "bg-raised border border-hairline"
            }`}
          />
        ))}
      </div>
      <div className="flex items-center justify-between font-mono text-[11px] text-ink-3 tabular-nums">
        <span>08 Jan</span>
        <span>21 Jan</span>
      </div>
    </div>
  );
}

export default function Home() {
  const featured = PREVIEW_DRESSES[0];
  const rentalDays = 3;
  const subtotal = featured.pricePerDay * rentalDays;
  const dpAmount = Math.round(subtotal * 0.4);

  return (
    <div className="min-h-screen flex flex-col bg-bg text-ink">
      <header className="sticky top-0 z-20 border-b border-hairline bg-bg/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-[17px] font-medium tracking-[-0.01em] text-ink"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="text-accent"
            >
              <rect
                x="1.5"
                y="1.5"
                width="13"
                height="13"
                rx="3"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <line
                x1="4.5"
                y1="8"
                x2="11.5"
                y2="8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span>EZ Wedding</span>
          </Link>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-6 md:flex">
            <Link
              href="/catalog"
              className="text-[14px] text-ink-2 transition-colors hover:text-ink"
            >
              Katalog
            </Link>
            <Link
              href="/packages"
              className="text-[14px] text-ink-2 transition-colors hover:text-ink"
            >
              Paket
            </Link>
            <Link
              href="/contact"
              className="text-[14px] text-ink-2 transition-colors hover:text-ink"
            >
              Kontak
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden text-[14px] text-ink-2 transition-colors hover:text-ink sm:inline-block"
            >
              Masuk
            </Link>
            <Link
              href="/catalog"
              className="inline-flex h-9 items-center justify-center rounded-[8px] bg-accent px-4 text-[14px] font-medium text-accent-ink transition-colors hover:bg-accent-hover active:scale-[0.98]"
            >
              Lihat katalog
            </Link>

            <details className="relative md:hidden">
              <summary
                aria-label="Buka menu navigasi"
                className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-[8px] border border-hairline bg-surface text-ink transition-colors hover:bg-raised [&::-webkit-details-marker]:hidden"
              >
                <MenuIcon />
              </summary>
              <nav
                aria-label="Navigasi seluler"
                className="absolute right-0 mt-2 flex w-48 flex-col gap-1 rounded-[12px] border border-hairline bg-surface p-2"
                style={{ boxShadow: "var(--shadow-md)" }}
              >
                <Link
                  href="/catalog"
                  className="rounded-[8px] px-3 py-2 text-[14px] text-ink transition-colors hover:bg-raised"
                >
                  Katalog
                </Link>
                <Link
                  href="/packages"
                  className="rounded-[8px] px-3 py-2 text-[14px] text-ink transition-colors hover:bg-raised"
                >
                  Paket
                </Link>
                <Link
                  href="/contact"
                  className="rounded-[8px] px-3 py-2 text-[14px] text-ink transition-colors hover:bg-raised"
                >
                  Kontak
                </Link>
                <Link
                  href="/login"
                  className="rounded-[8px] border-t border-hairline px-3 py-2 text-[14px] text-ink-2 transition-colors hover:bg-raised hover:text-ink sm:hidden"
                >
                  Masuk
                </Link>
              </nav>
            </details>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="animate-rise lg:col-span-6">
              <p className="mb-4 text-[13px] font-medium text-ink-3">
                Atelier gaun pengantin
              </p>
              <h1 className="font-serif text-[40px] font-normal leading-[1.06] tracking-[-0.025em] text-ink sm:text-[52px] lg:text-[60px]">
                Sewa gaun pengantin tanpa khawatir jadwal bentrok
              </h1>
              <p className="mt-6 max-w-lg text-[17px] leading-[1.6] text-ink-2">
                Pilih gaun dari koleksi butik kami, cek tanggal yang masih kosong
                secara langsung, lalu kunci jadwal sewa dengan pembayaran DP online.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/catalog"
                  className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-accent px-5 text-[14px] font-medium text-accent-ink transition-colors hover:bg-accent-hover active:scale-[0.98]"
                >
                  <span>Lihat katalog</span>
                  <ArrowRightIcon />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-hairline bg-surface px-5 text-[14px] font-medium text-ink transition-colors hover:bg-raised active:scale-[0.98]"
                >
                  <CalendarIcon />
                  <span>Jadwalkan fitting</span>
                </Link>
              </div>
              <p className="mt-6 text-[13px] text-ink-3">
                Harga transparan · Pembayaran DP 40% · Konfirmasi otomatis
              </p>
            </div>

            <div className="animate-rise lg:col-span-6 [animation-delay:80ms]">
              <div
                className="rounded-[16px] border border-hairline bg-surface p-5 sm:p-6"
                style={{ boxShadow: "var(--shadow-md)" }}
              >
                <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
                  <div>
                    <p className="text-[12px] text-ink-3">Simulasi pemesanan</p>
                    <h2 className="mt-1 text-[18px] font-medium text-ink">
                      {featured.name}
                    </h2>
                    <p className="mt-1 text-[13px] text-ink-2 tabular-nums">
                      Ukuran {featured.size} · {featured.color}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-hairline bg-raised px-2.5 py-1 text-[12px] font-medium text-pos">
                    <span className="h-1.5 w-1.5 rounded-full bg-pos" />
                    Tersedia
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-ink-2">Kalender ketersediaan</span>
                    <span className="font-mono text-[12px] text-ink-3 tabular-nums">
                      14 Jan – 16 Jan dipilih
                    </span>
                  </div>
                  <AvailabilityStrip
                    slots={featured.slots}
                    label="Contoh ketersediaan gaun dua minggu"
                  />
                  <div className="flex items-center gap-4 pt-1 text-[12px] text-ink-3">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-[2px] bg-accent" />
                      Sudah dipesan
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-[2px] border border-hairline bg-raised" />
                      Tersedia
                    </span>
                  </div>
                </div>

                <div className="mt-5 rounded-[8px] border border-hairline bg-raised/60 p-4">
                  <div className="flex items-center justify-between py-1 text-[13px]">
                    <span className="text-ink-2">Tarif per hari</span>
                    <span className="font-mono text-ink tabular-nums">
                      {formatRupiah(featured.pricePerDay)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-1 text-[13px]">
                    <span className="text-ink-2">Durasi sewa</span>
                    <span className="font-mono text-ink tabular-nums">
                      {rentalDays} hari
                    </span>
                  </div>
                  <div className="my-2 border-t border-hairline" />
                  <div className="flex items-center justify-between py-1 text-[14px]">
                    <span className="font-medium text-ink">Total sewa</span>
                    <span className="font-mono font-medium text-ink tabular-nums">
                      {formatRupiah(subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-1 text-[13px]">
                    <span className="text-ink-2">Uang muka (40%)</span>
                    <span className="font-mono font-medium text-accent tabular-nums">
                      {formatRupiah(dpAmount)}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-[12px] text-ink-3">
                  <span>Jadwal otomatis dilepas jika DP lewat batas waktu</span>
                  <span className="font-mono tabular-nums">Anti bentrok</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-hairline bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-serif text-[32px] font-normal leading-[1.12] tracking-[-0.02em] text-ink">
                  Alur pemesanan
                </h2>
                <p className="mt-2 max-w-xl text-[15px] leading-[1.6] text-ink-2">
                  Seluruh pesanan masuk ke satu kalender terpadu, sehingga satu gaun
                  tidak pernah terpesan oleh dua pasangan di tanggal yang sama.
                </p>
              </div>
              <Link
                href="/bookings"
                className="text-[14px] font-medium text-ink underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-accent"
              >
                Cek riwayat pesanan
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {STEPS.map((step) => (
                <div
                  key={step.index}
                  className="rounded-[12px] border border-hairline bg-bg p-6"
                >
                  <span className="font-mono text-[12px] text-ink-3 tabular-nums">
                    {step.index}
                  </span>
                  <h3 className="mt-3 text-[16px] font-medium text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-ink-2">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-hairline bg-bg">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-serif text-[32px] font-normal leading-[1.12] tracking-[-0.02em] text-ink">
                  Pilihan koleksi
                </h2>
                <p className="mt-2 max-w-xl text-[15px] leading-[1.6] text-ink-2">
                  Beberapa gaun pilihan dari atelier kami lengkap dengan ukuran, warna,
                  tarif harian, dan jadwal ketersediaan.
                </p>
              </div>
              <Link
                href="/catalog"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink transition-colors hover:text-accent"
              >
                <span>Buka seluruh katalog</span>
                <ArrowRightIcon />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {PREVIEW_DRESSES.map((dress) => {
                const isAvailable = dress.status === "AVAILABLE";
                return (
                  <article
                    key={dress.id}
                    className="flex flex-col rounded-[12px] border border-hairline bg-surface p-4"
                    style={{ boxShadow: "var(--shadow-sm)" }}
                  >
                    <div
                      className="flex h-56 flex-col justify-between rounded-[8px] border border-hairline p-4"
                      style={{ backgroundColor: dress.swatchVar }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-ink-2 tabular-nums">
                          Ukuran {dress.size}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-[6px] bg-surface/90 px-2 py-0.5 text-[11px] font-medium ${
                            isAvailable ? "text-pos" : "text-warn"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isAvailable ? "bg-pos" : "bg-warn"
                            }`}
                          />
                          {isAvailable ? "Tersedia" : "Perawatan"}
                        </span>
                      </div>

                      <div className="flex items-center justify-center py-2">
                        <GownMark silhouette={dress.silhouette} />
                      </div>

                      <div className="flex items-center justify-between text-[12px] text-ink-2">
                        <span>{dress.color}</span>
                        <span>{dress.silhouette}</span>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
                      <div>
                        <h3 className="text-[16px] font-medium text-ink">
                          {dress.name}
                        </h3>
                        <p className="mt-1 font-mono text-[14px] text-ink-2 tabular-nums">
                          {formatRupiah(dress.pricePerDay)} / hari
                        </p>
                      </div>

                      <div className="space-y-2 border-t border-hairline pt-3">
                        <div className="flex items-center justify-between text-[12px]">
                          <span className="text-ink-3">Jadwal terdekat</span>
                          <span className="font-mono text-ink-2 tabular-nums">
                            {dress.openRange}
                          </span>
                        </div>
                        <AvailabilityStrip
                          slots={dress.slots}
                          label={`Ketersediaan ${dress.name}`}
                        />
                      </div>

                      <Link
                        href={`/dresses/${dress.id}`}
                        className="inline-flex h-9 items-center justify-center rounded-[8px] border border-hairline bg-bg px-3 text-[13px] font-medium text-ink transition-colors hover:bg-raised"
                      >
                        Cek tanggal sewa
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-hairline bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="font-serif text-[32px] font-normal leading-[1.12] tracking-[-0.02em] text-ink">
                  Paket pernikahan
                </h2>
                <p className="mt-3 text-[15px] leading-[1.6] text-ink-2">
                  Paket terukur yang menggabungkan sewa gaun, sesi fitting, dan
                  perawatan akhir dalam satu pesanan dengan DP 40%.
                </p>
                <Link
                  href="/packages"
                  className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-ink underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-accent"
                >
                  <span>Bandingkan paket</span>
                  <ArrowRightIcon />
                </Link>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
                {PACKAGES.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="flex flex-col rounded-[12px] border border-hairline bg-bg p-6"
                  >
                    <h3 className="text-[18px] font-medium text-ink">{pkg.name}</h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-ink-2">
                      {pkg.summary}
                    </p>
                    <div className="mt-5 flex items-baseline justify-between border-y border-hairline py-3">
                      <span className="font-mono text-[22px] font-medium text-ink tabular-nums">
                        {formatRupiah(pkg.price)}
                      </span>
                      <span className="font-mono text-[12px] text-ink-3 tabular-nums">
                        DP {pkg.dpPercent}%
                      </span>
                    </div>
                    <ul className="mt-4 flex-1 space-y-2.5 text-[14px] text-ink-2">
                      {pkg.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/packages"
                      className="mt-6 inline-flex h-10 items-center justify-center rounded-[8px] border border-hairline bg-surface px-4 text-[14px] font-medium text-ink transition-colors hover:bg-raised"
                    >
                      Lihat rincian paket
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-hairline bg-bg">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="flex flex-col justify-between gap-6 rounded-[16px] border border-hairline bg-surface p-6 sm:p-10 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="font-serif text-[28px] font-normal leading-[1.15] tracking-[-0.02em] text-ink sm:text-[32px]">
                  Jadwalkan sesi fitting di atelier
                </h2>
                <p className="mt-2 text-[15px] leading-[1.6] text-ink-2">
                  Ingin memastikan ukuran atau membandingkan dua gaun sebelum membayar
                  DP? Kirim permintaan konsultasi melalui halaman kontak.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-[8px] bg-accent px-5 text-[14px] font-medium text-accent-ink transition-colors hover:bg-accent-hover active:scale-[0.98]"
                >
                  Jadwalkan fitting
                </Link>
                <Link
                  href="/register"
                  className="inline-flex h-11 items-center justify-center rounded-[8px] border border-hairline bg-bg px-5 text-[14px] font-medium text-ink transition-colors hover:bg-raised"
                >
                  Buat akun
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-hairline bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1">
            <span className="text-[14px] font-medium text-ink">EZ Wedding</span>
            <span className="text-[12px] text-ink-3">
              Atelier penyewaan gaun dan paket pernikahan
            </span>
          </div>
          <nav
            aria-label="Navigasi bawah"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-ink-2"
          >
            <Link href="/catalog" className="transition-colors hover:text-ink">
              Katalog
            </Link>
            <Link href="/packages" className="transition-colors hover:text-ink">
              Paket
            </Link>
            <Link href="/contact" className="transition-colors hover:text-ink">
              Kontak
            </Link>
            <Link href="/login" className="transition-colors hover:text-ink">
              Masuk
            </Link>
            <Link href="/dashboard" className="transition-colors hover:text-ink">
              Akun saya
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
