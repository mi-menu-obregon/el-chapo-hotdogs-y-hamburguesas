import React from 'react';
import { IMAGES, PHONE_NUMBERS } from '../data/menuData';
import { SafeImage } from './SafeImage';

export const ShellFooter: React.FC = () => {
  return (
    <footer className="bg-secondary text-on-secondary border-t-4 border-outline-dark mt-auto">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg flex flex-col md:flex-row items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <SafeImage
            src={IMAGES.logo}
            alt="Logo El Chapo Desde 2005"
            fallbackLabel="El Chapo"
            className="w-16 h-16 object-contain rounded-lg shrink-0"
          />
          <div>
            <p className="font-headline text-headline-md text-accent-on-yellow uppercase">
              EL CHAPO · DESDE 2005
            </p>
            <p className="font-body text-body-sm text-on-secondary">
              Hot Dogs, Hamburguesas, Boneless y Paquetes Pa&apos; Compartir
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
          <span className="font-label text-label-lg text-accent-on-yellow uppercase">
            Servicio a domicilio:
          </span>
          {PHONE_NUMBERS.map((phone) => (
            <a
              key={phone.display}
              href={phone.href}
              className="px-gutter-md py-gutter-xs rounded-full bg-primary text-on-primary font-label text-label-lg tabular-nums hover:opacity-90 whitespace-nowrap shrink-0"
            >
              {phone.display}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
