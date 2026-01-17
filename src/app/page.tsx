import { getRandomCocktail, getCategories } from "@/lib/api";
import Image from "next/image";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import { t } from "@/lib/i18n";

export default async function Home() {
  const featuredCocktail = await getRandomCocktail();
  const categories = await getCategories();

  return (
    <div className="space-y-20 pb-20">
      {/* Search Bar Section */}
      <section className="mt-8">
        <SearchBar />
      </section>

      {/* Hero Section with Random Cocktail */}
      <section className="relative h-[600px] rounded-[2.5rem] overflow-hidden group shadow-2xl">
        {featuredCocktail && (
          <>
            <Image
              src={featuredCocktail.strDrinkThumb}
              alt={featuredCocktail.strDrink}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-8 md:p-16">
              <span className="text-amber-500 font-bold tracking-[0.2em] mb-4 text-sm uppercase">{t("Editor's Choice")}</span>
              <h1 className="text-6xl md:text-8xl font-bold mb-6 font-display leading-[1.1]">{featuredCocktail.strDrink}</h1>
              <p className="text-neutral-300 max-w-2xl mb-10 line-clamp-2 text-lg leading-relaxed italic opacity-90">
                "{featuredCocktail.strInstructions}"
              </p>
              <Link
                href={`/cocktail/${featuredCocktail.idDrink}`}
                className="bg-amber-500 hover:bg-amber-600 text-black px-10 py-4 rounded-2xl font-bold w-fit transition-all hover-glow text-lg"
              >
                {t("View Recipe")}
              </Link>
            </div>
          </>
        )}
      </section>

      {/* Categories Section */}
      <section id="categories" className="scroll-mt-32">
        <h2 className="text-4xl font-bold mb-12 flex items-center font-display">
          <span className="w-12 h-1.5 bg-amber-500 mr-6 rounded-full"></span>
          {t("Categories")}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {categories.slice(0, 12).map((cat) => (
            <Link
              key={cat.strCategory}
              href={`/category/${encodeURIComponent(cat.strCategory)}`}
              className="glass-card p-8 text-center hover:bg-white/5 transition-all hover:-translate-y-2"
            >
              <p className="font-semibold text-neutral-200 text-lg">{t(cat.strCategory)}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Spirits Section */}
      <section>
        <h2 className="text-4xl font-bold mb-12 flex items-center font-display">
          <span className="w-12 h-1.5 bg-amber-500 mr-6 rounded-full"></span>
          {t("Popular Spirits")}
        </h2>
        <div className="flex flex-wrap gap-4">
          {["Vodka", "Gin", "Rum", "Tequila", "Whisk(e)y"].map((spirit) => (
            <Link
              key={spirit}
              href={`/search?q=${spirit === "Whisk(e)y" ? "Whisky" : spirit}`}
              className="px-8 py-3 rounded-2xl glass-card border-none hover:bg-amber-500 hover:text-black transition-all font-bold"
            >
              {spirit}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
