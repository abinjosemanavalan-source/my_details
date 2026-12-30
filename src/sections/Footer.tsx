import { PROFILE } from '../data/profile';

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-10 mt-8">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:pl-14 xl:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p className="font-display text-sm text-[#D6DDF0]">
          {PROFILE.footerLine}
        </p>
        <p className="text-xs text-[#929BAF]">
          {PROFILE.copyright}
        </p>
      </div>
    </footer>
  );
}