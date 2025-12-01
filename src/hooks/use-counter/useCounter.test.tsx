import { renderHook } from "@testing-library/react";
import { useCounter } from "./useCounter";

describe('useCounter', () => {
    test('should render the initial count', () => {
      const {result} = renderHook(useCounter);
      expect(result.current.count).toBe(0)
    })
    
})

//git remote add origin https://github.com/Ashimolowo/RTEST-Creels
