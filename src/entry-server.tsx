import { renderToString } from "react-dom/server";
import App from "./App";

export { SITE_URL } from "./data/site";

export const render = () => renderToString(<App />);
