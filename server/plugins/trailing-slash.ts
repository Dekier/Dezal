export default defineNitroPlugin((nitroApp) => {
  // Na początek stosu, bo serwer plików statycznych odpowiada 200 także na /plisy/
  nitroApp.h3App.stack.unshift({
    route: '',
    handler: defineEventHandler((event) => {
      const { pathname, search } = getRequestURL(event);
      if (pathname !== '/' && pathname.endsWith('/')) {
        // Ucięcie wiodących slashy blokuje otwarte przekierowanie typu //evil.com/
        const path = '/' + pathname.replace(/^\/+|\/+$/g, '');
        return sendRedirect(event, path + search, 301);
      }
    }),
  });
});
