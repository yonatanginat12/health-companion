export interface Meal {
  name: string
  items: string[]
  kcal: number
  emoji: string
  highlight: string // key nutrient / benefit
}

export interface DayMeals {
  breakfast: Meal
  lunch: Meal
  dinner: Meal
}

export const MEAL_PLAN: DayMeals[] = [
  // Day 0
  {
    breakfast: {
      name: 'Greek Yogurt Bowl',
      items: ['Full-fat Greek yogurt', 'Wild blueberries', 'Walnuts', 'Raw honey drizzle'],
      kcal: 320,
      emoji: '🫐',
      highlight: '22g protein',
    },
    lunch: {
      name: 'Grilled Chicken Salad',
      items: ['Grilled chicken breast', 'Romaine + cucumber', 'Cherry tomatoes', 'Feta crumbles', 'Olive oil & lemon'],
      kcal: 450,
      emoji: '🥗',
      highlight: 'Cholesterol-friendly fats',
    },
    dinner: {
      name: 'Baked Salmon & Quinoa',
      items: ['Atlantic salmon fillet', 'Herbed quinoa', 'Roasted asparagus', 'Lemon-dill drizzle'],
      kcal: 580,
      emoji: '🐟',
      highlight: 'Omega-3 powerhouse',
    },
  },
  // Day 1
  {
    breakfast: {
      name: 'Avocado Egg Toast',
      items: ['Whole grain sourdough', 'Ripe avocado', 'Poached egg', 'Chili flakes', 'Microgreens'],
      kcal: 380,
      emoji: '🥑',
      highlight: 'Healthy monounsaturated fats',
    },
    lunch: {
      name: 'Hummus & Mezze Bowl',
      items: ['Creamy hummus', 'Whole grain pita', 'Kalamata olives', 'Roasted red peppers', 'Tabbouleh'],
      kcal: 420,
      emoji: '🫘',
      highlight: 'High fibre + plant protein',
    },
    dinner: {
      name: 'Lamb Meatballs Pasta',
      items: ['Lean lamb meatballs', 'San Marzano tomato sauce', 'Whole grain pasta (80g)','Fresh basil', 'Parmesan shave'],
      kcal: 560,
      emoji: '🍝',
      highlight: 'Iron-rich lean protein',
    },
  },
  // Day 2
  {
    breakfast: {
      name: 'Overnight Oats',
      items: ['Rolled oats', 'Chia seeds', 'Sliced almonds', 'Mixed berries', 'Unsweetened almond milk'],
      kcal: 340,
      emoji: '🌾',
      highlight: 'Beta-glucan lowers LDL',
    },
    lunch: {
      name: 'Red Lentil Soup',
      items: ['Red lentils', 'Spinach', 'Cumin & coriander', 'Whole grain roll', 'Side salad'],
      kcal: 480,
      emoji: '🍲',
      highlight: 'Soluble fibre + folate',
    },
    dinner: {
      name: 'Sea Bass & Couscous',
      items: ['Grilled sea bass', 'Pearl couscous with herbs', 'Roasted zucchini & eggplant', 'Tzatziki dollop'],
      kcal: 520,
      emoji: '🐠',
      highlight: 'Lean protein + complex carbs',
    },
  },
  // Day 3
  {
    breakfast: {
      name: 'Shakshuka',
      items: ['2 eggs poached in tomato sauce', 'Whole grain pita', 'Fresh herbs', 'Harissa (optional)'],
      kcal: 360,
      emoji: '🍳',
      highlight: 'Lycopene + complete protein',
    },
    lunch: {
      name: 'Chickpea & Spinach Stew',
      items: ['Chickpeas', 'Baby spinach', 'Diced tomatoes', 'Turmeric + cumin', 'Brown rice (½ cup)'],
      kcal: 440,
      emoji: '🫘',
      highlight: 'Blood sugar stabilising',
    },
    dinner: {
      name: 'Turkey Kofta Plate',
      items: ['Grilled turkey kofta', 'Roasted eggplant', 'Greek yogurt sauce', 'Warm flatbread', 'Cucumber salad'],
      kcal: 590,
      emoji: '🥙',
      highlight: 'High protein, low saturated fat',
    },
  },
  // Day 4
  {
    breakfast: {
      name: 'Almond Butter Toast',
      items: ['Whole grain toast', 'Almond butter', 'Banana slices', 'Hemp seeds', 'Cinnamon'],
      kcal: 350,
      emoji: '🍌',
      highlight: 'Magnesium + potassium',
    },
    lunch: {
      name: 'Shrimp Greek Salad',
      items: ['Grilled shrimp', 'Heirloom tomatoes', 'Cucumber', 'Red onion', 'Feta', 'Olive oil'],
      kcal: 410,
      emoji: '🦐',
      highlight: 'Low-calorie complete protein',
    },
    dinner: {
      name: 'Moroccan Vegetable Tagine',
      items: ['Chickpeas + butternut squash', 'Spiced couscous', 'Preserved lemon', 'Harissa yogurt'],
      kcal: 500,
      emoji: '🫕',
      highlight: 'Plant-based anti-inflammatory',
    },
  },
  // Day 5
  {
    breakfast: {
      name: 'Green Smoothie Bowl',
      items: ['Spinach + frozen banana', 'Chia seeds', 'Granola topping', 'Kiwi slices', 'Coconut flakes'],
      kcal: 330,
      emoji: '🥝',
      highlight: 'Phytonutrients + fibre',
    },
    lunch: {
      name: 'Bulgur-Stuffed Peppers',
      items: ['Bell peppers', 'Bulgur wheat', 'Diced tomatoes', 'Pine nuts', 'Fresh mint & parsley'],
      kcal: 470,
      emoji: '🫑',
      highlight: 'Vitamin C + complex carbs',
    },
    dinner: {
      name: 'Grilled Tuna & Caponata',
      items: ['Seared tuna steak', 'Sicilian caponata (eggplant)', 'Crusty sourdough (1 slice)', 'Olive oil drizzle'],
      kcal: 570,
      emoji: '🐡',
      highlight: 'EPA/DHA omega-3s',
    },
  },
  // Day 6
  {
    breakfast: {
      name: 'Mediterranean Omelette',
      items: ['3-egg omelette', 'Crumbled feta', 'Sun-dried tomatoes', 'Fresh oregano', 'Whole grain toast'],
      kcal: 380,
      emoji: '🥚',
      highlight: 'Choline + B vitamins',
    },
    lunch: {
      name: 'Falafel Wrap',
      items: ['Baked falafel', 'Whole wheat wrap', 'Hummus spread', 'Tabbouleh', 'Pickled turnips'],
      kcal: 460,
      emoji: '🧆',
      highlight: 'Plant protein + prebiotics',
    },
    dinner: {
      name: 'Lemon-Olive Chicken',
      items: ['Slow-roasted chicken thighs', 'Castelvetrano olives', 'Baby potatoes', 'Preserved lemon', 'Fresh thyme'],
      kcal: 600,
      emoji: '🍋',
      highlight: 'Heart-healthy Mediterranean fats',
    },
  },
]

export interface ExerciseDay {
  type: 'walk' | 'strength' | 'hiit' | 'rest'
  title: string
  subtitle: string
  duration: string
  intensity: string
  details: string[]
  emoji: string
}

export const EXERCISE_ROTATION: ExerciseDay[] = [
  {
    type: 'walk',
    title: 'Brisk Morning Walk',
    subtitle: 'Zone 2 Cardio',
    duration: '30 min',
    intensity: '110–130 bpm',
    details: ['Moderate pace — you can hold a conversation', 'Best done before breakfast or after dinner', 'Aim for 3,500+ steps on this walk'],
    emoji: '🚶',
  },
  {
    type: 'strength',
    title: 'Full-Body Strength',
    subtitle: 'Resistance Training',
    duration: '35 min',
    intensity: 'Moderate effort',
    details: ['3 × 12 squats', '3 × 10 dumbbell rows', '3 × 12 chest press', '3 × 10 reverse lunges', '2 min rest between sets'],
    emoji: '💪',
  },
  {
    type: 'walk',
    title: 'Brisk Morning Walk',
    subtitle: 'Zone 2 Cardio',
    duration: '30 min',
    intensity: '110–130 bpm',
    details: ['Moderate pace — you can hold a conversation', 'Focus on steady breathing', 'Optional: listen to a podcast'],
    emoji: '🚶',
  },
  {
    type: 'walk',
    title: 'Brisk Morning Walk',
    subtitle: 'Zone 2 Cardio',
    duration: '30 min',
    intensity: '110–130 bpm',
    details: ['Moderate pace — you can hold a conversation', 'Try a new route to stay motivated', 'Aim to build to 45 min by month 3'],
    emoji: '🚶',
  },
  {
    type: 'strength',
    title: 'Full-Body Strength',
    subtitle: 'Resistance Training',
    duration: '35 min',
    intensity: 'Moderate effort',
    details: ['3 × 12 goblet squats', '3 × 10 single-arm rows', '3 × 12 push-ups', '3 × 15 glute bridges', 'Progressive overload every 2 weeks'],
    emoji: '💪',
  },
  {
    type: 'walk',
    title: 'Brisk Morning Walk',
    subtitle: 'Zone 2 Cardio',
    duration: '30 min',
    intensity: '110–130 bpm',
    details: ['Moderate pace — you can hold a conversation', 'Great for post-work decompression', 'Aim for evening walk after dinner'],
    emoji: '🚶',
  },
  {
    type: 'rest',
    title: 'Active Recovery',
    subtitle: 'Rest Day',
    duration: '10–15 min',
    intensity: 'Very low effort',
    details: ['Light stretching or yoga', 'Focus on mobility and flexibility', 'Let your muscles recover and rebuild'],
    emoji: '🧘',
  },
]

// HIIT variant added from month 3+ on day 2
export const HIIT_DAY: ExerciseDay = {
  type: 'hiit',
  title: 'HIIT Session',
  subtitle: 'High-Intensity Intervals',
  duration: '20 min',
  intensity: '145–165 bpm',
  details: ['10 rounds: 30s work / 30s rest', 'Exercises: burpees, jump squats, mountain climbers', 'Finisher: 1-min plank hold'],
  emoji: '⚡',
}
