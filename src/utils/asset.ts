/** public/ klasöründeki bir dosyanın adresi. Site alt klasörde veya göreli yolla yayınlansa da çalışır. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
