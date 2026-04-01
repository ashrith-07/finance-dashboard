export const CATEGORY_COLORS = {
  Food:          '#f59e0b',
  Transport:     '#3b82f6',
  Shopping:      '#8b5cf6',
  Utilities:     '#06b6d4',
  Health:        '#f43f5e',
  Entertainment: '#ec4899',
  Rent:          '#ef4444',
  Salary:        '#10b981',
  Freelance:     '#34d399',
  Investment:    '#60a5fa',
};

export const CATEGORY_EMOJI = {
  Food:'🍜', Transport:'🚇', Shopping:'🛍️', Utilities:'⚡',
  Health:'💊', Entertainment:'🎬', Rent:'🏠', Salary:'💼',
  Freelance:'💻', Investment:'📈',
};

export const tagClass = (cat) => {
  const map = { 
    Food:'tag-food', Transport:'tag-transport', Utilities:'tag-utilities', Salary:'tag-salary',
    Shopping:'tag-shopping', Health:'tag-health', Entertainment:'tag-entertainment', Freelance:'tag-freelance',
    Rent:'tag-rent', Investment:'tag-investment' 
  };
  return map[cat] || '';
};
