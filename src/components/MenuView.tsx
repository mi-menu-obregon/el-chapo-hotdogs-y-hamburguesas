import React, { useState } from 'react';
import {
  BONELESS_ITEMS,
  BOTANAS_ITEMS,
  COMPARTIR_ITEMS,
  HAMBURGUESAS_EXTRAS,
  HAMBURGUESAS_ITEMS,
  HOT_DOGS,
  IMAGES,
  MenuCategory,
  PAPAS_ITEMS,
  TORITOS_ITEM,
} from '../data/menuData';
import { SafeImage } from './SafeImage';

type FilterType = 'all' | MenuCategory;

const CATEGORY_TABS: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'Todo el Menú' },
  { id: 'hotdogs', label: 'Hot Dogs' },
  { id: 'boneless', label: 'Boneless' },
  { id: 'hamburguesas', label: 'Hamburguesas' },
  { id: 'compartir', label: "Pa' Compartir" },
  { id: 'botanas', label: 'Botanas & Papas' },
];

export const MenuView: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('all');

  const showHotdogs = filter === 'all' || filter === 'hotdogs';
  const showBotanas = filter === 'all' || filter === 'botanas';
  const showBoneless = filter === 'all' || filter === 'boneless';
  const showHamburguesas = filter === 'all' || filter === 'hamburguesas';
  const showCompartir = filter === 'all' || filter === 'compartir';

  const showBoard1 = showHotdogs || showBotanas || showBoneless;
  const showLeftCol1 = showHotdogs || showBotanas;
  const showRightCol1 = showBoneless || showBotanas;
  const showBoard2 = showHamburguesas || showCompartir;

  return (
    <>
      {/* STICKY CATEGORY NAVIGATION */}
      <nav
        aria-label="Categorías del menú"
        className="sticky top-0 z-30 bg-surface-container border-b border-outline-dark"
      >
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-sm">
          <div
            role="tablist"
            aria-label="Filtrar menú"
            className="flex items-center gap-gutter-xs overflow-x-auto pb-gutter-xs md:pb-0"
          >
            {CATEGORY_TABS.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(tab.id)}
                  className={`shrink-0 whitespace-nowrap px-gutter-md py-gutter-xs rounded-full font-label text-label-lg transition-colors duration-state-change cursor-pointer ${
                    isSelected
                      ? 'bg-secondary text-on-secondary'
                      : 'text-on-surface-container hover:bg-primary-deep'
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* MAIN MENU BOARD */}
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg md:py-gutter-xl flex flex-col gap-section">
        {/* BOARD 1: HOT DOGS + BONELESS + LOGO + BOTANAS + PAPAS + TORITOS */}
        {showBoard1 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* LEFT COLUMN: HOT DOGS + BOTANAS + TORITOS */}
            {showLeftCol1 && (
              <div
                className={`${
                  showRightCol1 ? 'lg:col-span-7' : 'lg:col-span-12'
                } flex flex-col gap-gutter-xl`}
              >
                {/* HOT DOGS */}
                {showHotdogs && (
                  <section
                    id="hot-dogs"
                    className="bg-surface-container rounded-xl p-gutter-md md:p-gutter-lg border border-outline-dark"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm pb-gutter-sm border-b border-outline">
                      <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface-container uppercase tracking-wide">
                        HOT DOGS
                      </h1>
                      <div className="grid grid-cols-3 gap-gutter-xs text-center w-full sm:w-[230px] shrink-0">
                        <span className="font-label text-label-sm text-secondary leading-tight">
                          Sin papas
                        </span>
                        <span className="font-label text-label-sm text-secondary leading-tight">
                          Con papas a la francesa
                        </span>
                        <span className="font-label text-label-sm text-secondary leading-tight">
                          Con papas sazonadas
                        </span>
                      </div>
                    </div>

                    <ul className="divide-y divide-outline/60 mt-gutter-xs">
                      {HOT_DOGS.map((item) => (
                        <li
                          key={item.id}
                          className="py-gutter-xs flex items-center justify-between gap-gutter-sm"
                        >
                          <div className="flex flex-col">
                            <span className="font-title text-title-md text-on-surface-container">
                              {item.title}
                            </span>
                            {item.id === 'chapo-especial' && item.description && (
                              <span className="font-body text-body-sm text-secondary">
                                {item.description}
                              </span>
                            )}
                          </div>

                          <div className="grid grid-cols-3 gap-gutter-xs w-[195px] sm:w-[230px] shrink-0">
                            {item.options.map((opt) => (
                              <span
                                key={opt.label}
                                className="inline-flex items-center justify-center py-0.5 rounded-full bg-surface-pill text-on-surface-pill font-label text-label-lg tabular-nums"
                              >
                                {opt.price}
                              </span>
                            ))}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* BOTANAS & TORITOS */}
                {showBotanas && (
                  <section id="botanas" className="flex flex-col gap-gutter-lg">
                    <div className="bg-surface-container rounded-xl p-gutter-md md:p-gutter-lg border border-outline-dark">
                      <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-container uppercase pb-gutter-sm border-b border-outline">
                        BOTANAS
                      </h2>
                      <ul className="divide-y divide-outline/60 mt-gutter-xs">
                        {BOTANAS_ITEMS.map((item) => (
                          <li
                            key={item.id}
                            className="py-gutter-sm flex items-center justify-between gap-gutter-md"
                          >
                            <div className="flex flex-col">
                              <span className="font-title text-title-md text-on-surface-container">
                                {item.title}
                              </span>
                              {item.id === 'bot-papas-cargadas' && item.description && (
                                <span className="font-body text-body-sm text-secondary">
                                  {item.description}
                                </span>
                              )}
                            </div>

                            <span className="inline-flex items-center justify-center min-w-[64px] px-gutter-sm py-0.5 rounded-full bg-surface-pill text-on-surface-pill font-label text-label-lg tabular-nums shrink-0">
                              {item.options[0].price}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* TORITOS PROMO */}
                    <div className="bg-surface-container rounded-xl p-gutter-md md:p-gutter-lg border border-outline-dark flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
                      <div className="flex flex-col gap-gutter-xs">
                        <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-container uppercase">
                          TORITOS
                        </h2>
                        <p className="font-body text-body-md text-on-surface-container">
                          {TORITOS_ITEM.description}
                        </p>
                      </div>

                      <div className="starburst-promo bg-secondary text-on-secondary w-32 h-32 shrink-0 flex flex-col items-center justify-center text-center p-gutter-sm">
                        <span className="font-label text-label-sm text-accent-on-yellow uppercase leading-none">
                          PROMOCIÓN!!
                        </span>
                        <span className="font-headline text-headline-lg-mobile text-on-secondary tabular-nums leading-none mt-gutter-xs">
                          15.00
                        </span>
                      </div>
                    </div>
                  </section>
                )}
              </div>
            )}

            {/* RIGHT COLUMN: BONELESS + EL CHAPO LOGO + PAPAS */}
            {showRightCol1 && (
              <div
                className={`${
                  showLeftCol1 ? 'lg:col-span-5' : 'lg:col-span-12'
                } flex flex-col gap-gutter-xl`}
              >
                {/* BONELESS */}
                {showBoneless && (
                  <section
                    id="boneless"
                    className="bg-surface-container rounded-xl p-gutter-md md:p-gutter-lg border border-outline-dark"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm pb-gutter-sm border-b border-outline">
                      <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-container uppercase">
                        BONELESS
                      </h2>
                      <div className="grid grid-cols-3 gap-gutter-xs text-center w-full sm:w-[230px] shrink-0">
                        <span className="font-label text-label-sm text-secondary leading-tight">
                          Sin papas
                        </span>
                        <span className="font-label text-label-sm text-secondary leading-tight">
                          Con papas a la francesa
                        </span>
                        <span className="font-label text-label-sm text-secondary leading-tight">
                          Con papas sazonadas
                        </span>
                      </div>
                    </div>

                    <ul className="divide-y divide-outline/60 mt-gutter-xs">
                      {BONELESS_ITEMS.map((item) => (
                        <li
                          key={item.id}
                          className="py-gutter-xs flex items-center justify-between gap-gutter-sm"
                        >
                          <span className="font-title text-title-md text-on-surface-container">
                            {item.title}
                          </span>

                          <div className="grid grid-cols-3 gap-gutter-xs w-[180px] sm:w-[230px] shrink-0">
                            {item.options.map((opt) => (
                              <span
                                key={opt.label}
                                className="inline-flex items-center justify-center py-0.5 rounded-full bg-surface-pill text-on-surface-pill font-label text-label-lg tabular-nums"
                              >
                                {opt.price}
                              </span>
                            ))}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* EL CHAPO MASCOT LOGO */}
                {filter === 'all' && (
                  <div className="flex flex-col items-center justify-center py-gutter-sm">
                    <SafeImage
                      src={IMAGES.logo}
                      alt="El Chapo Desde 2005"
                      fallbackLabel="El Chapo · Desde 2005"
                      className="w-60 h-60 md:w-64 md:h-64 object-contain rounded-xl"
                    />
                  </div>
                )}

                {/* PAPAS */}
                {showBotanas && (
                  <section
                    id="papas"
                    className="bg-surface-container rounded-xl p-gutter-md md:p-gutter-lg border border-outline-dark"
                  >
                    <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-container uppercase pb-gutter-sm border-b border-outline">
                      PAPAS
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md mt-gutter-sm">
                      {PAPAS_ITEMS.map((item) => (
                        <div key={item.id} className="flex flex-col gap-gutter-xs">
                          <span className="font-title text-title-md text-on-surface-container">
                            {item.title}
                          </span>
                          <div className="flex items-center gap-gutter-sm flex-wrap">
                            {item.options.map((opt) => (
                              <React.Fragment key={opt.label}>
                                <span className="font-body text-body-sm text-secondary">
                                  {opt.label}
                                </span>
                                <span className="px-gutter-sm py-0.5 rounded-full bg-surface-pill text-on-surface-pill font-label text-label-lg tabular-nums">
                                  {opt.price}
                                </span>
                              </React.Fragment>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            )}
          </div>
        )}

        {/* BOARD 2: HAMBURGUESAS + PA' COMPARTIR */}
        {showBoard2 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* HAMBURGUESAS (LEFT COLUMN) */}
            {showHamburguesas && (
              <section
                id="hamburguesas"
                className={`${
                  showCompartir ? 'lg:col-span-7' : 'lg:col-span-12'
                } bg-surface-container rounded-xl p-gutter-md md:p-gutter-lg border border-outline-dark`}
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm pb-gutter-sm border-b border-outline">
                  <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-container uppercase tracking-wide">
                    HAMBURGUESAS
                  </h2>
                  <div className="grid grid-cols-3 gap-gutter-xs text-center w-full sm:w-[230px] shrink-0">
                    <span className="font-label text-label-sm text-secondary leading-tight">
                      Sin papas
                    </span>
                    <span className="font-label text-label-sm text-secondary leading-tight">
                      Con papas a la francesa
                    </span>
                    <span className="font-label text-label-sm text-secondary leading-tight">
                      Con papas sazonadas
                    </span>
                  </div>
                </div>

                <ul className="divide-y divide-outline/60 mt-gutter-xs">
                  {HAMBURGUESAS_ITEMS.map((item) => (
                    <li
                      key={item.id}
                      className="py-gutter-xs flex items-center justify-between gap-gutter-sm"
                    >
                      <div className="flex flex-col">
                        <span className="font-title text-title-md text-on-surface-container">
                          {item.title}
                        </span>
                        {item.description && (
                          <span className="font-body text-body-sm text-secondary">
                            {item.description}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-gutter-xs w-[195px] sm:w-[230px] shrink-0">
                        {item.options.map((opt) => (
                          <span
                            key={opt.label}
                            className="inline-flex items-center justify-center py-0.5 rounded-full bg-surface-pill text-on-surface-pill font-label text-label-lg tabular-nums"
                          >
                            {opt.price}
                          </span>
                        ))}
                      </div>
                    </li>
                  ))}

                  {HAMBURGUESAS_EXTRAS.map((extra) => (
                    <li
                      key={extra.id}
                      className="py-gutter-xs flex items-center justify-between gap-gutter-sm"
                    >
                      <span className="font-title text-title-md text-on-surface-container">
                        {extra.title}
                      </span>
                      <span className="inline-flex items-center justify-center min-w-[64px] px-gutter-sm py-0.5 rounded-full bg-surface-pill text-on-surface-pill font-label text-label-lg tabular-nums">
                        {extra.options[0].price}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* PA' COMPARTIR (RIGHT COLUMN) */}
            {showCompartir && (
              <section
                id="pa-compartir"
                className={`${
                  showHamburguesas ? 'lg:col-span-5' : 'lg:col-span-12'
                } flex flex-col gap-gutter-md`}
              >
                <div className="bg-surface-container rounded-xl p-gutter-md md:p-gutter-lg border border-outline-dark flex flex-col gap-gutter-md">
                  <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-container uppercase pb-gutter-sm border-b border-outline">
                    PA&apos; COMPARTIR
                  </h2>

                  {COMPARTIR_ITEMS.map((combo) => (
                    <article
                      key={combo.id}
                      className="rounded-lg bg-primary-deep/80 border border-outline/40 p-gutter-md flex flex-col gap-gutter-xs"
                    >
                      <header className="flex items-center justify-between gap-gutter-md">
                        <h3 className="font-headline text-headline-md text-on-primary-deep">
                          {combo.title}
                        </h3>
                        <span className="px-gutter-md py-0.5 rounded-full bg-surface-pill text-on-surface-pill font-label text-label-lg tabular-nums shrink-0">
                          {combo.options[0].price}
                        </span>
                      </header>
                      {combo.description && (
                        <p className="font-body text-body-md text-secondary">
                          {combo.description}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>
    </>
  );
};
