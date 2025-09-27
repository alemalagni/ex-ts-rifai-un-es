import './style.css'

async function fetchJson(url: string): Promise<any> {
  const response = await fetch(url);
  const obj = await response.json();
  return obj;
}

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>

  </div>
`
