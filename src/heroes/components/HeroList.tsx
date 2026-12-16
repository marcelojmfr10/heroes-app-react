import { useMemo } from "react";
import { getHeroesByPublisher } from "../helpers";
import type { Publisher } from "../types";
import { HeroCard } from "./HeroCard";

interface HeroListProps {
  publisher: Publisher;
}

export const HeroList = ({ publisher }: HeroListProps) => {
  const heroes = useMemo(() => getHeroesByPublisher(publisher), [publisher]);

  return (
    <div className="row rows-cols-1 row-cols-md-3 g-3">
      {heroes.map((hero) => (
        <HeroCard key={hero.id} {...hero} />
      ))}
    </div>
  );
};
