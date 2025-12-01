import Application from "./application";
import { render, screen } from "@testing-library/react";

describe("Application", () => {
  test("renders correctly", () => {
    render(<Application />);
    // const nameElement = screen.getByRole("textbox");
    // expect(nameElement).toBeInTheDocument();

    // const pageHeading = screen.getByRole('heading',
    //    { name: 'Job application form'}
    // )
    // expect(pageHeading).toBeInTheDocument()

    // const sectionHeading = screen.getByRole("heading", {
    //   name: "Section 1",
    // });
    // expect(sectionHeading).toBeInTheDocument();

    const pageHeading = screen.getByRole("heading", {
      level: 1,
    });
    expect(pageHeading).toBeInTheDocument();

    const sectionHeading = screen.getByRole("heading", {
      level: 2,
    });
    expect(sectionHeading).toBeInTheDocument();

    /////GETBYTEXT
    const paragraphText = screen.getByText("All fields are mandatory");
    expect(paragraphText).toBeInTheDocument();

    const imageElement = screen.getByAltText("a person with laptop");
    expect(imageElement).toBeInTheDocument()

    const closeElement = screen.getByTitle('close')
    expect(closeElement).toBeInTheDocument()

    const nameElement = screen.getByRole("textbox", {
      name: "Name",
    });
    expect(nameElement).toBeInTheDocument();

    ///SELECTOR
    const nameElement2 = screen.getByLabelText("Name", {
      selector: "input",
    });
    expect(nameElement2).toBeInTheDocument();

    ///////////DISPLAYVALUE
    const nameValueElement = screen.getByDisplayValue('shaybah')
    expect(nameValueElement).toBeInTheDocument();

    ////GETBYLABELTEXT
    const surnameElement = screen.getByLabelText("Surname");
    expect(surnameElement).toBeInTheDocument();

    ////GETBYPLACEHOLDER
    const middlenameElement = screen.getByPlaceholderText("Middlename");
    expect(middlenameElement).toBeInTheDocument();

    const bioElement = screen.getByRole("textbox", {
      name: "Bio",
    });
    expect(bioElement).toBeInTheDocument();

    const jobLocationElement = screen.getByRole("combobox");
    expect(jobLocationElement).toBeInTheDocument();

    const agreeToTerms = screen.getByRole("checkbox");
    expect(agreeToTerms).toBeInTheDocument();

    ////Terms2- GETBYLABELTEXT
    const agreeToTerms2 = screen.getByLabelText(
      "I agree to the terms and conditon"
    );
    expect(agreeToTerms2).toBeInTheDocument();

    const submitButton = screen.getByRole("button");
    expect(submitButton).toBeInTheDocument();
  });
});
