"use client";

import { useRef, useState } from "react";
import { PenTool, ChevronDown, Play } from "lucide-react";
import { books, movies, BookItem, MovieItem } from "@/data/portfolio";

export default function PersonalSection() {
  const [booksOpen, setBooksOpen] = useState(false);
  const [moviesOpen, setMoviesOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<MovieItem | null>(null);

  const booksShelfRef = useRef<HTMLDivElement>(null);
  const moviesShelfRef = useRef<HTMLDivElement>(null);

  function makeDragHandler(ref: React.RefObject<HTMLDivElement | null>) {
    return function handleMouseDown(e: React.MouseEvent) {
      const el = ref.current;
      if (!el) return;
      const startX = e.pageX;
      const scrollLeft = el.scrollLeft;

      function onMove(ev: MouseEvent) {
        el!.scrollLeft = scrollLeft - (ev.pageX - startX);
      }
      function onUp() {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
      }
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    };
  }

  return (
    <section className="mt-14">
      {/* Heading */}
      <div className="mb-4 flex items-center gap-2">
        <PenTool size={20} className="text-neutral-700 dark:text-neutral-300" />
        <h2 className="text-3xl text-neutral-900 dark:text-white">Personal</h2>
      </div>

      <div className="flex flex-col gap-3">
        {/* ================= BOOKS (Bookshelf) ================= */}
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 transition-colors dark:border-neutral-800 dark:bg-neutral-900/60">
          <button
            type="button"
            onClick={() => {
              setBooksOpen((o) => !o);
              if (booksOpen) setSelectedBook(null);
            }}
            className="flex w-full items-center justify-between px-5 py-4 text-left"
          >
            <div>
              <h3 className="font-sans text-base font-semibold not-italic text-neutral-900 dark:text-white">
                Books
              </h3>
              <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                A collection of books I have read...
              </p>
            </div>
            <ChevronDown
              size={18}
              className={`shrink-0 text-neutral-500 transition-transform duration-300 ${
                booksOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`grid transition-all duration-500 ease-in-out ${
              booksOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="px-5 pb-5">
                <p className="mb-4 text-xs text-neutral-500 dark:text-neutral-400">
                  Drag the shelf to browse, click a book to pick it up.
                </p>

                {/* Bookshelf */}
                <div className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950">
                  <div
                    ref={booksShelfRef}
                    onMouseDown={makeDragHandler(booksShelfRef)}
                    className="flex cursor-grab select-none items-end gap-[6px] overflow-x-auto pb-2 active:cursor-grabbing"
                    style={{ scrollbarWidth: "none" }}
                  >
                    {books.map((book) => (
                      <button
                        key={book.title}
                        onClick={() => setSelectedBook(book)}
                        title={`${book.title} — ${book.author}`}
                        style={{
                          height: `${book.height}px`,
                          backgroundColor: book.spineColor,
                        }}
                        className="group relative flex w-9 shrink-0 items-center justify-center rounded-t-sm border-l border-white/20 shadow-md transition-transform duration-300 hover:-translate-y-2"
                      >
                        <span
                          className="rotate-180 text-[10px] font-semibold tracking-wide text-white/90"
                          style={{ writingMode: "vertical-rl" }}
                        >
                          {book.title}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="h-2 w-full rounded-full bg-neutral-300 shadow-inner dark:bg-neutral-700" />
                </div>

                {/* Picked-up book detail */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    selectedBook
                      ? "mt-4 grid-rows-[1fr] opacity-100"
                      : "mt-0 grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    {selectedBook && (
                      <div className="flex items-start gap-5 rounded-xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
                        <img
                          src={selectedBook.cover}
                          alt={selectedBook.title}
                          className="h-28 w-20 shrink-0 rounded-md object-cover shadow-md"
                        />
                        <div className="flex-1">
                          <h4 className="font-sans text-lg font-semibold not-italic text-neutral-900 dark:text-white">
                            {selectedBook.title}
                          </h4>
                          <p className="text-sm text-neutral-500">
                            {selectedBook.author}
                          </p>
                          {selectedBook.note && (
                            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                              “{selectedBook.note}”
                            </p>
                          )}
                          <div className="mt-3 flex gap-3">
                            {selectedBook.link && (
                              <a
                                href={selectedBook.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-medium text-sky-600 hover:underline"
                              >
                                View book →
                              </a>
                            )}
                            <button
                              onClick={() => setSelectedBook(null)}
                              className="text-xs text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
                            >
                              Put back
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= MOVIES (Cinematic Film Strip) ================= */}
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 transition-colors dark:border-neutral-800 dark:bg-neutral-900/60">
          <button
            type="button"
            onClick={() => {
              setMoviesOpen((o) => !o);
              if (moviesOpen) setSelectedMovie(null);
            }}
            className="flex w-full items-center justify-between px-5 py-4 text-left"
          >
            <div>
              <h3 className="font-sans text-base font-semibold not-italic text-neutral-900 dark:text-white">
                Movies
              </h3>
              <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                Movies everyone should watch at least once.
              </p>
            </div>
            <ChevronDown
              size={18}
              className={`shrink-0 text-neutral-500 transition-transform duration-300 ${
                moviesOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`grid transition-all duration-500 ease-in-out ${
              moviesOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="px-5 pb-5">
                <p className="mb-4 text-xs text-neutral-500 dark:text-neutral-400">
                  A mini film reel — drag to browse, click a movie to see the
                  takeaway.
                </p>

                {/* Film strip */}
                <div className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950">
                  <div
                    ref={moviesShelfRef}
                    onMouseDown={makeDragHandler(moviesShelfRef)}
                    className="flex cursor-grab select-none gap-4 overflow-x-auto pb-2 active:cursor-grabbing"
                    style={{ scrollbarWidth: "none" }}
                  >
                    {movies.map((movie) => (
                      <button
                        key={movie.title}
                        onClick={() => setSelectedMovie(movie)}
                        className="group relative flex h-40 w-28 shrink-0 flex-col justify-end overflow-hidden rounded-lg border border-neutral-200 text-left shadow-md transition-transform duration-300 hover:-translate-y-1 dark:border-neutral-800"
                      >
                        <img
                          src={movie.cover}
                          alt={movie.title}
                          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <div className="relative z-10 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-2 text-white">
                          <p className="text-xs font-semibold leading-tight">
                            {movie.title}
                          </p>
                          <p className="text-[10px] text-neutral-300">
                            {movie.year}
                          </p>
                        </div>
                        <span className="absolute right-2 top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition group-hover:opacity-100">
                          <Play size={12} fill="currentColor" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Picked movie detail */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    selectedMovie
                      ? "mt-4 grid-rows-[1fr] opacity-100"
                      : "mt-0 grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    {selectedMovie && (
                      <div className="flex items-start gap-5 rounded-xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
                        <img
                          src={selectedMovie.cover}
                          alt={selectedMovie.title}
                          className="h-32 w-22 shrink-0 rounded-md object-cover shadow-md"
                        />
                        <div className="flex-1">
                          <h4 className="font-sans text-lg font-semibold not-italic text-neutral-900 dark:text-white">
                            {selectedMovie.title}
                          </h4>
                          <p className="text-sm text-neutral-500">
                            {selectedMovie.year}
                          </p>
                          {selectedMovie.note && (
                            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                              “{selectedMovie.note}”
                            </p>
                          )}
                          <div className="mt-3 flex gap-3">
                            {selectedMovie.link && (
                              <a
                                href={selectedMovie.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-medium text-sky-600 hover:underline"
                              >
                                View →
                              </a>
                            )}
                            <button
                              onClick={() => setSelectedMovie(null)}
                              className="text-xs text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
                            >
                              Close
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
