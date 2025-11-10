import Beam from "@/components/Beam";
import { Button } from "@/components/ui/button";
import { DottedMap } from "@/components/ui/dotted-map";
import { Globe } from "@/components/ui/globe";
import { markers } from "@/lib/utils";
import { CalendarCheck, ChevronRight, HandshakeIcon, PackageCheckIcon, ShieldCheckIcon, Target } from "lucide-react";
import Link from "next/link";

const links = [
  {
    title: 'Features',
    href: '#',
  },
  {
    title: 'Solution',
    href: '#',
  },
  {
    title: 'Customers',
    href: '#',
  },
  {
    title: 'Pricing',
    href: '#',
  },
  {
    title: 'Help',
    href: '#',
  },
  {
    title: 'About',
    href: '#',
  },
]

export default function Home() {
  return (
    <>
      <section data-name="hero-section" id="home" className="relative grid w-full md:min-h-[80vh] overflow-hidden sm:grid-cols-1 md:grid-cols-2 bg-primary">
        <div data-name="hero-content" className="flex flex-col items-center justify-center text-center md:text-left px-6">
          <div>
            <h1 className="text-7xl md:text-8xl font-bold tracking-wide text-white">
              Dsn Exports
            </h1>
            <p className="text-muted-foreground mt-7 max-w-md">
              Lorem ipsum dolor, sit amet consectetur adipisicing.
            </p>
          </div>
        </div>
        <div data-name="hero-visual" className="relative hidden md:block">
          <Globe />
        </div>
      </section>

      <section className="bg-primary" data-name="hero-extension">
        <div className="relative h-[500px] w-full overflow-hidden">
          <div className="to-secondary-foreground absolute inset-0 bg-radial from-transparent to-70%" />
          <DottedMap markers={markers} />
        </div>
      </section>

      {/* about section */}
      <section data-name="about-section" id='about'>
        <div className="bg-muted/50 py-24">
          <div className="mx-auto w-full max-w-5xl px-6">
            <div className="grid gap-12 md:grid-cols-5">
              <div className="md:col-span-2">
                <h2 className="text-foreground text-balance text-4xl font-semibold">
                  At DSN Exports, we believe that great businesses are built on trust, quality, and lasting relationships.
                </h2>
                <Button
                  className="mt-8 pr-2"
                  variant="outline"
                  asChild>
                  <Link href="#">
                    Learn more
                    <ChevronRight className="size-4 opacity-50" />
                  </Link>
                </Button>
              </div>

              <div className="space-y-6 md:col-span-3 md:space-y-10">
                <div>
                  <div className="flex items-center gap-2">
                    <Target className="size-5" />
                    <h3 className="text-foreground text-lg font-semibold">
                      Delivery
                    </h3>
                  </div>
                  <p className="text-muted-foreground mt-3 text-balance">
                    From the first handshake to the final shipment, we ensure every step of the process reflects our core values — integrity, transparency, and commitment. Our team works closely with trusted suppliers and logistics partners to guarantee timely deliveries and consistent quality across all consignments.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <CalendarCheck className="size-5" />
                    <h3 className="text-foreground text-lg font-semibold">Delivery Satisfaction</h3>
                  </div>
                  <p className="text-muted-foreground mt-3 text-balance">
                    Driven by passion and professionalism, we’re more than just an export company — we’re a bridge between cultures, helping bring the richness of local products to the world stage.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative -mx-12 mt-16 px-12">
              <div className="bg-background rounded-(--radius) relative mx-auto overflow-hidden border border-transparent shadow-lg shadow-black/10 ring-1 ring-black/10">
                {/* <Image
                  src="/exp.jpg"
                  alt="app screen"
                  width="2880"
                  height="1842"
                /> */}
                <Beam />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* feature section */}
      <section data-name="feature-section" id='features'>
        <div className="py-24">
          <div className="mx-auto w-full max-w-5xl px-6">
            <div className="@container mx-auto max-w-2xl">
              <div>
                <h2 className="text-foreground text-4xl font-semibold">Why choose Us?</h2>
                <p className="text-muted-foreground mb-12 mt-4 text-xl">Delivering quality beyond borders.
                  We don’t just export products — we export trust, consistency, and excellence. Every shipment reflects our promise to uphold the highest standards in sourcing, packaging, and timely delivery.</p>
              </div>

              <div className="@sm:grid-cols-2 @2xl:grid-cols-3 my-12 grid gap-6">
                <div className="space-y-2">
                  <span className="mb-4 block text-3xl"><ShieldCheckIcon /></span>
                  <h3 className="text-xl font-medium">Uncompromised Quality</h3>
                  <p className="text-muted-foreground">Every product is handpicked and inspected to meet international standards. From sourcing to packaging, we maintain rigorous quality checks so that only the finest goods reach our partners — fresh, authentic, and ready for the global market.</p>
                </div>
                <div className="space-y-2">
                  <span className="mb-4 block text-3xl"><PackageCheckIcon /></span>
                  <h3 className="text-xl font-medium">Reliable Logistics & Timely Delivery</h3>
                  <p className="text-muted-foreground">We understand that time is as valuable as quality. Our streamlined supply chain and trusted shipping partners ensure every consignment reaches its destination on schedule, safely and efficiently. Reliability is not just a claim — it’s our operational principle.</p>
                </div>
                <div className="space-y-2">
                  <span className="mb-4 block text-3xl"><HandshakeIcon /></span>
                  <h3 className="text-xl font-medium">Trusted Partnerships</h3>
                  <p className="text-muted-foreground">We believe in long-term relationships built on transparency and mutual growth. Our clients see us not just as exporters, but as partners who share their commitment to quality, integrity, and success across borders.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* contact Us */}
      <footer data-name="contact" className="bg-muted py-16" id='contact'>
        <div className="mx-auto max-w-5xl px-6">
          <Link
            href="#home"
            aria-label="go home"
            className="mx-auto block size-fit">
            DSN Exports
          </Link>

          <div className="my-8 flex flex-wrap justify-center gap-6">
            {links.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="text-muted-foreground hover:text-primary block duration-150">
                <span>{link.title}</span>
              </Link>
            ))}
          </div>
          <div className="my-8 flex flex-wrap justify-center gap-6 text-sm">
            <Link
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X/Twitter"
              className="text-muted-foreground hover:text-primary block">
              <svg
                className="size-6"
                xmlns="http://www.w3.org/2000/svg"
                width="1em"
                height="1em"
                viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M10.488 14.651L15.25 21h7l-7.858-10.478L20.93 3h-2.65l-5.117 5.886L8.75 3h-7l7.51 10.015L2.32 21h2.65zM16.25 19L5.75 5h2l10.5 14z"></path>
              </svg>
            </Link>
            <Link
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted-foreground hover:text-primary block">
              <svg
                className="size-6"
                xmlns="http://www.w3.org/2000/svg"
                width="1em"
                height="1em"
                viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37z"></path>
              </svg>
            </Link>
            <Link
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-muted-foreground hover:text-primary block">
              <svg
                className="size-6"
                xmlns="http://www.w3.org/2000/svg"
                width="1em"
                height="1em"
                viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95"></path>
              </svg>
            </Link>
            <Link
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Threads"
              className="text-muted-foreground hover:text-primary block">
              <svg
                className="size-6"
                xmlns="http://www.w3.org/2000/svg"
                width="1em"
                height="1em"
                viewBox="0 0 24 24">
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M19.25 8.505c-1.577-5.867-7-5.5-7-5.5s-7.5-.5-7.5 8.995s7.5 8.996 7.5 8.996s4.458.296 6.5-3.918c.667-1.858.5-5.573-6-5.573c0 0-3 0-3 2.5c0 .976 1 2 2.5 2s3.171-1.027 3.5-3c1-6-4.5-6.5-6-4"
                  color="currentColor"></path>
              </svg>
            </Link>
            <Link
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-muted-foreground hover:text-primary block">
              <svg
                className="size-6"
                xmlns="http://www.w3.org/2000/svg"
                width="1em"
                height="1em"
                viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3"></path>
              </svg>
            </Link>
            <Link
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="text-muted-foreground hover:text-primary block">
              <svg
                className="size-6"
                xmlns="http://www.w3.org/2000/svg"
                width="1em"
                height="1em"
                viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6c0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64c0 3.33 2.76 5.7 5.69 5.7c3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48"></path>
              </svg>
            </Link>
          </div>
          <span className="text-muted-foreground block text-center text-sm"> © {new Date().getFullYear()} Tailark Mist, All rights reserved</span>
        </div>
      </footer>

    </>
  );
}
