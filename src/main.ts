import "./style.css";
import "./core/spiel.css";
import { klaengeLaden } from "./core/klang";
import { musikBereitmachen } from "./core/musik";
import { startseite } from "./startseite";

klaengeLaden();
musikBereitmachen();
startseite(document.querySelector<HTMLElement>("#app")!);
