import Child from "./components/Child";
import useAppStore from "./store/useAppStore";

function App() {
  const count = useAppStore((state) => state.count);
  const increment = useAppStore((state) => state.increment);
  const getCount = useAppStore((state) => state.getCount);
  const doubleCount = useAppStore((state) => state.doubleCount);

  // const { count, increment, doubleCount, getCount } = useAppStore();

  return (
    <div>
      <p>{count}</p>
      <button onClick={increment}>increment</button>
      <button onClick={doubleCount}>double</button>
      <button onClick={getCount}>getCount</button>

      <br />
      <br />
      <br />

      <Child />
    </div>
  );
}

export default App;
