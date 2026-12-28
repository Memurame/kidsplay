// Alle Werte kommen aus vite.config.ts.

/** Festgelegter Name der App, sonst leer */
declare const __APP_NAME__: string;

/** Angaben für die Seite «Für Eltern», null wenn sie unvollständig sind */
declare const __ELTERN__: { name: string; email: string; hosting: string } | null;
