import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { CopyEmail } from './CopyEmail';
export const metadata = { title: 'Contact' };
const email = 'saahil.doshi@outlook.com';
const profiles = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/saahil-doshi/', icon: Linkedin },
  { name: 'GitHub', href: 'https://github.com/saahildoshi', icon: Github },
];
export default function ContactPage() {
  return (
    <section className="contact-page mx-auto grid max-w-6xl items-center px-6">
      <Image
        src="/images/saahil-doshi.webp"
        width={1050}
        height={1050}
        sizes="(min-width: 768px) 40vw, 28vw"
        alt="Saahil Doshi"
        priority
        className="contact-portrait"
      />
      <h1>Contact me</h1>
      <div className="contact-links">
        <p className="mb-8 max-w-md text-lg leading-8 text-white/75">
          If you are working on a rocket, a robot or a wind tunnel experiment, I would love to hear what you
          are testing. Email is the easiest way to reach me.
        </p>
        <div className="flex items-center gap-2 border-y border-white/20">
          <a className="contact-row flex-1 text-accentneongreen" href={`mailto:${email}`}>
            <Mail size={20} aria-hidden />
            {email}
          </a>
          <CopyEmail email={email} />
        </div>
        {profiles.map(({ name, href, icon: Icon }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="contact-row border-b border-white/20"
          >
            <Icon size={20} aria-hidden />
            {name}
            <ArrowUpRight size={19} className="ml-auto" aria-hidden />
          </a>
        ))}
        <a href="/Saahil-Doshi-Resume.pdf" download className="contact-row border-b border-white/20">
          <Download size={20} aria-hidden />
          Download résumé<span className="ml-auto text-sm text-white/60">PDF</span>
        </a>
        <Link
          href="/projects"
          className="mt-7 inline-flex items-center gap-2 text-white/75 hover:text-accentneongreen"
        >
          Browse projects <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}
