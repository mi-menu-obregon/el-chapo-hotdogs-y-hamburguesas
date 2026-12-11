import React from 'react';
import { IMAGES, PHONE_NUMBERS } from '../data/menuData';
import { SafeImage } from './SafeImage';

export const ShellHeader: React.FC = () => {
  return (
    <header className="bg-secondary text-on-secondary border-b-4 border-outline-dark">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-md flex flex-col md:flex-row items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <SafeImage
            src={IMAGES.scooter}
            alt="Repartidor El Chapo en moto"
            fallbackLabel="El Chapo"
            className="w-24 h-24 md:w-28 md:h-28 object-contain rounded-lg shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-headline text-headline-md text-accent-on-yellow uppercase tracking-tight">
              Servicio a domicilio:
            </span>
            <p className="font-body text-body-sm text-on-secondary">
              EL CHAPO · Desde 2005
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-center gap-gutter-sm md:gap-gutter-md">
          {PHONE_NUMBERS.map((phone) => (
            <a
              key={phone.display}
              href={phone.href}
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-surface-pill text-on-surface-pill hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                call
              </span>
              <span className="font-headline text-headline-lg-mobile tabular-nums">
                {phone.display}
              </span>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};
