import { render, screen } from "@testing-library/react";
import { Skills2 } from "./skills2";

describe('Skills2', () => {
    const skills2 = ['HTML', 'CSS', 'JavaScript'];
    
    test('renders correctly', () => {
        render(<Skills2 skills2={skills2}/>)
        const listElement = screen.getByRole("list");
        expect(listElement).toBeInTheDocument();
    })

    test('renders a list of skills', () => {
        render(<Skills2 skills2={skills2}/>)
        const listElements = screen.getAllByRole('listitem');
        expect(listElements).toHaveLength(skills2.length);
    })


    test('renders Login button', () => {
        render(<Skills2 skills2={skills2}/>)
        const loginBtn = screen.getByRole('button', {
            name: 'Login'
        })
    expect(loginBtn).toBeInTheDocument();
    })

    //  test("Start learning button is not rendered", () => {
    //    render(<Skills2 skills2={skills2} />);
    //    const startLearningBtn = screen.getByRole("button", {
    //      name: "Start learning",
    //    });
    //    expect(startLearningBtn).not.toBeInTheDocument();
    //  });
     test("Start learning button is not rendered", () => {
       render(<Skills2 skills2={skills2} />);
       const startLearningBtn = screen.queryByRole("button", {
         name: "Start learning",
       });
       expect(startLearningBtn).not.toBeInTheDocument();
     });
})