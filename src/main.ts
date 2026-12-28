import "./style.css";
import "./core/spiel.css";
import { klaengeLaden } from "./core/klang";
import { musikBereitmachen } from "./core/musik";
import { installierenBereitmachen } from "./installieren";
import { startseite } from "./startseite";

installierenBereitmachen();
klaengeLaden();
musikBereitmachen();
startseite(document.querySelector<HTMLElement>("#app")!);
