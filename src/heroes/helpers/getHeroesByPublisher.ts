import { heroes } from "../data/heroes";
import type { Publisher } from "../types";

export const getHeroesByPublisher = (publisher: Publisher) => {
  const validPublishers: Publisher[] = ["DC Comics", "Marvel Comics"];
  if (!validPublishers.includes(publisher)) {
    throw new Error(`${publisher} is not a valid publisher`);
  }

  return heroes.filter((heroe) => heroe.publisher === publisher);
};
