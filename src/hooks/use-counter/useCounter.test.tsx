import { renderHook } from "@testing-library/react";
import { useCounter } from "./useCounter";
import { act } from "react";

describe('useCounter', () => {
    test('should render the initial count', () => {
      const {result} = renderHook(useCounter);
      expect(result.current.count).toBe(0)
    })
    
    test('should accept and render the same initial count', () => {
          const { result } = renderHook(useCounter, {
            initialProps: {
              initialCount: 20,
            },
          });
          expect(result.current.count).toBe(20)
    })

    test('should increment the count', () => {
      const {result} = renderHook(useCounter)
      act(() => result.current.increment());
      expect(result.current.count).toBe(1)
    })

     test("should decrement the count", () => {
       const { result } = renderHook(useCounter);
       act(() => result.current.decrement());
       expect(result.current.count).toBe(-1);
     });
    
})

//git remote add origin https://github.com/Ashimolowo/RTEST-Creels
