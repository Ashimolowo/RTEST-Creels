import { render, screen, logRoles } from "@testing-library/react";
import { Skills4 } from "./skills4";

describe('Skills4', () => {
    const skills = ['HTML', 'CSS', 'JavaScript'];
    
    test('renders correctly', () => {
        render(<Skills4 skills4={skills}/>)
        const listElement = screen.getByRole("list");
        expect(listElement).toBeInTheDocument();
    })

    test('renders a list of skills', () => {
        render(<Skills4 skills4={skills}/>)
        const listElements = screen.getAllByRole('listitem');
        expect(listElements).toHaveLength(skills.length);
    })


    test('renders Login button', () => {
        render(<Skills4 skills4={skills}/>)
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
       render(<Skills4 skills4={skills} />);
       const startLearningBtn = screen.queryByRole("button", {
         name: "Start learning",
       });
       expect(startLearningBtn).not.toBeInTheDocument();
     });

    //  test('Start learning button is eventually displayed', async () => {
    //     render(<Skills4 skills4={skills}/>);
    //     const startLearningButton = await screen.findByRole("button", {
    //       name: "Start learning",
    //     });
    //     expect(startLearningButton).toBeInTheDocument();
    //  })

      test("Start learning button is eventually displayed", async () => {
       const view =  render(<Skills4 skills4={skills} />);
       logRoles(view.container);
        //screen.debug();
        const startLearningButton = await screen.findByRole(
          "button",
          {
            name: "Start learning",
          },
          {
            timeout: 2000,
          }
        );
        //screen.debug();
        expect(startLearningButton).toBeInTheDocument();
      });

})