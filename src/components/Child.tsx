import useAppStore from "../store/useAppStore";

export default function Child() {
  const username = useAppStore((state) => state.username);
  const addUsername = useAppStore((state) => state.addUsername);

  //   const { username, addUsername } = useAppStore();

  return (
    <div>
      Child
      <p>{username}</p>
      <button onClick={addUsername}>increment</button>
    </div>
  );
}
