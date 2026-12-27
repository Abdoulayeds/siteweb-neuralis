"use client";

import Link from "next/link";
import { ArrowRight, Mail, MessageCircleQuestion, SendHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import type { AssistantReply } from "@/lib/assistant";
import { businessInfo } from "@/lib/business-info";
import { SocialIcon } from "./social-icon";
import styles from "./site-assistant.module.css";

/** Sans réponse : elle est en cours d’écriture. */
type Exchange = { question: string; reply?: AssistantReply };

/** Courte attente avant chaque réponse, pour garder le rythme d’une discussion. */
const REPLY_DELAY = 1000;

const UNAVAILABLE: AssistantReply = { answer: "Je ne parviens pas à charger mes réponses. Écrivez-nous sur WhatsApp ou par e-mail : notre équipe vous répondra.", suggestions: [], found: false };

/** L’annuaire n’est chargé qu’à l’ouverture : il ne ralentit pas l’affichage des pages. */
const loadAnswers = () => import("@/lib/assistant");

/** Assistant à réponses préparées. Rien n’est envoyé ni enregistré : tout reste dans le navigateur. */
export function SiteAssistant() {
  const [open, setOpen] = useState(false);
  const [starters, setStarters] = useState<string[]>([]);
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [text, setText] = useState("");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef(false);
  const last = exchanges.at(-1);
  const waiting = Boolean(last && !last.reply);
  const toTeam = Boolean(last?.reply && (!last.reply.found || last.reply.confirm));

  useEffect(() => {
    if (open) inputRef.current?.focus({ preventScroll: true });
    // Le bouton n’accepte le focus qu’une fois réaffiché.
    else if (restoreFocus.current) buttonRef.current?.focus({ preventScroll: true });
    restoreFocus.current = false;
  }, [open]);

  // La dernière question reste en haut de la fenêtre, sa réponse juste dessous.
  useEffect(() => {
    const log = logRef.current;
    const last = [...(log?.querySelectorAll<HTMLElement>("[data-question]") ?? [])].at(-1);
    if (log && last) log.scrollTop = last.offsetTop - 12;
  }, [exchanges, open]);

  function show() {
    setOpen(true);
    loadAnswers().then((module) => setStarters(module.starterQuestions)).catch(() => setStarters([]));
  }

  function close() {
    restoreFocus.current = true;
    setOpen(false);
  }

  async function ask(question: string) {
    if (waiting) return;
    // Le bouton choisi disparaît : la conversation garde le focus, donc la touche Échap.
    if (document.activeElement !== inputRef.current) logRef.current?.focus({ preventScroll: true });
    setExchanges((current) => [...current, { question }]);
    const [reply] = await Promise.all([
      loadAnswers().then((module) => module.answerQuestion(question, last?.reply?.subject)).catch(() => UNAVAILABLE),
      new Promise((resolve) => setTimeout(resolve, REPLY_DELAY)),
    ]);
    setExchanges((current) => [...current.slice(0, -1), { question, reply }]);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const question = text.trim();
    if (!question || waiting) return;
    setText("");
    void ask(question);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") close();
  }

  /** Sur téléphone, la fenêtre couvre la page : elle se ferme pour montrer la page choisie. */
  function followLink() {
    if (window.matchMedia("(max-width: 699px)").matches) setOpen(false);
  }

  const suggestions = last ? last.reply?.suggestions ?? [] : starters;
  const message = last?.reply && toTeam ? `Bonjour NEURALIS, j’ai une question : ${last.question}` : "Bonjour NEURALIS, j’ai une question.";

  return <>
    <button ref={buttonRef} type="button" className={styles.launcher} onClick={show} aria-expanded={open} aria-controls="assistant" hidden={open}>
      <MessageCircleQuestion aria-hidden /><span>Poser une question</span>
    </button>
    <section id="assistant" className={styles.panel} role="dialog" aria-label="Assistant NEURALIS" hidden={!open} data-assistant onKeyDown={onKeyDown}>
      <header className={styles.head}>
        <MessageCircleQuestion aria-hidden />
        <div><strong>Assistant NEURALIS</strong><small>Réponses préparées par notre équipe</small></div>
        <button type="button" onClick={close} aria-label="Fermer l’assistant"><X aria-hidden /></button>
      </header>
      <div ref={logRef} className={styles.log} role="log" aria-live="polite" tabIndex={0} aria-label="Conversation">
        <p className={styles.answer}>Bonjour ! Posez votre question sur nos services, ou choisissez-en une.</p>
        {exchanges.map(({ question, reply }, index) => (
          <div key={index} className={styles.exchange} data-question>
            <p className={styles.question}>{question}</p>
            {reply ? <div className={styles.answer}>
              <p>{reply.answer}</p>
              {reply.link ? <Link href={reply.link.href} onClick={followLink}>{reply.link.label}<ArrowRight aria-hidden /></Link> : null}
            </div> : <p className={`${styles.answer} ${styles.typing}`} data-typing><span className="sr-only">Réponse en cours</span><i /><i /><i /></p>}
          </div>
        ))}
        {suggestions.length ? <ul className={styles.suggestions} aria-label="Questions proposées">{suggestions.map((question) => <li key={question}><button type="button" onClick={() => void ask(question)}>{question}</button></li>)}</ul> : null}
        {last?.reply ? <div className={styles.contacts} data-urgent={toTeam}>
          <a href={`${businessInfo.whatsappUrl}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"><SocialIcon name="WhatsApp" />WhatsApp</a>
          <a href={`mailto:${businessInfo.email}?subject=${encodeURIComponent("Question depuis le site")}&body=${encodeURIComponent(message)}`}><Mail aria-hidden />E-mail</a>
        </div> : null}
      </div>
      <form className={styles.form} onSubmit={submit}>
        <input ref={inputRef} value={text} onChange={(event) => setText(event.target.value)} aria-label="Votre question" placeholder="Votre question" maxLength={200} autoComplete="off" enterKeyHint="send" />
        <button type="submit" aria-label="Envoyer la question"><SendHorizontal aria-hidden /></button>
      </form>
    </section>
  </>;
}
