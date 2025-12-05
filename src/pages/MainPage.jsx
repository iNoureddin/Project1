import React, { useMemo, useState } from "react";
import config from "../config/defaultConfig";
import booksData from "../data/books";

function MainPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("title");

  const books = useMemo(() => {
    let result = booksData.filter((book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    result.sort((a, b) => {
      switch (sortBy) {
        case "title":
          return a.title.localeCompare(b.title);
        case "author":
          return a.author.localeCompare(b.author);
        case "year":
          return b.year - a.year;
        case "rating":
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

    return result;
  }, [searchTerm, sortBy]);

  return (
    <div
      style={{ backgroundColor: config.background_color }}
      className="min-h-[calc(100vh-72px)] py-8 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          className="text-center font-bold mb-8"
          style={{
            color: config.text_color,
            fontSize: `${config.font_size * 1.75}px`,
          }}
        >
          {config.main_heading}
        </h2>

        <div
          style={{ backgroundColor: config.card_background }}
          className="mb-8 p-6 rounded-lg shadow-md"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* SEARCH */}
            <div>
              <label
                className="block mb-2"
                style={{ color: config.text_color }}
              >
                Search
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={config.search_placeholder}
                className="w-full px-4 py-2 rounded-lg border-2"
                style={{ borderColor: config.border_color }}
              />
            </div>

            {/* SORT */}
            <div>
              <label
                className="block mb-2"
                style={{ color: config.text_color }}
              >
                {config.sort_label}
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border-2"
                style={{ borderColor: config.border_color }}
              >
                <option value="title">Title (A-Z)</option>
                <option value="author">Author (A-Z)</option>
                <option value="year">Year (Newest First)</option>
                <option value="rating">Rating (Highest First)</option>
              </select>
            </div>
          </div>
        </div>

        {/* BOOK LIST */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {books.map((book) => (
            <div
              key={book.id}
              style={{ backgroundColor: config.card_background }}
              className="p-4 rounded-lg shadow-md"
            >
              <h3
                className="font-bold mb-2"
                style={{ color: config.text_color }}
              >
                {book.title}
              </h3>
              <p style={{ color: config.text_color }}>
                Author: {book.author}
              </p>
              <p style={{ color: config.text_color }}>Year: {book.year}</p>
              <p style={{ color: config.text_color }}>
                Rating: ⭐ {book.rating}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MainPage;
