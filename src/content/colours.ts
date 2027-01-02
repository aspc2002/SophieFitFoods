/**
 * HOUSE RULE: which foods belong to which colour
 *   Carbohydrates: yoghurt, milk, lentils, chickpeas and every kind of bean
 *   Healthy fats: every cheese except cottage cheese, plus olive oil, avocado, nuts, seeds and olives
 *   Protein: cottage cheese, fish, eggs, meat and tofu
 * Keep to this in all copy and in the `colours` of every recipe.
 */
export type ColourKey = "carbs" | "vegetables" | "fats" | "protein";

export interface FoodColour {
  key: ColourKey;
  colour: string;
  name: string;
  /** Short name used on small labels. */
  short: string;
  summary: string;
  examples: string[];
  lead: string;
  sections: { title: string; text: string }[];
  foods: { name: string; note: string; photo: string; alt: string }[];
  tip: string;
}

export const colours: FoodColour[] = [
  {
    key: "carbs",
    colour: "Orange",
    name: "Carbohydrates",
    short: "Carbs",
    summary: "Your body’s main source of energy, and a valuable source of fibre when you choose well.",
    examples: ["Oats", "Potatoes", "Brown rice", "Wholegrain bread", "Fruit", "Yoghurt and milk", "Beans and lentils"],
    lead: "Carbohydrates are not the enemy. It’s about how much you have. In the right amount for you, they fuel your day and bring real satisfaction to a meal.",
    sections: [
      {
        title: "What they are",
        text: "Carbohydrates are the starches, sugars and fibre found in foods such as grains, potatoes, fruit, beans, lentils, yoghurt and milk. They are a whole family of foods, and they are not all alike.",
      },
      {
        title: "Why your body needs them",
        text: "Your body breaks starches and sugars down into glucose, which is a main source of fuel for your muscles and your brain. Fibre does a different job: most of it isn’t digested, and it helps to keep your gut working well.",
      },
      {
        title: "Wholegrains and fibre",
        text: "Wholegrains keep the parts of the grain where most of the fibre and many of the nutrients are found. Look for the word “whole” near the top of the ingredients: wholemeal bread, brown rice, oats, rye, wholewheat pasta. Potatoes with their skins on, beans and whole fruit count too.",
      },
      {
        title: "Yoghurt, milk, beans and lentils",
        text: "It surprises many people, but these belong here too. Milk and yoghurt contain a natural sugar called lactose, and beans, chickpeas and lentils are rich in starch and fibre. They also provide some protein. On Sophie’s plate we count them as orange, so their carbohydrates don’t go unnoticed.",
      },
      {
        title: "It’s about how much",
        text: "A little rice and a big bowl of rice are the same food, but very different amounts of carbohydrate. You don’t have to do the sums, though. In her Diet Planner, Sophie counts the carbs for you.",
      },
      {
        title: "How to include them",
        text: "Start with the carbohydrate you enjoy, then build around it. Add plenty of vegetables, some protein and a little healthy fat. Eaten together, they make a meal that is more varied and usually keeps you satisfied for longer.",
      },
      {
        title: "Do you have to cut them out to manage your weight?",
        text: "Not automatically. Weight is shaped by your overall eating pattern, your portions, how active you are and your own body. Total energy still matters. For many people, choosing better carbohydrates in portions that suit them is easier to keep up than banning them.",
      },
    ],
    foods: [
      { name: "Wholegrain bread", note: "Look for wholemeal, rye or seeded loaves.", photo: "bread", alt: "A rustic loaf of bread, sliced to show the crumb" },
      { name: "Potatoes", note: "Keep the skins on for extra fibre.", photo: "potatoes", alt: "Golden roast hasselback potatoes with thyme" },
      { name: "Sweet potatoes", note: "Naturally sweet and lovely roasted.", photo: "sweet-potatoes", alt: "Roasted sweet potato rounds topped with chopped pecans" },
      { name: "Oats", note: "In porridge, muesli or granola.", photo: "oats", alt: "A glass jar of toasted oats and nuts" },
      { name: "Brown rice", note: "A wholegrain with a nutty taste.", photo: "broccoli-brown-rice", alt: "Brown rice with broccoli in a dark bowl" },
      { name: "Chickpeas and beans", note: "Starch and plenty of fibre.", photo: "chickpeas", alt: "Cooked chickpeas in a sieve" },
      { name: "Lentils", note: "Good in soups, salads and stews.", photo: "lentils", alt: "Green lentils with goat’s cheese and mint" },
      { name: "Yoghurt and milk", note: "Choose plain, with no added sugar.", photo: "yoghurt-jar", alt: "A glass jar of plain yoghurt beside two spoons" },
    ],
    tip: "At your next meal, look for the orange foods on your plate. Then add some vegetables, protein and a little healthy fat around them.",
  },
  {
    key: "vegetables",
    colour: "Green",
    name: "Vegetables",
    short: "Veg",
    summary: "Colour, crunch, fibre and a wide range of vitamins and minerals.",
    examples: ["Broccoli", "Spinach", "Carrots", "Peppers", "Courgettes", "Tomatoes"],
    lead: "Green stands for every vegetable, whatever its real colour. This is the part of the plate where you can be generous.",
    sections: [
      {
        title: "Why they matter",
        text: "Vegetables add volume, flavour and texture to a meal, and most are low in energy for the space they take up. Eating plenty of them is one of the most consistent pieces of healthy eating advice there is.",
      },
      {
        title: "Fibre",
        text: "Vegetables are a useful source of fibre, which supports normal digestion. Many adults eat less fibre than recommended, so an extra handful at each meal is worthwhile. If you are increasing it, go gradually and drink enough water.",
      },
      {
        title: "Vitamins and minerals",
        text: "Different vegetables offer different things. Leafy greens provide folate and vitamin K, peppers are rich in vitamin C, and orange vegetables contain beta-carotene, which your body turns into vitamin A.",
      },
      {
        title: "Variety and colour",
        text: "No single vegetable does everything. Mixing colours through the week is a simple way to get a broader range of nutrients, and it makes the plate look good too.",
      },
    ],
    foods: [
      { name: "Carrots", note: "Raw, roasted or grated into a salad.", photo: "carrots", alt: "A bunch of fresh carrots with their green tops" },
      { name: "Tenderstem broccoli", note: "Steam until just tender.", photo: "broccoli", alt: "Bright green tenderstem broccoli in a colander" },
      { name: "Dark leafy greens", note: "Kale, chard, spinach, cabbage.", photo: "kale", alt: "A bunch of dark green cavolo nero kale" },
      { name: "Artichokes", note: "Fresh in season, or from a jar.", photo: "artichokes", alt: "Fresh globe artichokes on a wooden table" },
    ],
    tip: "Frozen and tinned vegetables count. Keep a bag of peas or spinach in the freezer for busy evenings.",
  },
  {
    key: "fats",
    colour: "Yellow",
    name: "Healthy fats",
    short: "Fats",
    summary: "Flavour, satisfaction and help absorbing certain vitamins. A little goes a long way.",
    examples: ["Olive oil", "Avocado", "Almonds", "Walnuts", "Seeds", "Olives", "Cheese"],
    lead: "Fat has had its share of bad press as well. Your body needs some of it, and the type you choose makes a difference.",
    sections: [
      {
        title: "Why your body needs fat",
        text: "Fat helps your body absorb vitamins A, D, E and K. It also provides essential fatty acids that your body can’t make for itself, and it carries flavour, which is a good part of what makes food enjoyable.",
      },
      {
        title: "Unsaturated fats",
        text: "These are found mostly in plants and oily fish. Health guidelines recommend choosing them in place of some of the saturated fat in foods such as butter, pastries and fatty meat, as this helps to maintain healthy cholesterol levels.",
      },
      {
        title: "Olive oil",
        text: "Use it for dressings, for roasting vegetables and for gentle frying. It is a staple of traditional Mediterranean cooking for good reason: it makes vegetables taste wonderful.",
      },
      {
        title: "Avocado, nuts and seeds",
        text: "These bring unsaturated fat along with fibre. Nuts and seeds also add some protein and plenty of crunch. Choose unsalted ones most of the time.",
      },
      {
        title: "Cheese",
        text: "Cheese belongs here because much of its energy comes from fat. It also brings calcium and some protein. Quite a lot of that fat is saturated, so a small piece or a light crumble is plenty. Cottage cheese is the exception. It is usually much lower in fat, so you’ll find it with the proteins.",
      },
      {
        title: "Portion awareness",
        text: "All fats are high in energy, including the healthy ones. There is no need to count every almond, but it helps to drizzle rather than pour, and to enjoy a small handful rather than the bag.",
      },
    ],
    foods: [
      { name: "Nuts", note: "A small handful of almonds or walnuts.", photo: "almonds", alt: "A jar of whole almonds beside a bowl of almond and mint pesto" },
      { name: "Olives and olive oil", note: "Full of flavour. A little goes a long way.", photo: "olives", alt: "Green olives marinated in oil" },
      { name: "Avocado", note: "Sliced, smashed or in a salad.", photo: "avocado-peas", alt: "Avocado and pea salad topped with pistachios" },
      { name: "Cheese", note: "Feta, goat’s cheese or a little hard cheese.", photo: "chickpea-feta-bowl", alt: "Crumbled feta over a salad of chickpeas, rocket and pine nuts" },
    ],
    tip: "Finish a plate of vegetables with a teaspoon of good olive oil and a squeeze of lemon.",
  },
  {
    key: "protein",
    colour: "Blue",
    name: "Protein",
    short: "Protein",
    summary: "The building blocks for muscle, and especially worth thinking about as we get older.",
    examples: ["Fish", "Eggs", "Chicken", "Meat", "Cottage cheese", "Tofu"],
    lead: "Protein supports the muscles that carry you through life. It doesn’t have to mean steak, shakes or complicated sums.",
    sections: [
      {
        title: "Why protein matters",
        text: "Your body uses protein to build and repair tissue, including muscle, skin and bone. It also helps a meal to feel satisfying.",
      },
      {
        title: "Looking after muscle",
        text: "We gradually lose muscle as we age. Eating enough protein helps to maintain it, and it works best alongside movement that challenges your muscles, such as lifting weights, climbing stairs or carrying the shopping.",
      },
      {
        title: "Recovery",
        text: "After exercise, or simply a busy day on your feet, protein provides the materials your muscles use to repair themselves. Including some at each meal is a simple habit to aim for.",
      },
      {
        title: "Plenty of sources to choose from",
        text: "Fish, eggs, chicken, meat, cottage cheese and tofu are all good sources. Oily fish such as salmon and sardines also provide omega-3 fats.",
      },
    ],
    foods: [
      { name: "Fish", note: "Include an oily one, such as salmon.", photo: "salmon-avocado", alt: "Pieces of cooked salmon with lettuce and avocado" },
      { name: "Eggs", note: "Quick, affordable and versatile.", photo: "eggs", alt: "A box of fresh eggs" },
      { name: "Chicken", note: "Grilled, roasted or in a tray bake.", photo: "spiced-chicken-bowl", alt: "Spiced grilled chicken strips on green salad leaves" },
      { name: "Cottage cheese", note: "Mild, creamy and ready to eat.", photo: "cottage-cheese-blackberries", alt: "A bowl of cottage cheese with blackberries and cashew nuts" },
    ],
    tip: "Look at your breakfast first. It is often the meal with the least protein, and eggs or cottage cheese are easy to add.",
  },
];

export const colourByKey = Object.fromEntries(colours.map((c) => [c.key, c])) as Record<ColourKey, FoodColour>;

export const plateNote =
  "The four-colour plate is a visual guide to help you think about variety. It isn’t a prescribed ratio, and equal quarters won’t be right for everyone. Your own balance depends on your appetite, activity, health and preferences.";
