// Pfad zu einer eigenen Datei/Seite – funktioniert auch, wenn die Seite in einem Unterordner liegt (z. B. GitHub Pages).
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
