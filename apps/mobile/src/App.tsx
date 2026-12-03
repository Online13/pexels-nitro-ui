import { Text } from "nitro-ui-renderer";
import { Scaffold } from "./components/Scaffold";

export function App() {
  return (
    <Scaffold layout={{ alignItems: "center", justifyContent: "center" }}>
      <Text fontSize={17}>Pexel Nitro UI</Text>
    </Scaffold>
  );
}
