import "@fontsource-variable/vazirmatn";
import "@fontsource-variable/manrope";
import "./globals.css";

import type { Metadata } from "next";
import fa from "@/content/fa";
import en from "@/content/en";
import { localePath, withBasePath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "404 | NOVIX",
};

export default function GlobalNotFound() {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <main className="not-found">
          <img src={withBasePath("/brand/novix-wordmark.png")} alt="NOVIX" width={655} height={97} className="not-found-logo" />
          <p className="not-found-code gold-text">404</p>
          <h1 className="not-found-title">{fa.notFound.title}</h1>
          <p className="not-found-text">{fa.notFound.text}</p>
          <div lang="en" dir="ltr" className="not-found-alt">
            <p className="not-found-title">{en.notFound.title}</p>
            <p className="not-found-text">{en.notFound.text}</p>
          </div>
          <div className="not-found-actions">
            <a href={localePath("fa")} className="btn btn-gold">
              {fa.notFound.button}
            </a>
            <a href={localePath("en")} className="btn btn-outline" lang="en">
              {en.notFound.button}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
