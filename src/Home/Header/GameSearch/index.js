import { useId, useState } from "react";
import GameName from "../../../components/GameName";
import games from "../../../data/games";
import gameSearchLabels from "../../../data/gameSearchLabels";
import {
  EmptyMessage,
  ResultLink,
  Results,
  SearchBox,
  SearchIcon,
  SearchInput,
  SearchWrap,
} from "./styled";

export default function GameSearch({ language }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const resultsId = useId();
  const text = gameSearchLabels[language] ?? gameSearchLabels.pl;
  const searchTerm = query.trim().toLocaleLowerCase();

  const matches = searchTerm
    ? games
        .filter(({ title }) => title.toLocaleLowerCase().includes(searchTerm))
        .slice(0, 6)
    : [];

  const showResults = open && searchTerm.length > 0;

  return (
    <SearchWrap
      role="search"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <SearchBox>
        <SearchIcon aria-hidden="true" />
        <SearchInput
          type="search"
          aria-label={text.search}
          aria-controls={showResults ? resultsId : undefined}
          placeholder={text.search}
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
        />
      </SearchBox>

      {showResults && (
        <Results id={resultsId} aria-label={text.results}>
          {matches.length === 0 ? (
            <EmptyMessage role="status">{text.empty}</EmptyMessage>
          ) : (
            matches.map((game) => (
              <ResultLink key={game.id} href={`/${game.id}/`}>
                <GameName game={game} />
              </ResultLink>
            ))
          )}
        </Results>
      )}
    </SearchWrap>
  );
}
