export const DICTIONARY: Record<string, string> = {
    // Categories
    "Ordinary Drink": "通常ドリンク",
    "Cocktail": "カクテル",
    "Shake": "シェイク",
    "Other / Unknown": "その他",
    "Cocoa": "ココア",
    "Shot": "ショット",
    "Coffee / Tea": "コーヒー・ティー",
    "Homemade Liqueur": "自家製リキュール",
    "Punch / Party Drink": "パンチ・パーティードリンク",
    "Beer": "ビール",
    "Soft Drink": "ソフトドリンク",

    // Alcoholic
    "Alcoholic": "アルコールあり",
    "Non alcoholic": "ノンアルコール",
    "Optional alcohol": "アルコール選択可",

    // Glass
    "Highball glass": "ハイボールグラス",
    "Cocktail glass": "カクテルグラス",
    "Old-fashioned glass": "オールドファッションドグラス",
    "Whiskey sour glass": "ウィスキーサワーグラス",
    "Champagne flute": "シャンパンフルート",
    "Collins glass": "コリンズグラス",
    "Pousse cafe glass": "プースカフェグラス",
    "Hot drink mug": "ホットドリンクマグ",
    "Hurricane glass": "ハリケーングラス",
    "Irish coffee cup": "アイリッシュコーヒーカップ",
    "Punch bowl": "パンチボウル",
    "Pitcher": "ピッチャー",
    "Pint glass": "パイントグラス",
    "Copper Mug": "カッパーマグ",
    "Wine Glass": "ワイングラス",
    "Beer mug": "ビールジョッキ",
    "Margarita/Coupette glass": "マルガリータグラス",
    "Beer pilsner": "ピルスナーグラス",
    "Beer glass": "ビールグラス",
    "Parfait glass": "パフェグラス",
    "Mason jar": "メイソンジャー",
    "Margarita glass": "マルガリータグラス",
    "Martini Glass": "マティーニグラス",
    "Balloon Glass": "バルーングラス",
    "Coupe Glass": "クープグラス",

    // UI Labels
    "Home": "ホーム",
    "Categories": "カテゴリー",
    "Search": "検索",
    "Search Results": "検索結果",
    "Featured": "注目のカクテル",
    "Popular Spirits": "人気のスピリッツ",
    "Ingredients": "材料",
    "Instructions": "作り方",
    "Back to Home": "ホームに戻る",
    "View Recipe": "レシピを見る",
    "Cocktail of the Day": "今日のおすすめ",
    "Editor's Choice": "編集部のおすすめ",
    "No results found": "結果が見つかりませんでした",
    "Found": "件見つかりました",
    "Please enter a search term": "検索ワードを入力してください",
};

export function t(key: string): string {
    return DICTIONARY[key] || key;
}

// Simple mapping for common ingredients
export const INGREDIENT_MAP: Record<string, string> = {
    "Vodka": "ウォッカ",
    "Gin": "ジン",
    "Rum": "ラム",
    "Tequila": "テキーラ",
    "Whiskey": "ウィスキー",
    "Bourbon": "バーボン",
    "Scotch": "スコッチ",
    "Brandy": "ブランデー",
    "Light rum": "ライトラム",
    "Dark rum": "ダークラム",
    "Lemon juice": "レモンジュース",
    "Lime juice": "ライムジュース",
    "Sugar syrup": "シュガーシロップ",
    "Orange juice": "オレンジジュース",
    "Dry Vermouth": "ドライベルモット",
    "Sweet Vermouth": "スウィートベルモット",
    "Triple sec": "トリプルセック",
    "Cointreau": "コアントロー",
    "Campari": "カンパリ",
    "Angostura bitters": "アンゴスチュラビターズ",
    "Soda water": "炭酸水",
    "Club soda": "クラブソーダ",
    "Ginger ale": "ジンジャーエール",
    "Ginger beer": "ジンジャービア",
    "Cola": "コーラ",
    "Tonic water": "トニックウォーター",
    "Egg white": "卵白",
    "Mint": "ミント",
    "Sugar": "砂糖",
    "Ice": "氷",
    "Grenadine": "グレナデンシロップ",
};

export function translateIngredient(name: string): string {
    return INGREDIENT_MAP[name] || name;
}
