import Image from "next/image";
import type { GalleryContent } from "@/lib/personality/readingContent";
import styles from "./gallery.module.css";
import { GalleryInteractions } from "./GalleryInteractions";
export function MotivationGallery({
  data,
  locale,
  alternate,
}: {
  data: GalleryContent;
  locale: string;
  alternate?: string;
}) {
  const home = "/" + locale,
    copy = data.copy;
  return (
    <main
      data-testid="enneagram-public-content-page"
      data-personality-traditional-href={alternate}
      className={styles.interactive + " ocean gallery"}
    >
      <nav className="fmcrumb wrap" aria-label={copy.trail_0}>
        <ol>
          <li>
            <a href={home}>{copy.trail_1}</a>
          </li>
          <li>
            <span>{copy.trail_2}</span>
            <a href={home + "/topics"}>{copy.trail_3}</a>
          </li>
          <li>
            <span>{copy.trail_4}</span>
            <a href={home + "/personality/enneagram"}>{copy.trail_5}</a>
          </li>
        </ol>
      </nav>
      <div className="wrap intro">
        <div>
          <h1>
            {copy.intro_0}
            <span>{copy.intro_1}</span>
          </h1>
          <p>{copy.intro_2}</p>
          <a className="btn" href="#types">
            {copy.intro_3}
          </a>
          {"　"}
          <a className="more" href="#compare">
            {copy.intro_4}
          </a>
        </div>
        <Image
          unoptimized
          loading="eager"
          width={1000}
          height={667}
          src="/images/enneagram-report-reflection.webp"
          alt={copy.intro_5}
        />
      </div>
      <section id="types" className="wrap chapter">
        <div className="heading">
          <h2>{copy.types_0}</h2>
          <label className="lookup" hidden>
            <span aria-hidden="true">{copy.types_1}</span>
            <input
              type="search"
              aria-label={copy.types_2}
              placeholder={copy.types_3}
            />
          </label>
        </div>
        {"\n"}
        <p>{copy.types_4}</p>
        {"\n"}
        <div className="family">
          <div className="groupTitle">
            <h3>
              <a href={home + "/personality/enneagram/centers/gut"}>
                {copy.types_5}
              </a>
            </h3>
            <span>{copy.types_6}</span>
          </div>
          <div className="tiles">
            <article className="tile t8" id="type8">
              <a className="face" href={home + "/personality/enneagram/type-8"}>
                <div>
                  <small>{copy.types_7}</small>
                  <h3>{copy.types_8}</h3>
                </div>
                <span className="portrait p8" aria-hidden="true" />
              </a>
              <p>{copy.types_9}</p>
              <div className="choices">
                <a href={home + "/personality/enneagram/wings/8w7"}>
                  {copy.types_10}
                </a>
                <a href={home + "/personality/enneagram/wings/8w9"}>
                  {copy.types_11}
                </a>
                <button data-pick="8" aria-label={copy.types_12}>
                  {copy.types_13}
                </button>
              </div>
            </article>
            <article className="tile t9" id="type9">
              <a className="face" href={home + "/personality/enneagram/type-9"}>
                <div>
                  <small>{copy.types_14}</small>
                  <h3>{copy.types_15}</h3>
                </div>
                <span className="portrait p9" aria-hidden="true" />
              </a>
              <p>{copy.types_16}</p>
              <div className="choices">
                <a href={home + "/personality/enneagram/wings/9w8"}>
                  {copy.types_17}
                </a>
                <a href={home + "/personality/enneagram/wings/9w1"}>
                  {copy.types_18}
                </a>
                <button data-pick="9" aria-label={copy.types_19}>
                  {copy.types_20}
                </button>
              </div>
            </article>
            <article className="tile t1" id="type1">
              <a className="face" href={home + "/personality/enneagram/type-1"}>
                <div>
                  <small>{copy.types_21}</small>
                  <h3>{copy.types_22}</h3>
                </div>
                <span className="portrait p1" aria-hidden="true" />
              </a>
              <p>{copy.types_23}</p>
              <div className="choices">
                <a href={home + "/personality/enneagram/wings/1w9"}>
                  {copy.types_24}
                </a>
                <a href={home + "/personality/enneagram/wings/1w2"}>
                  {copy.types_25}
                </a>
                <button data-pick="1" aria-label={copy.types_26}>
                  {copy.types_27}
                </button>
              </div>
            </article>
          </div>
        </div>
        <div className="family">
          <div className="groupTitle">
            <h3>
              <a href={home + "/personality/enneagram/centers/heart"}>
                {copy.types_28}
              </a>
            </h3>
            <span>{copy.types_29}</span>
          </div>
          <div className="tiles">
            <article className="tile t2" id="type2">
              <a className="face" href={home + "/personality/enneagram/type-2"}>
                <div>
                  <small>{copy.types_30}</small>
                  <h3>{copy.types_31}</h3>
                </div>
                <span className="portrait p2" aria-hidden="true" />
              </a>
              <p>{copy.types_32}</p>
              <div className="choices">
                <a href={home + "/personality/enneagram/wings/2w1"}>
                  {copy.types_33}
                </a>
                <a href={home + "/personality/enneagram/wings/2w3"}>
                  {copy.types_34}
                </a>
                <button data-pick="2" aria-label={copy.types_35}>
                  {copy.types_36}
                </button>
              </div>
            </article>
            <article className="tile t3" id="type3">
              <a className="face" href={home + "/personality/enneagram/type-3"}>
                <div>
                  <small>{copy.types_37}</small>
                  <h3>{copy.types_38}</h3>
                </div>
                <span className="portrait p3" aria-hidden="true" />
              </a>
              <p>{copy.types_39}</p>
              <div className="choices">
                <a href={home + "/personality/enneagram/wings/3w2"}>
                  {copy.types_40}
                </a>
                <a href={home + "/personality/enneagram/wings/3w4"}>
                  {copy.types_41}
                </a>
                <button data-pick="3" aria-label={copy.types_42}>
                  {copy.types_43}
                </button>
              </div>
            </article>
            <article className="tile t4" id="type4">
              <a className="face" href={home + "/personality/enneagram/type-4"}>
                <div>
                  <small>{copy.types_44}</small>
                  <h3>{copy.types_45}</h3>
                </div>
                <span className="portrait p4" aria-hidden="true" />
              </a>
              <p>{copy.types_46}</p>
              <div className="choices">
                <a href={home + "/personality/enneagram/wings/4w3"}>
                  {copy.types_47}
                </a>
                <a href={home + "/personality/enneagram/wings/4w5"}>
                  {copy.types_48}
                </a>
                <button data-pick="4" aria-label={copy.types_49}>
                  {copy.types_50}
                </button>
              </div>
            </article>
          </div>
        </div>
        <div className="family">
          <div className="groupTitle">
            <h3>
              <a href={home + "/personality/enneagram/centers/head"}>
                {copy.types_51}
              </a>
            </h3>
            <span>{copy.types_52}</span>
          </div>
          <div className="tiles">
            <article className="tile t5" id="type5">
              <a className="face" href={home + "/personality/enneagram/type-5"}>
                <div>
                  <small>{copy.types_53}</small>
                  <h3>{copy.types_54}</h3>
                </div>
                <span className="portrait p5" aria-hidden="true" />
              </a>
              <p>{copy.types_55}</p>
              <div className="choices">
                <a href={home + "/personality/enneagram/wings/5w4"}>
                  {copy.types_56}
                </a>
                <a href={home + "/personality/enneagram/wings/5w6"}>
                  {copy.types_57}
                </a>
                <button data-pick="5" aria-label={copy.types_58}>
                  {copy.types_59}
                </button>
              </div>
            </article>
            <article className="tile t6" id="type6">
              <a className="face" href={home + "/personality/enneagram/type-6"}>
                <div>
                  <small>{copy.types_60}</small>
                  <h3>{copy.types_61}</h3>
                </div>
                <span className="portrait p6" aria-hidden="true" />
              </a>
              <p>{copy.types_62}</p>
              <div className="choices">
                <a href={home + "/personality/enneagram/wings/6w5"}>
                  {copy.types_63}
                </a>
                <a href={home + "/personality/enneagram/wings/6w7"}>
                  {copy.types_64}
                </a>
                <button data-pick="6" aria-label={copy.types_65}>
                  {copy.types_66}
                </button>
              </div>
            </article>
            <article className="tile t7" id="type7">
              <a className="face" href={home + "/personality/enneagram/type-7"}>
                <div>
                  <small>{copy.types_67}</small>
                  <h3>{copy.types_68}</h3>
                </div>
                <span className="portrait p7" aria-hidden="true" />
              </a>
              <p>{copy.types_69}</p>
              <div className="choices">
                <a href={home + "/personality/enneagram/wings/7w6"}>
                  {copy.types_70}
                </a>
                <a href={home + "/personality/enneagram/wings/7w8"}>
                  {copy.types_71}
                </a>
                <button data-pick="7" aria-label={copy.types_72}>
                  {copy.types_73}
                </button>
              </div>
            </article>
          </div>
        </div>
        <p id="empty" hidden>
          {copy.types_74}
        </p>
      </section>
      <section id="compare" className="mist chapter">
        <div className="wrap">
          <h2>{copy.compare_0}</h2>
          <p id="premise">{copy.compare_1}</p>
          {"\n"}
          <div className="duo">
            <article className="pair t4">
              <button
                aria-haspopup="listbox"
                aria-expanded="false"
                data-side="0"
              >
                <span className="portrait p4" aria-hidden="true" />
                <span>{copy.compare_2}</span>
              </button>
            </article>
            <article className="pair t5">
              <button
                aria-haspopup="listbox"
                aria-expanded="false"
                data-side="1"
              >
                <span className="portrait p5" aria-hidden="true" />
                <span>{copy.compare_3}</span>
              </button>
            </article>
          </div>
          <div id="rows" aria-live="polite">
            <div className="duorow">
              <b>{copy.compare_4}</b>
              <p>{copy.compare_5}</p>
              <p>{copy.compare_6}</p>
            </div>
            <div className="duorow">
              <b>{copy.compare_7}</b>
              <p>{copy.compare_8}</p>
              <p>{copy.compare_9}</p>
            </div>
            <div className="duorow">
              <b>{copy.compare_10}</b>
              <p>{copy.compare_11}</p>
              <p>{copy.compare_12}</p>
            </div>
            <div className="duorow">
              <b>{copy.compare_13}</b>
              <p>{copy.compare_14}</p>
              <p>{copy.compare_15}</p>
            </div>
            <div className="duorow">
              <b>{copy.compare_16}</b>
              <p>{copy.compare_17}</p>
              <p>{copy.compare_18}</p>
            </div>
            <div className="duorow">
              <b>{copy.compare_19}</b>
              <p>{copy.compare_20}</p>
              <p>{copy.compare_21}</p>
            </div>
          </div>
          {"\n"}
          <div className="duolinks">
            <a href={home + "/personality/enneagram/type-4"}>
              {copy.compare_22}
            </a>
            <a href={home + "/personality/enneagram/type-5"}>
              {copy.compare_23}
            </a>
          </div>
        </div>
      </section>
      <section id="growth" className="wrap chapter">
        <h2>{copy.growth_0}</h2>
        <p>{copy.growth_1}</p>
        {"\n"}
        <div className="explore">
          <div className="chart">
            <div className="dial" role="group" aria-label={copy.growth_2}>
              <div className="lines">
                <svg viewBox="0 0 300 300" aria-hidden="true">
                  <circle
                    cx="150"
                    cy="150"
                    r="122"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="228.42,56.5426 191.726,264.642 270.147,128.815 71.5799,56.5426 108.274,264.642 29.8535,128.815 228.42,56.5426"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="150,28 44.3449,211 255.655,211 150,28"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="228.42,56.5426 191.726,264.642"
                    fill="none"
                    stroke="#aa5d23"
                    strokeWidth="3"
                  />
                  <polyline
                    points="228.42,56.5426 29.8535,128.815"
                    fill="none"
                    stroke="#19795f"
                    strokeWidth="3"
                  />
                </svg>
              </div>
              <div className="lines">
                <svg viewBox="0 0 300 300" aria-hidden="true">
                  <circle
                    cx="150"
                    cy="150"
                    r="122"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="228.42,56.5426 191.726,264.642 270.147,128.815 71.5799,56.5426 108.274,264.642 29.8535,128.815 228.42,56.5426"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="150,28 44.3449,211 255.655,211 150,28"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="270.147,128.815 71.5799,56.5426"
                    fill="none"
                    stroke="#aa5d23"
                    strokeWidth="3"
                  />
                  <polyline
                    points="270.147,128.815 191.726,264.642"
                    fill="none"
                    stroke="#19795f"
                    strokeWidth="3"
                  />
                </svg>
              </div>
              <div className="lines">
                <svg viewBox="0 0 300 300" aria-hidden="true">
                  <circle
                    cx="150"
                    cy="150"
                    r="122"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="228.42,56.5426 191.726,264.642 270.147,128.815 71.5799,56.5426 108.274,264.642 29.8535,128.815 228.42,56.5426"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="150,28 44.3449,211 255.655,211 150,28"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="255.655,211 150,28"
                    fill="none"
                    stroke="#aa5d23"
                    strokeWidth="3"
                  />
                  <polyline
                    points="255.655,211 44.3449,211"
                    fill="none"
                    stroke="#19795f"
                    strokeWidth="3"
                  />
                </svg>
              </div>
              <div className="lines">
                <svg viewBox="0 0 300 300" aria-hidden="true">
                  <circle
                    cx="150"
                    cy="150"
                    r="122"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="228.42,56.5426 191.726,264.642 270.147,128.815 71.5799,56.5426 108.274,264.642 29.8535,128.815 228.42,56.5426"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="150,28 44.3449,211 255.655,211 150,28"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="191.726,264.642 270.147,128.815"
                    fill="none"
                    stroke="#aa5d23"
                    strokeWidth="3"
                  />
                  <polyline
                    points="191.726,264.642 228.42,56.5426"
                    fill="none"
                    stroke="#19795f"
                    strokeWidth="3"
                  />
                </svg>
              </div>
              <div className="lines">
                <svg viewBox="0 0 300 300" aria-hidden="true">
                  <circle
                    cx="150"
                    cy="150"
                    r="122"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="228.42,56.5426 191.726,264.642 270.147,128.815 71.5799,56.5426 108.274,264.642 29.8535,128.815 228.42,56.5426"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="150,28 44.3449,211 255.655,211 150,28"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="108.274,264.642 29.8535,128.815"
                    fill="none"
                    stroke="#aa5d23"
                    strokeWidth="3"
                  />
                  <polyline
                    points="108.274,264.642 71.5799,56.5426"
                    fill="none"
                    stroke="#19795f"
                    strokeWidth="3"
                  />
                </svg>
              </div>
              <div className="lines">
                <svg viewBox="0 0 300 300" aria-hidden="true">
                  <circle
                    cx="150"
                    cy="150"
                    r="122"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="228.42,56.5426 191.726,264.642 270.147,128.815 71.5799,56.5426 108.274,264.642 29.8535,128.815 228.42,56.5426"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="150,28 44.3449,211 255.655,211 150,28"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="44.3449,211 255.655,211"
                    fill="none"
                    stroke="#aa5d23"
                    strokeWidth="3"
                  />
                  <polyline
                    points="44.3449,211 150,28"
                    fill="none"
                    stroke="#19795f"
                    strokeWidth="3"
                  />
                </svg>
              </div>
              <div className="lines">
                <svg viewBox="0 0 300 300" aria-hidden="true">
                  <circle
                    cx="150"
                    cy="150"
                    r="122"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="228.42,56.5426 191.726,264.642 270.147,128.815 71.5799,56.5426 108.274,264.642 29.8535,128.815 228.42,56.5426"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="150,28 44.3449,211 255.655,211 150,28"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="29.8535,128.815 228.42,56.5426"
                    fill="none"
                    stroke="#aa5d23"
                    strokeWidth="3"
                  />
                  <polyline
                    points="29.8535,128.815 108.274,264.642"
                    fill="none"
                    stroke="#19795f"
                    strokeWidth="3"
                  />
                </svg>
              </div>
              <div className="lines">
                <svg viewBox="0 0 300 300" aria-hidden="true">
                  <circle
                    cx="150"
                    cy="150"
                    r="122"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="228.42,56.5426 191.726,264.642 270.147,128.815 71.5799,56.5426 108.274,264.642 29.8535,128.815 228.42,56.5426"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="150,28 44.3449,211 255.655,211 150,28"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="71.5799,56.5426 108.274,264.642"
                    fill="none"
                    stroke="#aa5d23"
                    strokeWidth="3"
                  />
                  <polyline
                    points="71.5799,56.5426 270.147,128.815"
                    fill="none"
                    stroke="#19795f"
                    strokeWidth="3"
                  />
                </svg>
              </div>
              <div className="lines">
                <svg viewBox="0 0 300 300" aria-hidden="true">
                  <circle
                    cx="150"
                    cy="150"
                    r="122"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="228.42,56.5426 191.726,264.642 270.147,128.815 71.5799,56.5426 108.274,264.642 29.8535,128.815 228.42,56.5426"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="150,28 44.3449,211 255.655,211 150,28"
                    fill="none"
                    stroke="#c0cada"
                    strokeWidth="1.6"
                  />
                  <polyline
                    points="150,28 44.3449,211"
                    fill="none"
                    stroke="#aa5d23"
                    strokeWidth="3"
                  />
                  <polyline
                    points="150,28 255.655,211"
                    fill="none"
                    stroke="#19795f"
                    strokeWidth="3"
                  />
                </svg>
              </div>
              <button type="button" data-n="1" aria-label={copy.growth_3}>
                {copy.growth_4}
              </button>
              <button type="button" data-n="2" aria-label={copy.growth_5}>
                {copy.growth_6}
              </button>
              <button type="button" data-n="3" aria-label={copy.growth_7}>
                {copy.growth_8}
              </button>
              <button type="button" data-n="4" aria-label={copy.growth_9}>
                {copy.growth_10}
              </button>
              <button type="button" data-n="5" aria-label={copy.growth_11}>
                {copy.growth_12}
              </button>
              <button type="button" data-n="6" aria-label={copy.growth_13}>
                {copy.growth_14}
              </button>
              <button type="button" data-n="7" aria-label={copy.growth_15}>
                {copy.growth_16}
              </button>
              <button type="button" data-n="8" aria-label={copy.growth_17}>
                {copy.growth_18}
              </button>
              <button type="button" data-n="9" aria-label={copy.growth_19}>
                {copy.growth_20}
              </button>
            </div>
            <small>
              {copy.growth_21}
              <a href="https://www.enneagraminstitute.com/how-the-enneagram-system-works/">
                {copy.growth_22}
              </a>
              {copy.growth_23}
            </small>
          </div>
          <div aria-live="polite">
            <article id="move1" className="profileView">
              <h3>{copy.growth_24}</h3>
              <div className="notes">
                <div>
                  <b>{copy.growth_25}</b>
                  {copy.growth_26}
                </div>
                <div>
                  <b>{copy.growth_27}</b>
                  {copy.growth_28}
                </div>
              </div>
              <details>
                <summary>{copy.growth_29}</summary>
                <div>
                  <b>{copy.growth_30}</b>
                  {copy.growth_31}
                </div>
                <div>
                  <b>{copy.growth_32}</b>
                  {copy.growth_33}
                </div>
              </details>
              <h4>{copy.growth_34}</h4>
              <div className="subs">
                <a
                  href={
                    home +
                    "/personality/enneagram/type-1/instincts/self-preservation"
                  }
                >
                  <b>{copy.growth_35}</b>
                  <span>{copy.growth_36}</span>
                </a>
                <a
                  href={home + "/personality/enneagram/type-1/instincts/social"}
                >
                  <b>{copy.growth_37}</b>
                  <span>{copy.growth_38}</span>
                </a>
                <a
                  href={
                    home + "/personality/enneagram/type-1/instincts/one-to-one"
                  }
                >
                  <b>{copy.growth_39}</b>
                  <span>{copy.growth_40}</span>
                </a>
              </div>
            </article>
            <article id="move2" className="profileView">
              <h3>{copy.growth_41}</h3>
              <div className="notes">
                <div>
                  <b>{copy.growth_42}</b>
                  {copy.growth_43}
                </div>
                <div>
                  <b>{copy.growth_44}</b>
                  {copy.growth_45}
                </div>
              </div>
              <details>
                <summary>{copy.growth_46}</summary>
                <div>
                  <b>{copy.growth_47}</b>
                  {copy.growth_48}
                </div>
                <div>
                  <b>{copy.growth_49}</b>
                  {copy.growth_50}
                </div>
              </details>
              <h4>{copy.growth_51}</h4>
              <div className="subs">
                <a
                  href={
                    home +
                    "/personality/enneagram/type-2/instincts/self-preservation"
                  }
                >
                  <b>{copy.growth_52}</b>
                  <span>{copy.growth_53}</span>
                </a>
                <a
                  href={home + "/personality/enneagram/type-2/instincts/social"}
                >
                  <b>{copy.growth_54}</b>
                  <span>{copy.growth_55}</span>
                </a>
                <a
                  href={
                    home + "/personality/enneagram/type-2/instincts/one-to-one"
                  }
                >
                  <b>{copy.growth_56}</b>
                  <span>{copy.growth_57}</span>
                </a>
              </div>
            </article>
            <article id="move3" className="profileView">
              <h3>{copy.growth_58}</h3>
              <div className="notes">
                <div>
                  <b>{copy.growth_59}</b>
                  {copy.growth_60}
                </div>
                <div>
                  <b>{copy.growth_61}</b>
                  {copy.growth_62}
                </div>
              </div>
              <details>
                <summary>{copy.growth_63}</summary>
                <div>
                  <b>{copy.growth_64}</b>
                  {copy.growth_65}
                </div>
                <div>
                  <b>{copy.growth_66}</b>
                  {copy.growth_67}
                </div>
              </details>
              <h4>{copy.growth_68}</h4>
              <div className="subs">
                <a
                  href={
                    home +
                    "/personality/enneagram/type-3/instincts/self-preservation"
                  }
                >
                  <b>{copy.growth_69}</b>
                  <span>{copy.growth_70}</span>
                </a>
                <a
                  href={home + "/personality/enneagram/type-3/instincts/social"}
                >
                  <b>{copy.growth_71}</b>
                  <span>{copy.growth_72}</span>
                </a>
                <a
                  href={
                    home + "/personality/enneagram/type-3/instincts/one-to-one"
                  }
                >
                  <b>{copy.growth_73}</b>
                  <span>{copy.growth_74}</span>
                </a>
              </div>
            </article>
            <article id="move4" className="profileView">
              <h3>{copy.growth_75}</h3>
              <div className="notes">
                <div>
                  <b>{copy.growth_76}</b>
                  {copy.growth_77}
                </div>
                <div>
                  <b>{copy.growth_78}</b>
                  {copy.growth_79}
                </div>
              </div>
              <details>
                <summary>{copy.growth_80}</summary>
                <div>
                  <b>{copy.growth_81}</b>
                  {copy.growth_82}
                </div>
                <div>
                  <b>{copy.growth_83}</b>
                  {copy.growth_84}
                </div>
              </details>
              <h4>{copy.growth_85}</h4>
              <div className="subs">
                <a
                  href={
                    home +
                    "/personality/enneagram/type-4/instincts/self-preservation"
                  }
                >
                  <b>{copy.growth_86}</b>
                  <span>{copy.growth_87}</span>
                </a>
                <a
                  href={home + "/personality/enneagram/type-4/instincts/social"}
                >
                  <b>{copy.growth_88}</b>
                  <span>{copy.growth_89}</span>
                </a>
                <a
                  href={
                    home + "/personality/enneagram/type-4/instincts/one-to-one"
                  }
                >
                  <b>{copy.growth_90}</b>
                  <span>{copy.growth_91}</span>
                </a>
              </div>
            </article>
            <article id="move5" className="profileView">
              <h3>{copy.growth_92}</h3>
              <div className="notes">
                <div>
                  <b>{copy.growth_93}</b>
                  {copy.growth_94}
                </div>
                <div>
                  <b>{copy.growth_95}</b>
                  {copy.growth_96}
                </div>
              </div>
              <details>
                <summary>{copy.growth_97}</summary>
                <div>
                  <b>{copy.growth_98}</b>
                  {copy.growth_99}
                </div>
                <div>
                  <b>{copy.growth_100}</b>
                  {copy.growth_101}
                </div>
              </details>
              <h4>{copy.growth_102}</h4>
              <div className="subs">
                <a
                  href={
                    home +
                    "/personality/enneagram/type-5/instincts/self-preservation"
                  }
                >
                  <b>{copy.growth_103}</b>
                  <span>{copy.growth_104}</span>
                </a>
                <a
                  href={home + "/personality/enneagram/type-5/instincts/social"}
                >
                  <b>{copy.growth_105}</b>
                  <span>{copy.growth_106}</span>
                </a>
                <a
                  href={
                    home + "/personality/enneagram/type-5/instincts/one-to-one"
                  }
                >
                  <b>{copy.growth_107}</b>
                  <span>{copy.growth_108}</span>
                </a>
              </div>
            </article>
            <article id="move6" className="profileView">
              <h3>{copy.growth_109}</h3>
              <div className="notes">
                <div>
                  <b>{copy.growth_110}</b>
                  {copy.growth_111}
                </div>
                <div>
                  <b>{copy.growth_112}</b>
                  {copy.growth_113}
                </div>
              </div>
              <details>
                <summary>{copy.growth_114}</summary>
                <div>
                  <b>{copy.growth_115}</b>
                  {copy.growth_116}
                </div>
                <div>
                  <b>{copy.growth_117}</b>
                  {copy.growth_118}
                </div>
              </details>
              <h4>{copy.growth_119}</h4>
              <div className="subs">
                <a
                  href={
                    home +
                    "/personality/enneagram/type-6/instincts/self-preservation"
                  }
                >
                  <b>{copy.growth_120}</b>
                  <span>{copy.growth_121}</span>
                </a>
                <a
                  href={home + "/personality/enneagram/type-6/instincts/social"}
                >
                  <b>{copy.growth_122}</b>
                  <span>{copy.growth_123}</span>
                </a>
                <a
                  href={
                    home + "/personality/enneagram/type-6/instincts/one-to-one"
                  }
                >
                  <b>{copy.growth_124}</b>
                  <span>{copy.growth_125}</span>
                </a>
              </div>
            </article>
            <article id="move7" className="profileView">
              <h3>{copy.growth_126}</h3>
              <div className="notes">
                <div>
                  <b>{copy.growth_127}</b>
                  {copy.growth_128}
                </div>
                <div>
                  <b>{copy.growth_129}</b>
                  {copy.growth_130}
                </div>
              </div>
              <details>
                <summary>{copy.growth_131}</summary>
                <div>
                  <b>{copy.growth_132}</b>
                  {copy.growth_133}
                </div>
                <div>
                  <b>{copy.growth_134}</b>
                  {copy.growth_135}
                </div>
              </details>
              <h4>{copy.growth_136}</h4>
              <div className="subs">
                <a
                  href={
                    home +
                    "/personality/enneagram/type-7/instincts/self-preservation"
                  }
                >
                  <b>{copy.growth_137}</b>
                  <span>{copy.growth_138}</span>
                </a>
                <a
                  href={home + "/personality/enneagram/type-7/instincts/social"}
                >
                  <b>{copy.growth_139}</b>
                  <span>{copy.growth_140}</span>
                </a>
                <a
                  href={
                    home + "/personality/enneagram/type-7/instincts/one-to-one"
                  }
                >
                  <b>{copy.growth_141}</b>
                  <span>{copy.growth_142}</span>
                </a>
              </div>
            </article>
            <article id="move8" className="profileView">
              <h3>{copy.growth_143}</h3>
              <div className="notes">
                <div>
                  <b>{copy.growth_144}</b>
                  {copy.growth_145}
                </div>
                <div>
                  <b>{copy.growth_146}</b>
                  {copy.growth_147}
                </div>
              </div>
              <details>
                <summary>{copy.growth_148}</summary>
                <div>
                  <b>{copy.growth_149}</b>
                  {copy.growth_150}
                </div>
                <div>
                  <b>{copy.growth_151}</b>
                  {copy.growth_152}
                </div>
              </details>
              <h4>{copy.growth_153}</h4>
              <div className="subs">
                <a
                  href={
                    home +
                    "/personality/enneagram/type-8/instincts/self-preservation"
                  }
                >
                  <b>{copy.growth_154}</b>
                  <span>{copy.growth_155}</span>
                </a>
                <a
                  href={home + "/personality/enneagram/type-8/instincts/social"}
                >
                  <b>{copy.growth_156}</b>
                  <span>{copy.growth_157}</span>
                </a>
                <a
                  href={
                    home + "/personality/enneagram/type-8/instincts/one-to-one"
                  }
                >
                  <b>{copy.growth_158}</b>
                  <span>{copy.growth_159}</span>
                </a>
              </div>
            </article>
            <article id="move9" className="profileView">
              <h3>{copy.growth_160}</h3>
              <div className="notes">
                <div>
                  <b>{copy.growth_161}</b>
                  {copy.growth_162}
                </div>
                <div>
                  <b>{copy.growth_163}</b>
                  {copy.growth_164}
                </div>
              </div>
              <details>
                <summary>{copy.growth_165}</summary>
                <div>
                  <b>{copy.growth_166}</b>
                  {copy.growth_167}
                </div>
                <div>
                  <b>{copy.growth_168}</b>
                  {copy.growth_169}
                </div>
              </details>
              <h4>{copy.growth_170}</h4>
              <div className="subs">
                <a
                  href={
                    home +
                    "/personality/enneagram/type-9/instincts/self-preservation"
                  }
                >
                  <b>{copy.growth_171}</b>
                  <span>{copy.growth_172}</span>
                </a>
                <a
                  href={home + "/personality/enneagram/type-9/instincts/social"}
                >
                  <b>{copy.growth_173}</b>
                  <span>{copy.growth_174}</span>
                </a>
                <a
                  href={
                    home + "/personality/enneagram/type-9/instincts/one-to-one"
                  }
                >
                  <b>{copy.growth_175}</b>
                  <span>{copy.growth_176}</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section id="faq" className="wrap chapter">
        <h2>{copy.faq_0}</h2>
        <details open>
          <summary>{copy.faq_1}</summary>
          <p>{copy.faq_2}</p>
        </details>
        <details open>
          <summary>{copy.faq_3}</summary>
          <p>{copy.faq_4}</p>
        </details>
        <details open>
          <summary>{copy.faq_5}</summary>
          <p>{copy.faq_6}</p>
        </details>
        <details>
          <summary>{copy.faq_7}</summary>
          <p>{copy.faq_8}</p>
        </details>
        <details>
          <summary>{copy.faq_9}</summary>
          <p>{copy.faq_10}</p>
        </details>
        <details>
          <summary>{copy.faq_11}</summary>
          <p>{copy.faq_12}</p>
        </details>
        <details>
          <summary>{copy.faq_13}</summary>
          <p>{copy.faq_14}</p>
        </details>
        <details>
          <summary>{copy.faq_15}</summary>
          <p>{copy.faq_16}</p>
        </details>
      </section>
      <section className="wrap zhFinish">
        <h2>{copy.finish_0}</h2>
        <p>{copy.finish_1}</p>
        <a
          className="primary"
          href={home + "/tests/enneagram-personality-test-nine-types"}
        >
          {copy.finish_2}
        </a>
        <ul>
          <li>{copy.finish_3}</li>
          <li>{copy.finish_4}</li>
          <li>{copy.finish_5}</li>
        </ul>
      </section>
      <GalleryInteractions
        people={data.people}
        compareData={data.compareData}
        locale={locale}
      />
    </main>
  );
}
