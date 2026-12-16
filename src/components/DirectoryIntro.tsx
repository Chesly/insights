import type { ReactNode } from "react";
export default function DirectoryIntro({title,children}:{title:string;children:ReactNode}){
return <section className="mb-4 w-full"><h2 className="text-xl font-semibold text-navy dark:text-white">{title}</h2><p className="mt-1 leading-relaxed text-navy/70 dark:text-white/70">{children}</p></section>;
}
