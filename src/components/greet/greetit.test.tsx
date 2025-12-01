import { render, screen } from "@testing-library/react";
import GreetIt from "./greetit";

it("Greet renders correctly", () => {
  render(<GreetIt />);
  const textElement = screen.getByText("Hello");
  expect(textElement).toBeInTheDocument();
});

it("Greet renders with a name", () => {
  render(<GreetIt name="Shaybah" />);
  const textElement = screen.getByText("Hello Shaybah");
  expect(textElement).toBeInTheDocument();
});

// it.only("Greet renders with a name", () => {
//   render(<GreetIt name="Shaybah" />);
//   const textElement = screen.getByText("Hello Shaybah");
//   expect(textElement).toBeInTheDocument();
// });

// it.skip("Greet renders with a name", () => {
//   render(<GreetIt name="Shaybah" />);
//   const textElement = screen.getByText("Hello Shaybah");
//   expect(textElement).toBeInTheDocument();
// });

describe("Greet", () => {
  it("renders correctly", () => {
    render(<GreetIt />);
    const textElement = screen.getByText("Hello");
    expect(textElement).toBeInTheDocument();
  });

  it("renders with a name", () => {
    render(<GreetIt name="Shaybah" />);
    const textElement = screen.getByText("Hello Shaybah");
    expect(textElement).toBeInTheDocument();
  });
});

// describe.skip("Greet", () => {
//   it("renders correctly", () => {
//     render(<GreetIt />);
//     const textElement = screen.getByText("Hello");
//     expect(textElement).toBeInTheDocument();
//   });

//   it("renders with a name", () => {
//     render(<GreetIt name="Shaybah" />);
//     const textElement = screen.getByText("Hello Shaybah");
//     expect(textElement).toBeInTheDocument();
//   });
// });

// describe.only("Greet", () => {
//   it("renders correctly", () => {
//     render(<GreetIt />);
//     const textElement = screen.getByText("Hello");
//     expect(textElement).toBeInTheDocument();
//   });

//   it("renders with a name", () => {
//     render(<GreetIt name="Shaybah" />);
//     const textElement = screen.getByText("Hello Shaybah");
//     expect(textElement).toBeInTheDocument();
//   });
// });

describe("Mother-Greet", () => {
  it("renders correctly", () => {
    render(<GreetIt />);
    const textElement = screen.getByText("Hello");
    expect(textElement).toBeInTheDocument();
  });

  describe("Nested", () => {
    it("renders with a name", () => {
      render(<GreetIt name="Shaybah" />);
      const textElement = screen.getByText("Hello Shaybah");
      expect(textElement).toBeInTheDocument();
    });
  });
});

describe("Mother", () => {
  it("renders correctly", () => {
    render(<GreetIt />);
    const textElement = screen.getByText("Hello");
    expect(textElement).toBeInTheDocument();
  });

  describe("Pikin", () => {
    it("renders with a name", () => {
      render(<GreetIt name="Shaybah" />);
      const textElement = screen.getByText("Hello Shaybah");
      expect(textElement).toBeInTheDocument();
    });
  });
});
