export const Logo = () => (
  <div className="flex justify-start lg:w-0 lg:flex-1">
    <a href="/" className="flex items-center gap-3">
      <img
        className="h-8 w-auto sm:h-10"
        src="/vercel.svg"
        alt="Логотип"
        width={40}
        height={44}
      />
      <span className="hidden sm:inline text-lg font-semibold text-gray-900">Магазин</span>
    </a>
  </div>
);
