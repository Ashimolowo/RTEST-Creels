import { GreetProps } from "./greet.types";

const GreetIt = (props: GreetProps) => {
  return <div>Hello {props.name}</div>;
};

export default GreetIt;
