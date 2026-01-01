"use client";

import useSWR from "swr";
import Footer from "../components/Footer";
import { EventType } from "../api/types";
import Link from "next/link";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import EventLoadingElements from "../components/Events/EventLoadingElements";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";

const Events = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const [isSearch, setIsSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState<string | null>(null);

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);

    if (term) {
      setSearchTerm(term);
      setIsSearch(true);
      params.set("query", term);
    } else {
      setSearchTerm(null);
      setIsSearch(false);
      params.delete("query");
    }

    replace(`${pathname}?${params.toString()}`);
  }, 300);

  const { data: events, isLoading: loadingEvents } = useSWR<EventType[]>(
    "/api/event",
    (url: string) => fetch(url).then((res) => res.json())
  );

  const { data: searchResults, isLoading: loadingSearchEvents } = useSWR<
    EventType[]
  >(
    () => (searchTerm ? `/api/event/search?query=${searchTerm}` : null),
    (url: string) => fetch(url).then((res) => res.json())
  );

  const isLoading = loadingEvents || loadingSearchEvents;
  const data = (isSearch ? searchResults : events) || [];

  return (
    <main className="flex flex-col items-center justify-between gap-20 lg:gap-32 pb-12">
      <div className="w-full flex flex-col items-start px-4 xl:px-0 xl:max-w-6xl mx-auto gap-9">
        {/* HEADER */}
        <div className="w-full flex flex-col sm:flex-row justify-between items-baseline gap-9">
          <h2 className="text-secondary text-[28px] md:text-[40px] font-normal leading-[48px]">
            Events
          </h2>

          <input
            type="search"
            name="search"
            autoComplete="off"
            placeholder="Search event"
            defaultValue={searchParams.get("query")?.toString()}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full md:max-w-80 p-3 text-white placeholder:text-white placeholder:text-opacity-60
                       bg-white/5 backdrop-blur-md border border-white/20 rounded-lg shadow-sm
                       outline-none focus:ring-2 focus:ring-secondary transition"
          />
        </div>

        {/* CONTENT */}
        {isLoading ? (
          <div className="w-full grid md:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center">
            {EventLoadingElements}
          </div>
        ) : data.length > 0 ? (
          <div className="w-full grid md:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center">
            {data.map((event) => (
              <Link
                key={event.id}
                href={event.formURL}
                target="_blank"
                referrerPolicy="no-referrer"
                style={{
                  backgroundImage: `url("/events/${event.imageFile}")`,
                }}
                className="
                  relative flex flex-col justify-end items-start
                  px-6 w-full xl:w-[360px] pt-[520px] pb-6 gap-2
                  bg-cover bg-no-repeat bg-center
                  before:content-[''] before:absolute before:inset-0
                  before:bg-gradient-to-t before:from-primary before:from-20% before:opacity-80
                  rounded-lg overflow-hidden

                  will-change-transform
                  transform-gpu
                  transition-[transform,box-shadow,filter]
                  duration-500
                  ease-[cubic-bezier(0.16,1,0.3,1)]

                  hover:-translate-y-1.5
                  hover:scale-[1.025]
                  hover:shadow-[0_20px_40px_rgba(0,0,0,0.45)]
                  hover:brightness-105
                "
              >
                {/* BACKGROUND ID */}
                <span className="absolute bottom-32 lg:bottom-28 left-6 z-[1] text-8xl lg:text-9xl font-medium text-white opacity-10">
                  {event.id}
                </span>

                {/* CONTENT */}
                <div className="absolute z-[2] flex flex-col gap-2 pr-6">
                  <div className="text-lg lg:text-xl font-semibold line-clamp-2">
                    {event.name}
                  </div>
                  <div className="mb-2 font-normal line-clamp-2">
                    {event.description}
                  </div>
                  <div className="w-24 h-0.5 bg-secondary" />
                  <div className="capitalize">JAN 2025</div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="w-full grid place-items-center h-80">
            No event found with name &quot;{searchTerm}&quot;
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
};

export default Events;
