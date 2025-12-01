import { render, screen } from "@testing-library/react"
import Greet from "./greet"

test('Greet renders correctly', () => {
    render(<Greet/>)
    const textElement = screen.getByText('Hello');
    expect(textElement).toBeInTheDocument()
})

test('Greet renders with a name', () => {
    render(<Greet name = 'Shaybah'/>)
    const textElement = screen.getByText('Hello Shaybah')
    expect(textElement).toBeInTheDocument()
})

// test.only("Greet renders with a name", () => {
//   render(<Greet name="Shaybah" />);
//   const textElement = screen.getByText("Hello Shaybah");
//   expect(textElement).toBeInTheDocument();
// });

// test.skip("Greet renders with a name", () => {
//   render(<Greet name="Shaybah" />);
//   const textElement = screen.getByText("Hello Shaybah");
//   expect(textElement).toBeInTheDocument();
// });


describe('Greet', () => {
    test("renders correctly", () => {
      render(<Greet/>);
      const textElement = screen.getByText("Hello");
      expect(textElement).toBeInTheDocument();
    });

    test("renders with a name", () => {
      render(<Greet name="Shaybah" />);
      const textElement = screen.getByText("Hello Shaybah");
      expect(textElement).toBeInTheDocument();
    });
})


// describe.skip("Greet", () => {
//   test("renders correctly", () => {
//     render(<Greet />);
//     const textElement = screen.getByText("Hello");
//     expect(textElement).toBeInTheDocument();
//   });

//   test("renders with a name", () => {
//     render(<Greet name="Shaybah" />);
//     const textElement = screen.getByText("Hello Shaybah");
//     expect(textElement).toBeInTheDocument();
//   });
// });





// describe.only("Greet", () => {
//   test("renders correctly", () => {
//     render(<Greet />);
//     const textElement = screen.getByText("Hello");
//     expect(textElement).toBeInTheDocument();
//   });

//   test("renders with a name", () => {
//     render(<Greet name="Shaybah" />);
//     const textElement = screen.getByText("Hello Shaybah");
//     expect(textElement).toBeInTheDocument();
//   });
// });



describe("Mother-Greet", () => {
  test("renders correctly", () => {
    render(<Greet />);
    const textElement = screen.getByText("Hello");
    expect(textElement).toBeInTheDocument();
  });

 describe("Nested", () => {
     test("renders with a name", () => {
       render(<Greet name="Shaybah" />);
       const textElement = screen.getByText("Hello Shaybah");
       expect(textElement).toBeInTheDocument();
     });
 })
});

describe("Mother", () => {
  test("renders correctly", () => {
    render(<Greet />);
    const textElement = screen.getByText("Hello");
    expect(textElement).toBeInTheDocument();
  });

  describe("Pikin", () => {
    test("renders with a name", () => {
      render(<Greet name="Shaybah" />);
      const textElement = screen.getByText("Hello Shaybah");
      expect(textElement).toBeInTheDocument();
    });
  });
});