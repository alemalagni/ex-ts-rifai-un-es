import './style.css'

async function fetchJson(url: string): Promise<any> {
  const response = await fetch(url);
  const obj = await response.json();
  return obj;
}

const getChefBirthday = async (id: number) => {
  try {
    const recipe = await fetchJson(`https://dummyjson.com/recipes/${id}`);
    const userId = await fetchJson(`https://dummyjson.com/users/${recipe.userId}`);
    console.log('Data di nascita dello chef:', userId.birthDate);
  } catch (error) {
    console.error(error)
  }
}

// TEST
getChefBirthday(10)

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>

  </div>
`
