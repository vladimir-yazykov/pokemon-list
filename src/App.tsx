import { useEffect, useState } from "react";
import "./App.css";

const url = import.meta.env.VITE_BASE_URL;

type Pokemon = {
  name: string;
  url: string;
};

type PokemonResponse = {
  count: number;
  next: string;
  previous: string | null;
  results: Pokemon[];
};

// 1. Выполняется App
// 2. App в return возвращает ul без li,
// то есть data на этот момент - пустой массив. В итоге будет <ul></ul>
// 3. React, получив данные return из App, отображает их на странице
// То есть он отобразит изначально <ul></li>
// 4. React оповещает, что App прикрепился к странице (mount)
// То есть; то, что выдал компонент App появилось на странице
// 5. Срабатывает useEffect в App, тк компонент прикрепился (mounted)
// 6. useEffect выполняет функцию в первом аргументе
// 7. fetch запрашивает данные по адресу url, затем преобразует в json
// 8. Сохраняем в состояние данные из json в свойстве .results
// 9. Так как состояние поменялось, React должен обновить все
// компоненты с изменённым состоянием внутри. То есть нужно
// Заново вызывать функцию-компонент
// 10. useState возвращает в data уже не пустой массив, как в начале,
// а данные, которые мы сохранили в п.8
// 11. App снова возвращает результат в return, но на этот раз
// со списком li, так как у нас обновился массив покменов data
// 12. Так как компонент уже прикреплён к странице, mounted
// не вызывается. Следовательно, повторно функция в useEffect
// тоже не будет вызвана

function App() {
  const [data, setData] = useState<Pokemon[]>([]);

  useEffect(() => {
    fetch(url)
      .then((response) => response.json())
      .then((data: PokemonResponse) => {
        setData(data.results);
      });
  }, []);

  return (
    <ul>
      {data.map((item) => (
        <li key={item.name}>{item.name}</li>
      ))}
    </ul>
  );
}

export default App;
