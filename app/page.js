"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import movieData from "../movies.json";

const movies = movieData.movies;

function movieSlug(movie) {
  return String(movies.findIndex((item) => item.title === movie.title));
}

function matches(movie, query) {
  const keyword = query.trim().toLowerCase();

  if (!keyword) {
    return true;
  }

  const fields = [
    movie.title,
    movie.director?.name,
    movie.director?.region,
    movie.summary,
    movie.year?.toString(),
    ...(movie.genre || []),
    ...(movie.region || []),
  ];

  return fields.some((field) => String(field || "").toLowerCase().includes(keyword));
}

export default function HomePage() {
  const [query, setQuery] = useState("");
  const filteredMovies = useMemo(() => movies.filter((movie) => matches(movie, query)), [query]);
  const marqueeMovies = movies.slice(0, 5);

  return (
    <main className="page-shell">
      <section className="hero">
        <div className="film-strip" aria-hidden="true" />
        <div className="hero-copy">
          <p className="kicker">Retro Cinema Database</p>
          <h1>午夜胶片馆</h1>
          <p className="lead">
            像翻阅老影院的排片册一样浏览经典电影，搜索片名、导演、类型和剧情关键词，点击卡片进入完整档案。
          </p>
        </div>
        <div className="marquee" aria-label="本馆精选">
          {marqueeMovies.map((movie) => (
            <Link href={`/movies/${movieSlug(movie)}`} className="marquee-item" key={movie.title}>
              <span>{movie.title}</span>
              <strong>{movie.rating}</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="control-panel" aria-label="电影搜索">
        <label htmlFor="movie-search">Search</label>
        <input
          id="movie-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜索片名、导演、类型、剧情..."
        />
        <span>{filteredMovies.length} / {movies.length}</span>
      </section>

      <section className="movie-grid" aria-label="电影列表">
        {filteredMovies.map((movie) => (
          <Link href={`/movies/${movieSlug(movie)}`} className="movie-card" key={movie.title}>
            <div className="poster-mark" aria-hidden="true">
              <span>{movie.title.slice(0, 2)}</span>
            </div>
            <div className="movie-copy">
              <div className="movie-title-row">
                <h2>{movie.title}</h2>
                <strong>{movie.rating}</strong>
              </div>
              <p>{movie.year} · {movie.director.name}</p>
              <div className="chips">
                {movie.genre.slice(0, 3).map((genre) => (
                  <span key={genre}>{genre}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </section>

      {filteredMovies.length === 0 && (
        <p className="empty-state">今晚没有这部片，换个关键词再找找。</p>
      )}
    </main>
  );
}
