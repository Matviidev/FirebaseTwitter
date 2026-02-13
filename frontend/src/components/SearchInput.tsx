import React, { useState, useRef, useEffect } from "react";
import { algoliasearch } from "algoliasearch";
import { useNavigate } from "react-router-dom";
import {
  InstantSearch,
  SearchBox,
  Hits,
  Highlight,
  useInstantSearch,
  Configure,
} from "react-instantsearch";

const searchClient = algoliasearch(
  "T8CQJV7CTK",
  "d507edebb0b91583dceadb687a0b3922",
);

const TweetHit = ({ hit }: { hit: any }) => {
  const navigate = useNavigate();

  const handleHitClick = () => {
    navigate(`/post/${hit.objectID || hit.id}`);
  };

  return (
    <article
      onClick={handleHitClick}
      className="bg-base-100 p-4 border-b border-base-300 hover:bg-base-200 transition-colors cursor-pointer"
    >
      <div className="flex items-center mb-1">
        <span className="font-extrabold text-base-content mr-2">
          {hit.author?.displayName || "Anonymous"}
        </span>
        <span className="text-base-content/60 text-sm">
          @{hit.author?.id?.slice(0, 5) || "user"}
        </span>
      </div>

      <div className="mb-1">
        <h3 className="font-bold text-[16px] text-base-content">
          {hit.title && (
            <Highlight
              attribute="title"
              hit={hit}
              classNames={{ root: "highlighted-title" }}
            />
          )}
          {!hit._highlightResult?.title && hit.title}
        </h3>
      </div>

      <div className="text-[15px] leading-5 text-base-content mb-3 whitespace-pre-wrap break-words">
        {/* Highlight component handles the Algolia mark tags automatically */}
        <Highlight
          attribute="text"
          hit={hit}
          classNames={{ root: "highlighted-text" }}
        />
      </div>
    </article>
  );
};

const EmptyQueryBoundary = ({
  children,
  visible,
}: {
  children: React.ReactNode;
  visible: boolean;
}) => {
  const { results } = useInstantSearch();

  if (!visible || !results || !results.query) {
    return null;
  }

  if (results.nbHits === 0) {
    return (
      <div className="ais-NoResults p-5 text-center text-gray-500">
        No results found for <strong>{results.query}</strong>
      </div>
    );
  }

  return <>{children}</>;
};

export const AlgoliaSearch = () => {
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setShowResults(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div
      ref={searchRef}
      className="sticky top-0 z-10 bg-base-100/95 backdrop-blur-sm -mx-6 px-6 py-2 border-b border-base-300 mb-4"
    >
      <div className="max-w-[600px] mx-auto font-sans relative">
        <InstantSearch
          indexName="dev_twitter_clone_posts"
          searchClient={searchClient}
          routing={true}
        >
          <Configure hitsPerPage={5} attributesToHighlight={["title", "text"]} />
          <div className="mb-0" onFocusCapture={() => setShowResults(true)}>
            <SearchBox
              placeholder="Search Twitter Clone..."
              className="searchbox"
              autoFocus
            />
          </div>

          <EmptyQueryBoundary visible={showResults}>
            <div
              className="ais-ResultsWrapper"
              onClick={() => setShowResults(false)}
            >
              <Hits hitComponent={TweetHit} />
            </div>
          </EmptyQueryBoundary>
        </InstantSearch>
      </div>
      <style>{`
        .ais-Highlight-highlighted {
          background-color: rgba(29, 155, 240, 0.2);
          color: #1d9bf0;
          font-weight: 600;
          font-style: normal;
          padding: 0 2px;
          border-radius: 2px;
        }
        .ais-SearchBox-form {
           display: flex;
           border-radius: 9999px;
           background: var(--color-base-200);
           padding: 4px 12px;
        }
        .ais-SearchBox-input {
          background: transparent;
          border: none;
          flex-grow: 1;
          outline: none;
          color: var(--color-base-content);
        }
        .ais-SearchBox-submit, .ais-SearchBox-reset {
          display: none;
        }
        .ais-Hits {
          background: var(--color-base-100);
          overflow: hidden;
        }
        .ais-NoResults {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          z-index: 50;
          background: var(--color-base-100);
          border-radius: 8px;
          border: 1px solid var(--color-base-300);
          box-shadow: 0 10px 25px rgba(0,0,0,0.3);
          margin-top: 4px;
        }
        .ais-ResultsWrapper {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          z-index: 50;
          background: var(--color-base-100);
          border-radius: 8px;
          border: 1px solid var(--color-base-300);
          box-shadow: 0 10px 25px rgba(0,0,0,0.3);
          overflow: hidden;
          margin-top: 4px;
        }
      `}</style>
    </div>
  );
};
