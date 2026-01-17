import { filterByCategory, getCategories } from "@/lib/api";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { t } from "@/lib/i18n";

export async function generateStaticParams() {
    const categories = await getCategories();
    // Pre-render the first 5 categories for SSG
    return categories.slice(0, 5).map((cat) => ({
        name: cat.strCategory,
    }));
}

interface CategoryPageProps {
    params: Promise<{ name: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
    const { name } = await params;
    const decodedName = decodeURIComponent(name);
    const cocktails = await filterByCategory(decodedName);

    if (!Array.isArray(cocktails) || cocktails.length === 0) {
        notFound();
    }

    return (
        <div className="space-y-12 pb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
                <div>
                    <h1 className="text-5xl font-bold font-display">{t(decodedName)}</h1>
                    <p className="text-neutral-500 mt-4 text-lg italic">Explore our curated selection of {decodedName}</p>
                </div>
                <Link href="/" className="text-amber-500 hover:text-amber-400 font-bold transition-colors">
                    ← {t("Back to Home")}
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {cocktails.map((drink) => (
                    <Link
                        key={drink.idDrink}
                        href={`/cocktail/${drink.idDrink}`}
                        className="group glass-card overflow-hidden hover-glow"
                    >
                        <div className="relative aspect-[4/5] overflow-hidden">
                            {drink.strDrinkThumb && (
                                <Image
                                    src={drink.strDrinkThumb}
                                    alt={drink.strDrink || "Cocktail"}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                                <span className="text-amber-500 font-bold">{t("View Recipe")} →</span>
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold group-hover:text-amber-500 transition-colors font-display">
                                {drink.strDrink}
                            </h3>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
