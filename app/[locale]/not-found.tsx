import { locale } from "next/root-params";
import { getDictionary, isLocale } from "@/content";
import { localePath, withBasePath } from "@/lib/paths";

export default async function LocaleNotFound() {
  const current = await locale();
  const dict = getDictionary(isLocale(current) ? current : "fa");

  return (
    <main className="not-found">
      <img src={withBasePath("/brand/novix-wordmark.png")} alt="NOVIX" width={655} height={97} className="not-found-logo" />
      <p className="not-found-code gold-text">404</p>
      <h1 className="not-found-title">{dict.notFound.title}</h1>
      <p className="not-found-text">{dict.notFound.text}</p>
      <a href={localePath(dict.locale)} className="btn btn-gold">
        {dict.notFound.button}
      </a>
    </main>
  );
}
