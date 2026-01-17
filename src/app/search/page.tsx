import { searchCocktails } from "@/lib/api";
import Image from "next/image";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import { t } from "@/lib/i18n";

interface SearchPageProps {
    searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
    const { q } = await searchParams;
    const cocktails = q ? await searchCocktails(q) : [];

    return (
        <div className="space-y-12 pb-20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-white/5 pb-10">
                <div>
                    <h1 className="text-5xl font-bold font-display">{t("Search Results")}</h1>
                    <p className="text-neutral-500 mt-4 text-lg">
                        {cocktails.length > 0
                            ? `"${q}" ${t("Found")} ${cocktails.length} ${t("Found")}`
                            : q
                                ? `"${q}" ${t("No results found")}`
                                : t("Please enter a search term")}
                    </p>
                </div>
                <div className="flex-grow max-w-xl">
                    <SearchBar />
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {cocktails.map((drink) => (
                    <Link
                        key={drink.idDrink}
                        href={`/cocktail/${drink.idDrink}`}
                        className="group glass-card overflow-hidden hover-glow"
                    >
                        <div className="relative aspect-[4/5] overflow-hidden">
                            <Image
                                src={drink.strDrinkThumb}
                                alt={drink.strDrink}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                                <span className="text-amber-500 font-bold">{t("View Recipe")} →</span>
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold group-hover:text-amber-500 transition-colors font-display">
                                {drink.strDrink}
                            </h3>
                            <p className="text-neutral-500 text-sm mt-2">{t(drink.strCategory)}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
