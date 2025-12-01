import { render, screen } from "@testing-library/react";
import Counter from "./counter";
import user from "@testing-library/user-event";


describe('Counter', () => {
    test('renders counters', () => {
        render(<Counter/>)
        const countElement = screen.getByRole('heading')
        expect(countElement).toBeInTheDocument()

        const incrementBtn = screen.getByRole('button', {
            name: '+'
        })
        expect(incrementBtn).toBeInTheDocument()
    })


    test('renders a count of 0', () => {
        render(<Counter/>)
        const countElement = screen.getByRole("heading");
        expect(countElement).toHaveTextContent("0")
    })

test('renders a count of 1', async () => {
    //create an instance of user event
    user.setup()
     render(<Counter />);
     const incrementBtn = screen.getByRole("button", {
       name: "+",
     });
    await user.click(incrementBtn)
     const countElement = screen.getByRole('heading')
     expect(countElement).toHaveTextContent('1')
})

test("renders a count of 2", async () => {
  //create an instance of user event
  user.setup();
  render(<Counter />);
  const incrementBtn = screen.getByRole("button", {
    name: "+",
  });
  await user.click(incrementBtn);
  await user.click(incrementBtn);

  const countElement = screen.getByRole("heading");
  expect(countElement).toHaveTextContent("2");
});

test("renders a count of n", async () => {
  //create an instance of user event
  user.setup();
  render(<Counter />);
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

})