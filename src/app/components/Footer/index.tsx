"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const year = new Date().getFullYear();

const fetchCount = async () => {
  try {
    const data = await fetch(
      "https://systematic-chaos.hasura.app/api/rest/website_stats/total_visit",
      {
        cache: "no-store",
      }
    ).then((res) => res.json());

    const count = data.website_stats_by_pk.count;

    if (!localStorage.getItem("counted")) {
      const mutate = await fetch(
        "https://systematic-chaos.hasura.app/api/rest/website_stats/total_visit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            object: {
              count: count + 1,
            },
          }),
        }
      ).then((res) => {
        localStorage.setItem("counted", "true");
        return res.json();
      });

      return {
        count: mutate.update_website_stats_by_pk.count,
        id: "total_visit",
      };
    }

    return {
      count,
      id: "total_visit",
    };
  } catch (error) {
    return { count: 500, id: "total_visit" };
  }
};

const Footer = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const getCount = async () => {
      const data = await fetchCount();
      setCount(data.count);
    };
    getCount();
  }, []);

  return (
    <div className="w-full z-10 px-4 xl:px-0">
      {/* GLASS CARD */}
      <div className="mx-auto xl:max-w-6xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl rounded-2xl p-8">

        <div className="w-full flex flex-col lg:flex-row gap-16">
          {/* LEFT */}
          <div className="flex flex-col gap-16">
            <div className="flex flex-col gap-4">
              <h4 className="text-lg md:text-xl font-heading uppercase">
                systematic chaos
              </h4>
              <p>
                Celebration of technological prowess and ethical strength.
                Annual cultural intercollegiate festival, proudly hosted by the
                IT department at Colaba campus.
              </p>
            </div>

            <div className="flex gap-10 md:gap-16">
              <div className="flex flex-col gap-6">
                <div className="uppercase font-medium text-secondary">
                  Find us on
                </div>
                <div className="flex gap-6">
                  <Link href="https://www.instagram.com/kc.systematicchaos/" target="_blank">
                    <Image src="/icons/instagram.svg" alt="instagram" width={28} height={28} />
                  </Link>
                  <Link href="https://www.facebook.com/systematicchaos2k18/" target="_blank">
                    <Image src="/icons/facebook.svg" alt="facebook" width={28} height={28} />
                  </Link>
                  <Link href="https://linktr.ee/kc.systematicchaos" target="_blank">
                    <Image src="/icons/linktree.svg" alt="linktree" width={24} height={24} />
                  </Link>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="uppercase font-medium text-secondary">
                  Total visits
                </div>
                <div className="text-2xl font-medium tracking-widest">
                  {count.toLocaleString("en-IN")}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col gap-6">
            <div className="uppercase font-medium text-secondary">Contact us</div>

            <div>
              <h4>Pankaj Yadav (Admin)</h4>
              <Link href="tel:+917304559972" className="underline">
                +91 73045 59972
              </Link>
            </div>

            <div>
              <h4>Sakshi Sanghvi (VCP)</h4>
              <Link href="tel:+919892216616" className="underline">
                +91 98922 16616
              </Link>
            </div>

            <Link href="mailto:kc.systematicchaos@gmail.com">
              kc.systematicchaos@gmail.com
            </Link>

            <div>
              WRFJ+GWM, Apollo Bandar, Colaba, Mumbai, Maharashtra 400001
            </div>
          </div>

          {/* MAP */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18..."
            className="w-full lg:w-96 h-80 rounded-xl border border-white/20"
            loading="lazy"
          />
        </div>

        {/* FOOTER BOTTOM */}
        <div className="mt-8 pt-6 border-t border-white/20 flex flex-col lg:flex-row justify-between gap-4 text-sm">
          <span>
            Copyright © {year} Systematic Chaos. All rights reserved.
          </span>
          <span>
            Designed and developed with ❤️ by{" "}
            <Link href="https://harshal-singh.vercel.app/" className="underline">
              Harshal Singh
            </Link>
            . <br />
            Modified by Yash Dhanawade and Mustafa Dholkawala
          </span>
        </div>

      </div>
    </div>
  );
};

export default Footer;
