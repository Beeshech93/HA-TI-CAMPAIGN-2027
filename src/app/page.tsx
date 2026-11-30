import Link from "next/link";
import { ArrowUpRight, CalendarDays, CheckCircle2, ClipboardList, Megaphone, ShieldCheck, Users } from "lucide-react";

const modules = [
  { title: "Social Media Center", description: "Planifier les communications officielles, gérer les contenus et suivre leur publication.", href: "/dashboard/social", icon: Megaphone, tag: "Module prioritaire" },
  { title: "Équipes & responsabilités", description: "Organiser les équipes, les rôles et les tâches opérationnelles.", href: "/dashboard/social", icon: Users, tag: "À construire" },
  { title: "Agenda & événements", description: "Centraliser les rendez-vous, événements et besoins logistiques.", href: "/dashboard/social", icon: CalendarDays, tag: "À construire" },
  { title: "Rapports d'activité", description: "Suivre les rapports opérationnels et les actions en attente.", href: "/dashboard/social", icon: ClipboardList, tag: "À construire" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#07111f]">
      <header className="border-b border-white/10 bg-[#0b1728]/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-500 text-white"><ShieldCheck size={21}/></div>
            <div><p className="text-sm font-semibold tracking-wide">HAÏTI CAMPAIGN <span className="text-blue-400">2027</span></p><p className="text-xs text-slate-400">Plateforme de gestion de campagne</p></div>
          </div>
          <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1 text-xs text-blue-300">Espace de travail</span>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[.24em] text-blue-400">Built for Haiti · Conçu pour le terrain</p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl">Le centre de coordination de votre campagne.</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">Une plateforme légère pour organiser les équipes, les opérations, les événements et les communications officielles en français et en kreyòl.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dashboard/social" className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600">Ouvrir Social Media Center <ArrowUpRight size={17}/></Link>
            <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-300"><CheckCircle2 size={16} className="text-emerald-400"/> Fondation du projet initialisée</span>
          </div>
        </div>
        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {modules.map(({title,description,href,icon:Icon,tag}) => <Link key={title} href={href} className="group rounded-2xl border border-white/10 bg-[#0d1b2d] p-6 shadow-panel transition hover:-translate-y-1 hover:border-blue-400/40"><div className="flex items-start justify-between"><div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-500/10 text-blue-400"><Icon size={21}/></div><span className="text-xs text-slate-500">{tag}</span></div><h2 className="mt-5 text-lg font-semibold text-white">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-400">{description}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-blue-400">Explorer <ArrowUpRight size={15}/></span></Link>)}
        </div>
        <p className="mt-12 border-t border-white/10 pt-6 text-xs leading-5 text-slate-500">Cette version est une fondation d'interface. L'authentification, les données de campagne et les connexions aux plateformes sociales seront activées après configuration sécurisée des services.</p>
      </section>
    </main>
  );
}