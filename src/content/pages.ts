/** Homepage and About page wording. Edit the text between the quotes. */

export const home = {
  hero: {
    title: "Eating well after 40 starts with understanding your plate.",
    text: "Forget unnecessary food rules. Discover how to enjoy carbohydrates, vegetables, healthy fats and protein as part of a balanced approach to feeling good and managing your weight.",
  },
  intro: {
    title: "A fresher way to think about food.",
    paragraphs: [
      "Sophie FitFoods is here to make healthy eating easier to understand, especially after 40. No long lists of forbidden foods, and no guilt about the things you love.",
      "Eating well doesn’t have to mean cutting out entire food groups. It means balance over restriction: a variety of good food, portions that suit you, and habits you can happily keep.",
    ],
  },
  plate: {
    title: "Meet the four-\u2060colour plate.",
    text: "Four colours, four kinds of food. Once you can see them on your plate, putting together a balanced meal becomes much simpler.",
  },
  carbs: {
    title: "Yes, you can eat carbs after 40.",
    paragraphs: [
      "Carbohydrates give you energy, and they can be an important part of a healthy, balanced diet. The useful question isn’t whether to eat them. It’s which ones, how much, and what you eat alongside them.",
      "Carbohydrates alone don’t decide your weight. Your overall eating pattern, portions, activity and individual needs all play a part.",
    ],
    often: {
      title: "Enjoy often",
      subtitle: "Less processed and rich in fibre",
      items: ["Oats and other wholegrains", "Potatoes with their skins", "Sweet potatoes", "Brown or wild rice", "Whole fruit", "Beans and lentils"],
      note: "These arrive with fibre, vitamins and minerals, and they tend to keep you full for longer.",
    },
    sometimes: {
      title: "Enjoy now and then",
      subtitle: "Highly refined",
      items: ["White bread and pastries", "Sugary breakfast cereals", "Biscuits, cakes and sweets", "Sugary drinks"],
      note: "Refining removes much of the fibre, and these foods are easy to eat quickly. There’s room for them, just not at every meal.",
    },
  },
  after40: {
    title: "Why eating well after 40 matters.",
    text: "Our bodies change as we get older, and what we eat can support us through it. There are no miracle foods here, only good habits that add up.",
    topics: [
      { title: "Maintaining muscle", text: "We slowly lose muscle with age. Staying active and eating well both help you hold on to your strength." },
      { title: "Getting enough protein", text: "Include a source of protein at each meal, such as eggs, fish, chicken, yoghurt, beans or tofu." },
      { title: "Fibre and digestion", text: "Wholegrains, vegetables, fruit and pulses help to keep your digestion comfortable and regular." },
      { title: "Steady energy", text: "Regular, balanced meals can help you avoid running on empty and reaching for whatever is closest." },
      { title: "Bone health", text: "Calcium, vitamin D and protein all matter for bones, and so does weight-bearing movement like walking." },
      { title: "A varied diet", text: "Different foods bring different nutrients. Variety covers more ground than any single superfood." },
      { title: "Managing your weight", text: "Small changes you can live with tend to last longer than strict plans you can’t wait to finish." },
    ],
  },
  recipes: {
    title: "Good food, happily balanced.",
    text: "Simple recipes for real kitchens. The little plate on each one shows which of the four colours you’ll find inside.",
    /** Which recipes to feature, by their web address name. */
    featured: ["salmon-herby-yoghurt-sweet-potato", "mediterranean-chickpea-bowl", "greek-yoghurt-blueberry-oat-pots", "sweet-potato-black-bean-chilli"],
  },
  sophie: {
    title: "Hello, I’m Sophie.",
    paragraphs: [
      "I believe good food should make you feel good, both while you’re eating it and long afterwards.",
      "I’d love to help you feel more relaxed about what goes on your plate. That means carbs without the guilt, vegetables you actually look forward to, and simple ideas you’ll want to cook again.",
    ],
  },
  planner: {
    title: "Be first to get Sophie’s Diet Planner.",
    paragraphs: [
      "Something exciting is coming. Sophie’s new Diet Planner is launching in early 2027, designed to make eating well after 40 simpler and more enjoyable.",
      "Join the early-access list and be among the first to hear when it launches.",
    ],
  },
};

/**
 * ABOUT SOPHIE
 * The wording below only expresses the brand's philosophy. It makes no claims about Sophie's life,
 * training or health. Sophie: replace any of it with your own words, and add your story to `story`.
 */
export const about = {
  title: "A little about Sophie.",
  intro:
    "I’m Sophie, and this is my corner of the internet for people who love food, are somewhere past 40, and are tired of being told what they can’t eat.",
  /** Leave as [] until ready. Each entry becomes a paragraph under "My story". */
  story: [] as string[],
  storyPending: "I’m still writing this part, and I want to tell it properly. Come back soon to read my story in my own words.",
  sections: [
    {
      title: "How I approach nutrition",
      paragraphs: [
        "I like to keep things simple. Before I think about numbers, I look at the plate. Is there something for energy? Something green, or red, or orange? Some protein? A little healthy fat to bring it together?",
        "That’s where the four colours come from. They’re a way of seeing a meal at a glance, without weighing your lunch or opening an app.",
      ],
    },
    {
      title: "Why I believe in balance",
      paragraphs: [
        "Strict rules can feel satisfying for a week or two. Then there’s a birthday, a holiday or just a long Tuesday, and suddenly you feel as though you’ve failed.",
        "I would much rather you had a way of eating with room for all of that. One meal doesn’t make or break anything. What you do most of the time is what counts.",
      ],
    },
  ],
  after40: {
    title: "On eating well after 40",
    paragraphs: [
      "This isn’t about chasing the body you had at 25. It’s about feeling strong, having energy for the people and things you love, and enjoying your meals along the way.",
      "It’s a good time to pay attention to protein, fibre and variety. It’s also a good time to let go of a few old diet rules.",
    ],
  },
  carbs: {
    title: "And yes, about those carbs",
    paragraphs: [
      "If I could change one thing about how we talk about food, it would be this. A potato is not a moral failing.",
      "Some carbohydrates do more for you than others, and portions matter, as they do with everything. But bread, rice, oats and fruit can all belong in a balanced way of eating, and I want you to enjoy them.",
    ],
  },
  closing: {
    text: "Start where you are. Add one good thing to your plate today, and we’ll go from there.",
    signature: "Sophie",
  },
};

export const disclaimer = {
  short:
    "Sophie FitFoods shares general educational information about food. It isn’t personalised medical or dietary advice.",
  full: [
    "The content on this website is for general education and inspiration. It isn’t medical advice, a diagnosis or a treatment plan, and it doesn’t replace advice from a doctor, registered dietitian or other qualified health professional who knows you.",
    "Please speak to a health professional before making significant changes to how you eat if you have a medical condition, take medication, are pregnant or breastfeeding, or have or have had an eating disorder.",
    "If you live with diabetes or take medication that affects your blood glucose, changing the amount or type of carbohydrate you eat can affect your levels and your treatment. Talk to your diabetes team first.",
    "Everyone is different. We don’t promise any particular result, including weight loss. Recipes list their ingredients, but always check labels yourself if you have an allergy or intolerance.",
  ],
};
