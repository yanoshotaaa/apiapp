export interface Cocktail {
    idDrink: string;
    strDrink: string;
    strDrinkAlternate: string | null;
    strTags: string | null;
    strVideo: string | null;
    strCategory: string;
    strIBA: string | null;
    strAlcoholic: string;
    strGlass: string;
    strInstructions: string;
    strInstructionsES: string | null;
    strInstructionsDE: string | null;
    strInstructionsFR: string | null;
    strInstructionsIT: string | null;
    "strInstructionsZH-HANS": string | null;
    "strInstructionsZH-HANT": string | null;
    strDrinkThumb: string;
    strIngredient1: string | null;
    strIngredient2: string | null;
    strIngredient3: string | null;
    strIngredient4: string | null;
    strIngredient5: string | null;
    strIngredient6: string | null;
    strIngredient7: string | null;
    strIngredient8: string | null;
    strIngredient9: string | null;
    strIngredient10: string | null;
    strIngredient11: string | null;
    strIngredient12: string | null;
    strIngredient13: string | null;
    strIngredient14: string | null;
    strIngredient15: string | null;
    strMeasure1: string | null;
    strMeasure2: string | null;
    strMeasure3: string | null;
    strMeasure4: string | null;
    strMeasure5: string | null;
    strMeasure6: string | null;
    strMeasure7: string | null;
    strMeasure8: string | null;
    strMeasure9: string | null;
    strMeasure10: string | null;
    strMeasure11: string | null;
    strMeasure12: string | null;
    strMeasure13: string | null;
    strMeasure14: string | null;
    strMeasure15: string | null;
    strImageSource: string | null;
    strImageAttribution: string | null;
    strCreativeCommonsConfirmed: string;
    dateModified: string | null;
}

export interface Category {
    strCategory: string;
}

const API_BASE_URL = "https://www.thecocktaildb.com/api/json/v1/1";

export async function getCocktailById(id: string): Promise<Cocktail | null> {
    const res = await fetch(`${API_BASE_URL}/lookup.php?i=${id}`);
    const data = await res.json();
    return data.drinks ? data.drinks[0] : null;
}

export async function searchCocktails(name: string): Promise<Cocktail[]> {
    const res = await fetch(`${API_BASE_URL}/search.php?s=${name}`);
    const data = await res.json();
    return data.drinks || [];
}

export async function getCategories(): Promise<Category[]> {
    const res = await fetch(`${API_BASE_URL}/list.php?c=list`);
    const data = await res.json();
    return data.drinks || [];
}

export async function filterByCategory(category: string): Promise<Partial<Cocktail>[]> {
    const res = await fetch(`${API_BASE_URL}/filter.php?c=${encodeURIComponent(category)}`);
    const data = await res.json();
    return data.drinks || [];
}

export async function getRandomCocktail(): Promise<Cocktail | null> {
    const res = await fetch(`${API_BASE_URL}/random.php`, { next: { revalidate: 3600 } });
    const data = await res.json();
    return data.drinks ? data.drinks[0] : null;
}
