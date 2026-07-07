const API_URL = 'https://www.themealdb.com/api/json/v1/1/filter.php?a=Chile';

export async function fetchPlatosChilenos() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Error de red: ${response.status}`);
  }
  const data = await response.json();
  if (!data.meals) {
    throw new Error('No se encontraron platos chilenos');
  }
  return data.meals.map((meal) => ({
    idMeal: meal.idMeal,
    strMeal: meal.strMeal,
    strMealThumb: meal.strMealThumb,
    precio: 0,
    disponible: true,
  }));
}
