import { getCocktailById } from "@/lib/api";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { t, translateIngredient } from "@/lib/i18n";

export async function generateStaticParams() {
    // Pre-render some popular cocktail IDs
    const popularIds = ["11007", "11000", "11001", "11002", "11003"];
    return popularIds.map((id) => ({
        id: id,
    }));
}

interface CocktailDetailPageProps {
    params: Promise<{ id: string }>;
}

export default async function CocktailDetailPage({ params }: CocktailDetailPageProps) {
    const { id } = await params;
    const cocktail = await getCocktailById(id);

    if (!cocktail) {
        notFound();
    }

    // Helper to extract ingredients and measurements
    const ingredients = [];
    for (let i = 1; i <= 15; i++) {
        const ingredient = cocktail[`strIngredient${i}` as keyof typeof cocktail];
        const measure = cocktail[`strMeasure${i}` as keyof typeof cocktail];
        if (ingredient) {
            ingredients.push({
                name: ingredient,
                japaneseName: translateIngredient(ingredient),
                measure: measure ? measure.trim() : "",
            });
        }
    }

    return (
        <div className="max-w-6xl mx-auto space-y-12 pb-20">
            <Link href="/" className="text-amber-500 hover:text-amber-400 font-bold transition-colors inline-block group mb-4">
                <span className="group-hover:-translate-x-1 inline-block transition-transform mr-1">←</span> {t("Back to Home")}
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-balance">
                {/* Cocktail Image */}
                <div className="lg:col-span-5 lg:sticky lg:top-32">
                    <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden glass-card shadow-2xl">
                        <Image
                            src={cocktail.strDrinkThumb}
                            alt={cocktail.strDrink}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>

                {/* Cocktail Info */}
                <div className="lg:col-span-7 space-y-12">
                    <div className="space-y-4">
                        <span className="text-amber-500 font-bold tracking-[0.3em] uppercase text-xs block">{t(cocktail.strCategory)}</span>
                        <h1 className="text-6xl md:text-8xl font-bold font-display leading-tight">{cocktail.strDrink}</h1>
                        <div className="flex flex-wrap gap-4 mt-8">
                            <span className="px-5 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-neutral-300">
                                {t(cocktail.strAlcoholic)}
                            </span>
                            <span className="px-5 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-neutral-300">
                                {t(cocktail.strGlass)}
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <section className="space-y-6">
                            <h2 className="text-3xl font-bold flex items-center font-display">
                                <span className="w-8 h-1 bg-amber-500 mr-4 rounded-full"></span>
                                {t("Ingredients")}
                            </h2>
                            <ul className="space-y-4">
                                {ingredients.map((item, idx) => (
                                    <li key={idx} className="flex justify-between items-center py-3 border-b border-white/5 group">
                                        <div className="flex flex-col">
                                            <span className="text-neutral-100 font-bold group-hover:text-amber-500 transition-colors">
                                                {item.japaneseName}
                                            </span>
                                            {item.japaneseName !== item.name && (
                                                <span className="text-neutral-500 text-xs italic">{item.name}</span>
                                            )}
                                        </div>
                                        <span className="text-amber-500/90 font-medium tabular-nums">{item.measure}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section className="space-y-6">
                            <h2 className="text-3xl font-bold flex items-center font-display">
                                <span className="w-8 h-1 bg-amber-500 mr-4 rounded-full"></span>
                                {t("Instructions")}
                            </h2>
                            <div className="relative group">
                                <div className="absolute -inset-4 bg-gradient-to-br from-amber-500/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                                <p className="relative text-neutral-300 leading-relaxed text-lg bg-white/5 p-8 rounded-[2rem] border border-white/5 italic shadow-inner">
                                    "{cocktail.strInstructions}"
                                </p>
                            </div>
                        </section>
                    </div>

                    {cocktail.strTags && (
                        <div className="flex flex-wrap gap-3 pt-8 border-t border-white/5">
                            {cocktail.strTags.split(',').map(tag => (
                                <span key={tag} className="text-[10px] md:text-xs uppercase tracking-widest text-neutral-500 border border-white/10 px-4 py-1.5 rounded-full hover:border-amber-500/30 transition-colors cursor-default">
                                    #{tag.trim()}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
