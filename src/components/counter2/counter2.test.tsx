import { render, screen } from "@testing-library/react";
import user from "@testing-library/user-event";
import Counter2 from "./conter2";


describe('Counter', () => {

test("renders a count of 3", async () => {
  //create an instance of user event
  user.setup();
  render(<Counter2 />);
  const incrementBtn = screen.getByRole("button", {
    name: "+",
  });
  await user.click(incrementBtn);
  await user.click(incrementBtn);
  await user.click(incrementBtn);

  const countElement = screen.getByRole("heading");
  expect(countElement).toHaveTextContent("3");
});

test("renders a count of n", async () => {
  //create an instance of user event
  user.setup();
  render(<Counter2 />);
  const incrementBtn = screen.getByRole("button", {
    name: "+",
  });

  let n = 10;
  for (let i = 0; i < 10; i++) {
     await user.click(incrementBtn);
  }
 
  const countElement = screen.getByRole("heading");
  expect(countElement).toHaveTextContent("10");
});

test('renders a count of 30 after clicking the set button', async () => {
    user.setup();
    render(<Counter2/>);
    const amountInput = screen.getByRole('spinbutton');
    await user.type(amountInput, '30')
    expect(amountInput).toHaveValue(30)
    const setBtn = screen.getByRole('button', {
        name: 'Set'
    })
    await user.click(setBtn);
    const countElement = screen.getByRole('heading')
    expect(countElement).toHaveTextContent('30')
})
test('elements are focused in the right order', async () => {
  user.setup();
  render(<Counter2/>)
  const amountInput = screen.getByRole("spinbutton");
  const setBtn = screen.getByRole('button', {name: 'Set'});
  const incrementBtn = screen.getByRole('button', {name: '+'})
  await user.tab()
  expect(incrementBtn).toHaveFocus()
  await user.tab()
  expect(amountInput).toHaveFocus()
  await user.tab()
  expect(setBtn).toHaveFocus()
})
})